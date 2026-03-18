require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ecommerce";

const products = [
  {
    name: "Catan",
    price: 35,
    description: "Trade, build, and settle the island of Catan.",
    image: "assets/images/catan.jpg",
    category: "Strategy"
  },
  {
    name: "Ticket to Ride",
    price: 40,
    description: "Build train routes across the map.",
    image: "assets/images/ticket.jpg",
    category: "Family"
  },
  {
    name: "Carcassonne",
    price: 30,
    description: "Create a medieval world using tiles.",
    image: "assets/images/carcassonne.jpg",
    category: "Strategy"
  },
  {
    name: "Pandemic",
    price: 38,
    description: "Work together to stop global outbreaks.",
    image: "assets/images/pandemic.jpg",
    category: "Cooperative"
  },
  {
    name: "7 Wonders",
    price: 42,
    description: "Build your civilization and compete.",
    image: "assets/images/wonders.jpg",
    category: "Card Game"
  },
  {
    name: "Azul",
    price: 33,
    description: "Create beautiful tile patterns.",
    image: "assets/images/azul.jpg",
    category: "Family"
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");

    await Product.deleteMany({});
    console.log("Old products deleted");

    await Product.insertMany(products);
    console.log("Products inserted successfully");

    await mongoose.connection.close();
    console.log("Done");
  } catch (err) {
    console.error(err);
  }
}

seedProducts();