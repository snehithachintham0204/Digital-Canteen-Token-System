
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get('/', (req, res) => {
  res.send('Digital Canteen Token System Backend is Running!');
});

// Get available food menu
app.get('/api/menu', async (req, res) => {
  try {
    const [results] = await db.query(`
      SELECT
        id,
        item_name AS name,
        price,
        category
      FROM food_items
      WHERE is_available = TRUE
      ORDER BY id
    `);

    res.json(results);
  } catch (err) {
    console.error('Menu fetch error:', err.message);
    res.status(500).json({
      message: 'Failed to fetch food menu.'
    });
  }
});

// Place one complete order with multiple food items
app.post('/api/orders', async (req, res) => {
  const {
    studentName,
    branch,
    year,
    rollNumber,
    items
  } = req.body || {};

  // Validate student details
  if (
    typeof studentName !== 'string' || !studentName.trim() ||
    typeof branch !== 'string' || !branch.trim() ||
    typeof year !== 'string' || !year.trim() ||
    typeof rollNumber !== 'string' || !rollNumber.trim()
  ) {
    return res.status(400).json({
      message: 'Please enter all student details.'
    });
  }

  // Validate cart
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      message: 'Please add at least one food item.'
    });
  }

  const validatedItems = [];

  for (const item of items) {
    const itemId = Number(item.itemId);
    const quantity = Number(item.quantity);

    if (
      !Number.isInteger(itemId) || itemId < 1 ||
      !Number.isInteger(quantity) || quantity < 1
    ) {
      return res.status(400).json({
        message: 'Invalid food item or quantity.'
      });
    }

    validatedItems.push({ itemId, quantity });
  }

  // Prevent duplicate item IDs in the request
  const uniqueIds = new Set(
    validatedItems.map(item => item.itemId)
  );

  if (uniqueIds.size !== validatedItems.length) {
    return res.status(400).json({
      message: 'Duplicate food items are not allowed.'
    });
  }

  let connection;
  let transactionStarted = false;

  try {
    connection = await db.getConnection();

    await connection.beginTransaction();
    transactionStarted = true;

    // Verify all selected food items
    const itemIds = validatedItems.map(item => item.itemId);
    const placeholders = itemIds.map(() => '?').join(',');

    const [foods] = await connection.query(
      `SELECT id, item_name, price
       FROM food_items
       WHERE is_available = TRUE
       AND id IN (${placeholders})`,
      itemIds
    );

    if (foods.length !== validatedItems.length) {
      await connection.rollback();
      transactionStarted = false;

      return res.status(400).json({
        message: 'One or more food items are unavailable.'
      });
    }

    // Calculate order details using database prices
    const orderedItems = validatedItems.map(selected => {
      const food = foods.find(
        f => Number(f.id) === selected.itemId
      );

      const price = Number(food.price);
      const subtotal = Number(
        (price * selected.quantity).toFixed(2)
      );

      return {
        foodId: Number(food.id),
        item: food.item_name,
        quantity: selected.quantity,
        price,
        subtotal
      };
    });

    const total = Number(
      orderedItems.reduce(
        (sum, item) => sum + item.subtotal, 0
      ).toFixed(2)
    );

    // Save student details or reuse existing student
    const [studentResult] = await connection.query(
      `INSERT INTO students
        (student_name, branch, year, roll_number)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
        id = LAST_INSERT_ID(id),
        student_name = VALUES(student_name),
        branch = VALUES(branch),
        year = VALUES(year)`,
      [
        studentName.trim(),
        branch.trim(),
        year.trim(),
        rollNumber.trim()
      ]
    );

    const studentId = studentResult.insertId;

    // Lock token counter to avoid duplicate tokens
    const [counterResults] = await connection.query(
      `SELECT last_token
       FROM token_counter
       WHERE id = 1
       FOR UPDATE`
    );

    if (counterResults.length === 0) {
      throw new Error(
        'Token counter row is missing. Check token_counter table.'
      );
    }

    const tokenNumber =
      Number(counterResults[0].last_token) + 1;

    await connection.query(
      'UPDATE token_counter SET last_token = ? WHERE id = 1',
      [tokenNumber]
    );

    // Insert one order
    const [orderResult] = await connection.query(
      `INSERT INTO orders
        (token_number, student_id, total_amount, status)
       VALUES (?, ?, ?, 'Pending')`,
      [tokenNumber, studentId, total]
    );

    const orderId = orderResult.insertId;

    // Insert all food items under the same order ID
    const values = [];

    const itemPlaceholders = orderedItems.map(item => {
      values.push(
        orderId,
        item.foodId,
        item.quantity,
        item.price
      );

      return '(?, ?, ?, ?)';
    }).join(',');

    await connection.query(
      `INSERT INTO order_items
        (order_id, food_item_id, quantity, price_at_order)
       VALUES ${itemPlaceholders}`,
      values
    );

    // Commit all database changes
    await connection.commit();
    transactionStarted = false;

    // Return complete receipt to Angular
    res.status(201).json({
      message: 'Order placed successfully!',
      order: {
        id: orderId,
        token: tokenNumber,
        studentName: studentName.trim(),
        branch: branch.trim(),
        year: year.trim(),
        rollNumber: rollNumber.trim(),
        items: orderedItems,
        total,
        status: 'Pending',
        createdAt: new Date()
      }
    });

  } catch (err) {
    if (connection && transactionStarted) {
      await connection.rollback();
    }

    console.error('Order save error:', err);

    res.status(500).json({
      message: 'Failed to save order.',
      error: err.message
    });

  } finally {
    if (connection) {
      connection.release();
    }
  }
});

