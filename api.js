const express = require('express');
const { validateForm } = require('./logic');

const api = express();
api.use(express.json());

api.post('/api/register', (req, res) => {
  const data = req.body;

  if (!data || typeof data.login !== 'string' ||
      typeof data.age !== 'string' ||
      typeof data.email !== 'string' ||
      typeof data.password !== 'string' ||
      typeof data.agreement !== 'boolean') {
    return res.status(400).json({
      valid: false,
      message: 'Неверный формат данных.'
    });
  }

  const validation = validateForm(data);

  if (validation.valid) {
    return res.status(200).json(validation);
  }

  return res.status(400).json(validation);
});

module.exports = api;
