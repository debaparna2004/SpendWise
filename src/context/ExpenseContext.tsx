
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

import { Alert } from "react-native";
import { supabase } from "../lib/supabase";
import { Expense } from "../types/expense";
import { useAuth } from "./AuthContext";

type ExpenseContextType = {
    expenses: Expense[];
    addExpense: (expense: Omit<Expense, "id">) => Promise<void>;
    updateExpense: (
        id: string,
        updatedExpense: Omit<Expense, "id">
    ) => Promise<void>;
    deleteExpense: (id: string) => Promise<void>;
};

const ExpenseContext = createContext<ExpenseContextType | undefined>(
    undefined
);

export function ExpenseProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const { user } = useAuth();

    // Fetch expenses whenever the logged-in user changes
    useEffect(() => {
        const loadExpenses = async () => {
            if (!user) {
                setExpenses([]);
                return;
            }

            try {
                const { data, error } = await supabase
                    .from("expenses")
                    .select("*")
                    .eq("user_id", user.id)
                    .order("created_at", { ascending: false });

                if (error) throw error;

                setExpenses(data as Expense[]);
            } catch (error: any) {
                console.error("Error loading expenses:", error);
                Alert.alert("Error", "Could not load expenses.");
            }
        };

        loadExpenses();
    }, [user?.id]);

    // Add expense
    const addExpense = async (expense: Omit<Expense, "id">) => {
        try {
            if (!user) throw new Error("Please log in first.");

            const { data, error } = await supabase
                .from("expenses")
                .insert({
                    ...expense,
                    user_id: user.id,
                })
                .select()
                .single();

            if (error) throw error;

            setExpenses((previous) => [data as Expense, ...previous]);
        } catch (error: any) {
            console.error("Error adding expense:", error);
            Alert.alert("Error", error.message || "Could not add expense.");
            throw error;
        }
    };

    // Update expense
    const updateExpense = async (
        id: string,
        updatedExpense: Omit<Expense, "id">
    ) => {
        try {
            if (!user) throw new Error("Please log in first.");

            const { data, error } = await supabase
                .from("expenses")
                .update(updatedExpense)
                .eq("id", id)
                .eq("user_id", user.id)
                .select()
                .single();

            if (error) throw error;

            setExpenses((previous) =>
                previous.map((expense) =>
                    expense.id === id ? (data as Expense) : expense
                )
            );
        } catch (error: any) {
            console.error("Error updating expense:", error);
            Alert.alert("Error", error.message || "Could not update expense.");
            throw error;
        }
    };

    // Delete expense
    const deleteExpense = async (id: string) => {
        try {
            if (!user) throw new Error("Please log in first.");

            const { error } = await supabase
                .from("expenses")
                .delete()
                .eq("id", id)
                .eq("user_id", user.id);

            if (error) throw error;

            setExpenses((previous) =>
                previous.filter((expense) => expense.id !== id)
            );
        } catch (error: any) {
            console.error("Error deleting expense:", error);
            Alert.alert("Error", error.message || "Could not delete expense.");
            throw error;
        }
    };

    return (
        <ExpenseContext.Provider
            value={{
                expenses,
                addExpense,
                updateExpense,
                deleteExpense,
            }}
        >
            {children}
        </ExpenseContext.Provider>
    );
}

export function useExpenses() {
    const context = useContext(ExpenseContext);

    if (!context) {
        throw new Error(
            "useExpenses must be used inside an ExpenseProvider"
        );
    }

    return context;
}
