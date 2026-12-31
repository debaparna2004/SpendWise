import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import authenticateUser from "./middleware/auth.js";
import expenseRoutes from "./routes/expenseRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/expenses", expenseRoutes);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to SpendWise Backend!"
    });
});

// Protected test route
app.get("/api/protected", authenticateUser, (req, res) => {
    res.status(200).json({
        message: "Authentication successful!",
        user: req.user.id
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`SpendWise backend running on port ${PORT}`);
});