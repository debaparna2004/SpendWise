import express from "express";
import authenticateUser from "../middleware/auth.js";

const router = express.Router();

// Protect all expense routes
router.use(authenticateUser);

// 1. GET all expenses
router.get("/", async (req, res) => {
    try {
        const { data, error } = await req.supabase
            .from("expenses")
            .select("*")
            .order("date", { ascending: false });

        if (error) throw error;

        res.status(200).json(data);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 2. ADD an expense
router.post("/", async (req, res) => {
    try {
        const { title, amount, category, date, note } = req.body;

        if (!title || !category || !date ||
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0) {
            return res.status(400).json({
                message: "Please provide valid expense details."
            });
        }

        const { data, error } = await req.supabase
            .from("expenses")
            .insert([{
                user_id: req.user.id,
                title,
                amount: Number(amount),
                category,
                date,
                note: note ?? null
            }])
            .select()
            .single();

        if (error) throw error;

        res.status(201).json({
            message: "Expense added successfully!",
            expense: data
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3. UPDATE an expense
router.put("/:id", async (req, res) => {
    try {
        const { title, amount, category, date, note } = req.body;

        const updates = {};

        if (title !== undefined) updates.title = title;
        if (category !== undefined) updates.category = category;
        if (date !== undefined) updates.date = date;
        if (note !== undefined) updates.note = note;

        if (amount !== undefined) {
            if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
                return res.status(400).json({
                    message: "Amount must be greater than zero."
                });
            }
            updates.amount = Number(amount);
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided for update."
            });
        }

        const { data, error } = await req.supabase
            .from("expenses")
            .update(updates)
            .eq("id", req.params.id)
            .select()
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            return res.status(404).json({
                message: "Expense not found."
            });
        }

        res.status(200).json({
            message: "Expense updated successfully!",
            expense: data
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 4. DELETE an expense
router.delete("/:id", async (req, res) => {
    try {
        const { data, error } = await req.supabase
            .from("expenses")
            .delete()
            .eq("id", req.params.id)
            .select()
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            return res.status(404).json({
                message: "Expense not found."
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;