import dotenv from 'dotenv';
import app from './app.js';
import connectDB from './config/db.js';

//handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.log(`❌ ERROR: ${err.message}`);
  console.log('Shutting down the server due to Uncaught Exception');
  process.exit(1);
}); 

// Load environment variables
dotenv.config();

// Database MongoDB Connection 
connectDB();


// Set port from env or default to 3000
const port = process.env.PORT || 3000;




// Start server
const server = app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});


// console.log(myfun);
//Handle Promise rejection
process.on('unhandledRejection', (err) => {
  console.log(`❌ Unhandled Rejection: ${err.message}`);
  console.log(err);
  console.log('Shutting down the server due to Unhandled Promise Rejection');
  server.close(() => {
    process.exit(1);
  });
});

