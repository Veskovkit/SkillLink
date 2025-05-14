// /server/server.js
const express = require('express');
const conn = require('./DB/dbConn');  // Import the connection
require('dotenv').config(); // This loads the .env file
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const usersRoute = require('./routes/users');


// Basic route to test server is running
app.get('/', (req, res) => {
  res.send('Server is up and running!');
});

const PORT = 5188;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT || PORT}`);
});
app.use('/api/users', usersRoute);

