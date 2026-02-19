const express = require('express');
const dotenv = require('dotenv').config();
const app = express();
const Port = process.env.PORT || 5000;
const errorHandler = require('./middleware/errorHandler');
const connectDb = require('./config/dbConnection');

//MiddleWare for Parsing the Json Body
app.use(express.json());

const contactRoutes = require('../mycontact-backend/routes/contactRoutes');
const userRoutes = require('./routes/userRoutes');

app.use('/api/contacts', contactRoutes);
app.use('/api/users', userRoutes);

app.use(errorHandler);

//to connect mongoDB Database
connectDb();

app.listen(Port,'0.0.0.0',() => {
    console.log(`Server running on port ${Port}`);
})