const pool = require('../config/db');

exports.createOrder = async (req, res) => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');

    // Check if cart items are passed in request body (for localStorage carts)
    let cartItems;
    if (req.body.items && req.body.items.length > 0) {
      // Cart items from localStorage
      const itemsData = [];
      for (const item of req.body.items) {
        const product = await client.query(
          'SELECT * FROM products WHERE id = $1',
          [item.id]
        );
        if (product.rows.length > 0) {
          itemsData.push({
            product_id: item.id,
            quantity: item.quantity,
            price: product.rows[0].price,
            name: product.rows[0].name
          });
        }
      }
      cartItems = { rows: itemsData };
    } else {
      // Cart items from database
      cartItems = await client.query(
        `SELECT c.*, p.price, p.name 
         FROM cart c 
         JOIN products p ON c.product_id = p.id 
         WHERE c.user_id = $1`,
        [req.user.id]
      );
    }

    if (cartItems.rows.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const totalAmount = cartItems.rows.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);

    const order = await client.query(
      'INSERT INTO orders (user_id, total_amount, status) VALUES ($1, $2, $3) RETURNING *',
      [req.user.id, totalAmount, 'pending']
    );

    for (const item of cartItems.rows) {
      await client.query(
        'INSERT INTO order_items (order_id, product_id, quantity, subtotal) VALUES ($1, $2, $3, $4)',
        [order.rows[0].id, item.product_id, item.quantity, item.price * item.quantity]
      );

      await client.query(
        'UPDATE products SET stock = stock - $1 WHERE id = $2',
        [item.quantity, item.product_id]
      );
    }

    // Only delete from database cart if it exists
    if (!req.body.items) {
      await client.query('DELETE FROM cart WHERE user_id = $1', [req.user.id]);
    }

    await client.query('COMMIT');

    res.status(201).json(order.rows[0]);
  } catch (error) {
    await client.query('ROLLBACK');
    res.status(500).json({ message: 'Server error', error: error.message });
  } finally {
    client.release();
  }
};

exports.getOrders = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await pool.query(
      'SELECT * FROM orders WHERE id = $1 AND user_id = $2',
      [id, req.user.id]
    );

    if (order.rows.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const items = await pool.query(
      `SELECT oi.*, p.name, p.image_url 
       FROM order_items oi 
       JOIN products p ON oi.product_id = p.id 
       WHERE oi.order_id = $1`,
      [id]
    );

    res.json({
      ...order.rows[0],
      items: items.rows
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};