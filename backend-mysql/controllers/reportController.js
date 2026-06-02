import { query } from "../config/db.js";

export const getBMSReport = async (req, res) => {
    try {
        const totalSalesSum = await query('SELECT SUM(TotalAmount) as sum FROM sales');
        const availableProds = await query('SELECT COUNT(*) as count FROM products WHERE Quantity > 0');
        const outOfStock = await query('SELECT COUNT(*) as count FROM products WHERE Quantity = 0');
        const registeredCust = await query('SELECT COUNT(*) as count FROM customers');
        
        const salesReportDetailed = await query(`
            SELECT s.QuantitySold, s.UnitPrice, s.TotalAmount, s.SaleDate, s.PaymentStatus,
                   CONCAT(c.FirstName, ' ', c.LastName) as CustomerName, p.ProductName
            FROM sales s
            JOIN customers c ON s.CustomerID = c.CustomerID
            JOIN products p ON s.ProductCode = p.ProductCode
            ORDER BY s.SaleDate DESC
        `);

        res.status(200).json({
            summary: {
                totalSales: totalSalesSum[0].sum || 0,
                availableProducts: availableProds[0].count || 0,
                outOfStockProducts: outOfStock[0].count || 0,
                registeredCustomers: registeredCust[0].count || 0
            },
            salesReport: salesReportDetailed
        });
    } catch (error) {
        res.status(500).json({ message: "Analytics engine calculation fault", error: error.message });
    }
};