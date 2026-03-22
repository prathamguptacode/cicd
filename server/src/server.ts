import express from 'express';
const app = express();

app.get('/', (req, res) => {
  res.json({ message: 'hello world (server message)' });
});

app.listen(2500, () => console.log('server on port 2500 '));
