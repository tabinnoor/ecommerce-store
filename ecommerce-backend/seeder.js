// seeder.js

const dotenv = require('dotenv');
const mongoose = require('mongoose');
const products = require('./data/products');
const Product = require('./models/Product');

dotenv.config();

// Connect to the database (using the connection logic from server.js)
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected!');
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1);
    }
};

connectDB();

const importData = async () => {
    try {
        await Product.deleteMany(); // Clear existing products
        await Product.insertMany(products); // Insert new dummy data

        console.log('Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error importing data: ${error.message}`);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Product.deleteMany();
        console.log('Data Destroyed Successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error destroying data: ${error.message}`);
        process.exit(1);
    }
};

// Check for arguments to decide whether to import or destroy data
if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}