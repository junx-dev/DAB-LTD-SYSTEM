import { query } from "../config/db.js";

export const getAllCustomers = async (req, res) => {
    try {
        const customers = await query('SELECT * FROM customers ORDER BY CustomerID DESC');
        res.status(200).json(customers);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch customers.", error: error.message });
    }
};

export const createCustomer = async (req, res) => {
    const { FirstName, LastName, Gender, Telephone, Address, RegistrationDate } = req.body;
    if (!FirstName || !LastName || !Gender || !Telephone || !Address || !RegistrationDate) {
        return res.status(400).json({ message: "All customer attributes are required." });
    }
    try {
        await query(
            'INSERT INTO customers (FirstName, LastName, Gender, Telephone, Address, RegistrationDate) VALUES (?, ?, ?, ?, ?, ?)',
            [FirstName, LastName, Gender, Telephone, Address, RegistrationDate]
        );
        res.status(201).json({ message: "Customer registered into BMS successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Failed to create customer.", error: error.message });
    }
};