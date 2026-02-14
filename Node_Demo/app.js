import express from 'express';

const app = express();
const PORT = 3000;

// Home route
app.get('/', (req, res) => {
  console.log("Hello World!!");
  res.send("Hello World!!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
