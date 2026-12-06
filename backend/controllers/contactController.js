
const Contact = require("../models/Contact");

const createContact = async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      address,
      products,
      message
    } = req.body;

    if (!name || !phone || !email || !address || !products) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields."
      });
    }

    const newContact = new Contact({
      name,
      phone,
      email,
      address,
      products,
      message
    });

    await newContact.save();

    return res.status(201).json({
      success: true,
      message: "Contact form saved successfully!"
    });

  } catch (error) {
    console.error("Contact save error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to save contact form."
    });
  }
};

module.exports = { createContact };
