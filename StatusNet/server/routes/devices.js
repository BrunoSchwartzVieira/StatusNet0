const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM devices ORDER BY id');
    res.json(rows);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/', async (req, res) => {
  const { name, ip_address, type } = req.body;
  try {
    const [result] = await db.query('INSERT INTO devices (name, ip_address, type) VALUES (?, ?, ?)', [name, ip_address, type || 'unknown']);
    const [rows] = await db.query('SELECT * FROM devices WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, ip_address, type } = req.body;
  try {
    await db.query('UPDATE devices SET name=?, ip_address=?, type=? WHERE id=?', [name, ip_address, type, id]);
    const [rows] = await db.query('SELECT * FROM devices WHERE id=?', [id]);
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM devices WHERE id=?', [id]);
    res.status(204).send();
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.query('SELECT * FROM devices WHERE id=?', [id]);
    if (!rows[0]) return res.status(404).json({ error: 'Not found' });
    res.json(rows[0]);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
