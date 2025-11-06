const db = require('../db');

exports.getLibraries = async (req, res) => {
  try {
    const search = req.query.search || '';
    const q = `%${search}%`;
    const { rows } = await db.query(
      `SELECT id, name, city, book_count, short_description
       FROM libraries
       WHERE name ILIKE $1 OR city ILIKE $1
       ORDER BY name
       LIMIT 200`,
      [q]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
};

exports.getLibraryById = async (req, res) => {
  try {
    const id = req.params.id;
    const { rows } = await db.query('SELECT * FROM libraries WHERE id=$1', [id]);
    if (!rows[0]) return res.status(404).json({ error: 'not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
};
