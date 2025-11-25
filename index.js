const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product.model');
const productRouter = require('./routes/product.route');
const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// routes
app.use("/api/products", productRouter);



app.get('/', (req, res) => {
  res.send('Hello from node api server updated');
});



mongoose.connect('mongodb+srv://bhaktemilind01_db_user:WO40453Gthz7PrEI@cluster0.m7t5nl3.mongodb.net/Node-API?appName=Cluster0')
.then(() => {
  console.log('Connected to MongoDB');

  app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
})
.catch((err) => {
  console.error('Error connecting to MongoDB:', err);
}); 