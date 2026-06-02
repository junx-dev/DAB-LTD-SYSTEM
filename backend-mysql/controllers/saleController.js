import { query } from "../config/db.js";

export const getAllSales = async (req, res) => {
    try {
        const sales = await query(`
            SELECT s.*, c.FirstName, c.LastName, p.ProductName 
            FROM sales s
            JOIN customers c ON s.CustomerID = c.CustomerID
            JOIN products p ON s.ProductCode = p.ProductCode
            ORDER BY s.SaleDate DESC
        `);
        res.status(200).json(sales);
    } catch (error) {
        res.status(500).json({ message: "Error fetching sales ledger", error: error.message });
    }
};

export const createSale = async (req, res) => {
    const { CustomerID, ProductCode, QuantitySold, UnitPrice, SaleDate, PaymentStatus } = req.body;
    if (!CustomerID || !ProductCode || !QuantitySold || !UnitPrice || !SaleDate) {
        return res.status(400).json({ message: "Required sales input targets missing." });
    }
    const TotalAmount = Number(QuantitySold) * Number(UnitPrice);

    try {
        // Verify product inventory availability
        const prod = await query('SELECT Quantity FROM products WHERE ProductCode = ?', [ProductCode]);
        if (!prod.length || prod[0].Quantity < QuantitySold) {
            return res.status(400).json({ message: "Insufficient product quantity available in warehouse stock." });
        }

        await query(
            'INSERT INTO sales (CustomerID, ProductCode, QuantitySold, UnitPrice, TotalAmount, SaleDate, PaymentStatus) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [CustomerID, ProductCode, QuantitySold, UnitPrice, TotalAmount, SaleDate, PaymentStatus || 'Pending']
        );
        
        // Deduct inventory stock
        await query('UPDATE products SET Quantity = Quantity - ? WHERE ProductCode = ?', [QuantitySold, ProductCode]);

        res.status(201).json({ message: "Sale operation executed successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Transaction commit aborted", error: error.message });
    }
};

export const updateSale = async (req, res) => {
    const { id } = req.params;
    const { PaymentStatus } = req.body;
    try {
        await query('UPDATE sales SET PaymentStatus = ? WHERE SaleID = ?', [PaymentStatus, id]);
        res.status(200).json({ message: "Sale record status updated successfully." });
    } catch (error) {
        res.status(500).json({ message: "Update action failure", error: error.message });
    }
};

export const deleteSale = async (req, res) => {
    const { id } = req.params;
    try {
        // Pull details to restock inventory parameters before deleting
        const saleRecord = await query('SELECT ProductCode, QuantitySold FROM sales WHERE SaleID = ?', [id]);
        if (saleRecord.length > 0) {
            await query('UPDATE products SET Quantity = Quantity + ? WHERE ProductCode = ?', [saleRecord[0].QuantitySold, saleRecord[0].ProductCode]);
        }
        await query('DELETE FROM sales WHERE SaleID = ?', [id]);
        res.status(200).json({ message: "Sale item purged successfully." });
    } catch (error) {
        res.status(500).json({ message: "Purge sequence aborted", error: error.message });
    }
};