const express = require('express');
const router = require('express').Router();
const helloController = require('../controllers/hello.controller');
const db = require('../../config/db.config');


router.get('/hello', helloController.sayHello);

router.get('/db-health', (req, res) => {
  db.query('SELECT 1', (err) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'DB not connected' });
    }
    res.status(200).json({ success: true, message: 'DB connection is healthy' });
  });
});

module.exports = router;