// Get all orders, grouped by token
app.get('/api/orders', async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT
        o.id,
        o.token_number AS token,
        s.student_name AS studentName,
        s.branch,
        s.year,
        s.roll_number AS rollNumber,
        fi.id AS itemId,
        fi.item_name AS item,
        oi.quantity,
        oi.price_at_order AS price,
        o.total_amount AS total,
        o.status,
        o.created_at AS createdAt
      FROM orders o
      JOIN students s ON o.student_id = s.id
      JOIN order_items oi ON o.id = oi.order_id
      JOIN food_items fi ON oi.food_item_id = fi.id
      ORDER BY o.id DESC
    `);

    const ordersMap = new Map();

    rows.forEach(row => {
      if (!ordersMap.has(row.id)) {
        ordersMap.set(row.id, {
          id: row.id,
          token: row.token,
          studentName: row.studentName,
          branch: row.branch,
          year: row.year,
          rollNumber: row.rollNumber,
          items: [],
          total: Number(row.total),
          status: row.status,
          createdAt: row.createdAt
        });
      }

      ordersMap.get(row.id).items.push({
        itemId: row.itemId,
        item: row.item,
        quantity: row.quantity,
        price: Number(row.price),
        subtotal: Number(
          (Number(row.price) * Number(row.quantity)).toFixed(2)
        )
      });
    });

    res.json(Array.from(ordersMap.values()));

  } catch (err) {
    console.error('Orders fetch error:', err.message);

    res.status(500).json({
      message: 'Failed to fetch orders.'
    });
  }
});

// Get one complete order using token number
app.get('/api/orders/:token', async (req, res) => {
  const token = Number(req.params.token);

  if (!Number.isInteger(token) || token < 1) {
    return res.status(400).json({
      message: 'Please enter a valid token number.'
    });
  }

  try {
    const [rows] = await db.query(
      `SELECT
        o.id,
        o.token_number AS token,
        s.student_name AS studentName,
        s.branch,
        s.year,
        s.roll_number AS rollNumber,
        fi.id AS itemId,
        fi.item_name AS item,
        oi.quantity,
        oi.price_at_order AS price,
        o.total_amount AS total,
        o.status,
        o.created_at AS createdAt
       FROM orders o
       JOIN students s ON o.student_id = s.id
       JOIN order_items oi ON o.id = oi.order_id
       JOIN food_items fi ON oi.food_item_id = fi.id
       WHERE o.token_number = ?
       ORDER BY oi.id`,
      [token]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: 'Order token not found.'
      });
    }

    const first = rows[0];

    const order = {
      id: first.id,
      token: first.token,
      studentName: first.studentName,
      branch: first.branch,
      year: first.year,
      rollNumber: first.rollNumber,
      items: rows.map(row => ({
        itemId: row.itemId,
        item: row.item,
        quantity: row.quantity,
        price: Number(row.price),
        subtotal: Number(
          (Number(row.price) * Number(row.quantity)).toFixed(2)
        )
      })),
      total: Number(first.total),
      status: first.status,
      createdAt: first.createdAt
    };

    res.json(order);

  } catch (err) {
    console.error('Token lookup error:', err.message);

    res.status(500).json({
      message: 'Failed to fetch order details.'
    });
  }
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(
    `Digital Canteen Backend running at http://localhost:${PORT}`
  );
});
