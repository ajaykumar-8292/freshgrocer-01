
// const express = require("express");
// const cors = require("cors");
// const mongoose = require("mongoose");
// const bcrypt = require("bcryptjs");
// require("dotenv").config();

// const Contact = require("./models/Contact");
// const Order = require("./models/orders");




// const app = express();
// const PORT = process.env.PORT || 5000;

// app.use(cors());
// app.use(express.json());


// // Registration API
// app.post("/api/register", async (req, res) => {
//   try {
//     const { name, email, phone, password } = req.body;

//     if (!name || !email || !phone || !password) {
//       return res.status(400).json({
//         success: false,
//         message: "Please fill all fields"
//       });
//     }

//     // Check existing user
//     const existingUser = await mongoose.connection
//       .collection("users")
//       .findOne({ email: email.toLowerCase().trim() });

//     if (existingUser) {
//       return res.status(409).json({
//         success: false,
//         message: "Email already registered"
//       });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Save user
//     await mongoose.connection.collection("users").insertOne({
//       name: name.trim(),
//       email: email.toLowerCase().trim(),
//       phone: phone.trim(),
//       password: hashedPassword,
//       createdAt: new Date()
//     });

//     res.status(201).json({
//       success: true,
//       message: "Registration successful!"
//     });

//   } catch (error) {
//     console.error("Registration Error:", error);

//     res.status(500).json({
//       success: false,
//       message: "Registration failed"
//     });
//   }
// });


// // Login API
// app.post("/api/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       return res.status(400).json({
//         success: false,
//         message: "Email and password are required"
//       });
//     }

//     // Find user
//     const user = await mongoose.connection
//       .collection("users")
//       .findOne({ email: email.toLowerCase().trim() });

//     if (!user) {
//       return res.status(401).json({
//         success: false,
//         message: "User not found. Please register first."
//       });
//     }

//     // Compare password
//     const isMatch = await bcrypt.compare(
//       password,
//       user.password
//     );

//     if (!isMatch) {
//       return res.status(401).json({
//         success: false,
//         message: "Incorrect password"
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "Login successful!",
//       user: {
//         name: user.name,
//         email: user.email
//       }
//     });

//   } catch (error) {
//     console.error("Login Error:", error);

//     res.status(500).json({
//       success: false,
//       message: "Login failed"
//     });
//   }
// });





// app.get("/", (req, res) => {
//   res.send("FreshBasket Backend is running!");
// });


// app.post("/api/contact", async (req, res) => {
//   try {
//     const { name, phone, email, address, products, message } = req.body;

//     if (!name || !phone || !email || !address || !products) {
//       return res.status(400).json({
//         success: false,
//         message: "Please fill all required fields.",
//       });
//     }

//     const newContact = new Contact({
//       name,
//       phone,
//       email,
//       address,
//       products,
//       message,
//     });

//     await newContact.save();

//     res.status(201).json({
//       success: true,
//       message: "Contact form saved successfully!",
//     });
//   } catch (error) {
//     console.error("Contact save error:", error.message);
//     res.status(500).json({
//       success: false,
//       message: "Unable to save contact form.",
//     });
//   }
// });




// app.post("/api/orders", async (req, res) => {
//   try {
//     const { customerName, phone, address, payment, items } = req.body;

//     if (
//       !customerName?.trim() ||
//       !phone?.trim() ||
//       !address?.trim() ||
//       !Array.isArray(items) ||
//       items.length === 0
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Customer details and products are required.",
//       });
//     }

//     const validPayments = [
//       "Cash on Delivery",
//       "UPI",
//       "Credit/Debit Card",
//     ];

//     if (payment && !validPayments.includes(payment)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid payment method.",
//       });
//     }

//     const orderItems = items.map((item) => ({
//       name: String(item.name || "").trim(),
//       price: Number(item.price),
//       quantity: Number(item.quantity),
//     }));

//     const invalidItem = orderItems.some(
//       (item) =>
//         !item.name ||
//         !Number.isFinite(item.price) ||
//         item.price < 0 ||
//         !Number.isInteger(item.quantity) ||
//         item.quantity < 1
//     );

//     if (invalidItem) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid product details.",
//       });
//     }

//     const totalAmount = orderItems.reduce(
//       (sum, item) => sum + item.price * item.quantity,
//       0
//     );

//     const order = await Order.create({
//       customerName: customerName.trim(),
//       phone: phone.trim(),
//       address: address.trim(),
//       payment: payment || "Cash on Delivery",
//       items: orderItems,
//       totalAmount,
//     });

//     console.log("Order saved to MongoDB:", order._id);

//     return res.status(201).json({
//       success: true,
//       message: "Order placed successfully!",
//       order,
//     });
//   } catch (error) {
//     console.error("Order save error:", error.message);

//     return res.status(500).json({
//       success: false,
//       message: "Unable to save order.",
//     });
//   }
// });



// async function startServer() {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("MongoDB connected successfully!");

//     app.listen(PORT, () => {
//       console.log(`Server running at http://localhost:${PORT}`);
//     });
//   } catch (error) {
//     console.error("MongoDB connection failed:", error.message);
//   }
// }



// startServer();






const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

// Import Routes
// const contactRoutes = require("./routes/contactRoutes");
// const orderRoutes = require("./routes/orderRoutes");
// const authRoutes = require("./routes/authRoutes");

const contactRoutes = require("./Routes/contactRoutes");
const orderRoutes = require("./Routes/orderRoutes");
const authRoutes = require("./Routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("FreshBasket Backend is running!");
});

// Connect API Routes
app.use("/api/contact", contactRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api", authRoutes);

// Start Server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
  }
};

startServer();

