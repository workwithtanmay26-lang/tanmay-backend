const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Routes (बिना फोल्डर के)
app.use('/api/enquiries', require('./enquiries'));
app.use('/api/bookings', require('./bookings'));
app.use('/api/services', require('./services'));
app.use('/api/reviews', require('./reviews'));
app.use('/api/admin', require('./admin'));

app.get('/', (req, res) => res.send('Vimal API Running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));
