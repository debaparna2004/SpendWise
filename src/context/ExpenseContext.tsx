
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

import { Alert } from "react-native";
import API_URL from "../lib/api";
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
    const { user, session } = useAuth();

    // Reusable API request function
    const apiRequest = async (
        endpoint: string,
        options: RequestInit = {}
    ) => {
        const token = session?.access_token;

        if (!token) {
            throw new Error("Authentication required. Please log in again.");
        }

        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
                ...options.headers,
            },
        });

        const responseText = await response.text();

        let data;

        try {
            data = responseText ? JSON.parse(responseText) : null;
        } catch {
            throw new Error(
                "Backend returned a non-JSON response. Check the API URL and route."
            );
        }

        if (!response.ok) {
            throw new Error(data?.message || "Something went wrong.");
        }

        return data;
    };

    // Fetch expenses
    useEffect(() => {
        const loadExpenses = async () => {
            if (!user) {
                setExpenses([]);
                return;
            }

            try {
                const data = await apiRequest("/api/expenses", {
                    method: "GET",
                });

                setExpenses(data as Expense[]);
            } catch (error: any) {
                console.error("Error loading expenses:", error);
                Alert.alert("Error", "Could not load expenses.");
            }
        };

        loadExpenses();
    }, [user?.id, session?.access_token]);

    // Add expense
    const addExpense = async (expense: Omit<Expense, "id">) => {
        try {
            if (!user) throw new Error("Please log in first.");

            const data = await apiRequest("/api/expenses", {
                method: "POST",
                body: JSON.stringify(expense),
            });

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

            const data = await apiRequest(`/api/expenses/${id}`, {
                method: "PUT",
                body: JSON.stringify(updatedExpense),
            });

            setExpenses((previous) =>
                previous.map((expense) =>
                    expense.id === id ? (data.expense as Expense) : expense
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

            await apiRequest(`/api/expenses/${id}`, {
                method: "DELETE",
            });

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
