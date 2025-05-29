// dependencies and express app
const express = require('express');
const conn = require('./DB/dbConn');  // Import the connection
require('dotenv').config(); // This loads the .env file
const app = express();
const cors = require('cors');
const PORT = 5188;



//local files
const usersRoute = require('./routes/users');
const listingRoutes = require('./routes/listings');
const reportRoutes = require('./routes/reports');
const bookingRoutes = require('./routes/bookings');
const reviewRoutes = require('./routes/reviews');




//config
const session = require('express-session')

app.set('trust proxy', 1) // trust first proxy
app.use(session({
   secret: 'some secret',
   resave: true,
   saveUninitialized: true,
   cookie: { secure: false }
  }))

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  methods: ["GET", "POST", "DELETE"],
  origin: 'http://88.200.63.148:3000',
  credentials: true
}))
app.use('/uploads', express.static('uploads'));



// Basic route to test server is running
app.get('/', (req, res) => {
  res.send('Server is up and running!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT || PORT}`);
});

//routes
app.use('/api/users', usersRoute);
app.use('/api/listings', listingRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/reviews', reviewRoutes);



