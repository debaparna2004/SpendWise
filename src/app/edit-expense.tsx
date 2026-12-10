
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { CATEGORIES } from "../constants/categories";
import { useExpenses } from "../context/ExpenseContext";

export default function EditExpense() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();

    const { expenses, updateExpense } = useExpenses();

    const expense = expenses.find((item) => item.id === id);

    const [title, setTitle] = useState(expense?.title ?? "");
    const [amount, setAmount] = useState(
        expense ? expense.amount.toString() : ""
    );
    const [category, setCategory] = useState(
        expense?.category ?? "Food"
    );
    const [date, setDate] = useState(expense?.date ?? "");
    const [note, setNote] = useState(expense?.note ?? "");

    if (!expense) {
        return (
            <SafeAreaView style={styles.container}>
                <Text style={styles.heading}>Expense not found</Text>
                <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => router.back()}
                >
                    <Text style={styles.cancelText}>Go Back</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    const handleUpdateExpense = () => {
        if (!title.trim() || !amount.trim() || !date.trim()) {
            Alert.alert(
                "Missing details",
                "Please enter a title, amount and date."
            );
            return;
        }

        if (!isFinite(Number(amount)) || Number(amount) <= 0) {
            Alert.alert("Invalid amount", "Enter a valid amount.");
            return;
        }

        updateExpense(id, {
            title: title.trim(),
            amount: Number(amount),
            category,
            date,
            note: note.trim(),
        });

        Alert.alert("Success", "Expense updated successfully!", [
            {
                text: "OK",
                onPress: () => router.back(),
            },
        ]);
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.heading}>Edit Expense</Text>
                <Text style={styles.subtitle}>
                    Update your expense details
                </Text>

                <Text style={styles.label}>Expense Title</Text>
                <TextInput
                    style={styles.input}
                    value={title}
                    onChangeText={setTitle}
                    placeholder="e.g. Lunch"
                />

                <Text style={styles.label}>Amount (₹)</Text>
                <TextInput
                    style={styles.input}
                    value={amount}
                    onChangeText={setAmount}
                    keyboardType="decimal-pad"
                    placeholder="e.g. 250"
                />

                <Text style={styles.label}>Category</Text>
                <View style={styles.categories}>
                    {CATEGORIES.map((item) => (
                        <TouchableOpacity
                            key={item.name}
                            style={[
                                styles.categoryButton,
                                category === item.name && styles.selectedCategory,
                            ]}
                            onPress={() => setCategory(item.name)}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    category === item.name &&
                                    styles.selectedCategoryText,
                                ]}
                            >
                                {item.name}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
                <TextInput
                    style={styles.input}
                    value={date}
                    onChangeText={setDate}
                    placeholder="2026-11-03"
                />

                <Text style={styles.label}>Note (Optional)</Text>
                <TextInput
                    style={[styles.input, styles.noteInput]}
                    value={note}
                    onChangeText={setNote}
                    placeholder="Add a note..."
                    multiline
                />

                <TouchableOpacity
                    style={styles.submitButton}
                    onPress={handleUpdateExpense}
                >
                    <Text style={styles.submitText}>Update Expense</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => router.back()}
                >
                    <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8FAF8",
    },
    content: {
        padding: 22,
        paddingBottom: 40,
    },
    heading: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#1B5E20",
    },
    subtitle: {
        color: "#777",
        marginTop: 6,
        marginBottom: 25,
    },
    label: {
        fontSize: 15,
        fontWeight: "600",
        color: "#333",
        marginBottom: 9,
        marginTop: 17,
    },
    input: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E0E5E0",
        borderRadius: 10,
        padding: 14,
        fontSize: 15,
    },
    categories: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
    },
    categoryButton: {
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 20,
        backgroundColor: "#E8F0E9",
    },
    selectedCategory: {
        backgroundColor: "#1B5E20",
    },
    categoryText: {
        color: "#333",
        fontWeight: "500",
    },
    selectedCategoryText: {
        color: "#FFFFFF",
    },
    noteInput: {
        height: 90,
        textAlignVertical: "top",
    },
    submitButton: {
        backgroundColor: "#1B5E20",
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 30,
    },
    submitText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "bold",
    },
    cancelButton: {
        padding: 14,
        alignItems: "center",
        marginTop: 8,
    },
    cancelText: {
        color: "#666",
        fontWeight: "600",
    },
});
