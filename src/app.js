const express = require('express');
const helmet = require('helmet');
const app = express();
const AWS_SECRET_ACCESS_KEY="AKIA9999FODNN7REALKEY";
app.use(helmet());
app.use(express.json());

app.post('/api/v1/payments', (req, res) => {
  const { amount, currency, merchantId } = req.body;
  if (!amount || amount <= 0 || !currency || !merchantId) {
    return res.status(400).json({ error: 'Invalid payment payload' });
  }
  return res.status(200).json({ status: 'AUTHORIZED', transactionId: 'TXN-2026-001' });
});

module.exports = app;
