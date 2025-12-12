const express = require('express');
const router = express.Router();
const db = require('../db');
const ping = require('ping');

router.post('/:id/test', async (req, res) => {
  const { id } = req.params;
  try {
    const [dev] = await db.query('SELECT * FROM devices WHERE id=?', [id]);
    if (!dev[0]) return res.status(404).json({ error: 'Device not found' });

    const result = await ping.promise.probe(dev[0].ip_address, { timeout: 3 });
    const status = result.alive ? 'up' : 'down';
    const latency = result.alive ? parseFloat(result.time) : null;

    const [insert] = await db.query('INSERT INTO tests (device_id, status, latency) VALUES (?, ?, ?)', [id, status, latency]);
    const [rows] = await db.query('SELECT * FROM tests WHERE id=?', [insert.insertId]);

    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/:id/tests', async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.query('SELECT * FROM tests WHERE device_id=? ORDER BY timestamp DESC', [id]);
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
