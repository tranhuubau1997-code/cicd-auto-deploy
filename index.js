const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('CI/CD Auto Deploy Project Running!');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});