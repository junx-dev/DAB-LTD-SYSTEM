import { query } from "../config/db.js";

export const getAllProducts = async (req, res) => {
    try {
        const products = await query('SELECT * FROM products ORDER BY AddedDate DESC');
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch products.", error: error.message });
    }
};

export const createProduct = async (req, res) => {
    const { ProductCode, ProductName, Category, Price, Quantity, Supplier, AddedDate } = req.body;
    if (!ProductCode || !ProductName || !Category || !Price || !Quantity || !AddedDate) {
        return res.status(400).json({ message: "Required product fields missing." });
    }
    try {
        await query(
            'INSERT INTO products (ProductCode, ProductName, Category, Price, Quantity, Supplier, AddedDate) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [ProductCode, ProductName, Category, Price, Quantity, Supplier || 'General Supplier', AddedDate]
        );
        res.status(201).json({ message: "Product inventory saved successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Failed to create product.", error: error.message });
    }
};