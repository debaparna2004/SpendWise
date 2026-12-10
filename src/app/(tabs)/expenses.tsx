
import { useRouter } from "expo-router";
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
import { CATEGORIES } from "../../constants/categories";
import { useExpenses } from "../../context/ExpenseContext";

export default function ExpensesScreen() {
    const router = useRouter();
    const { expenses, deleteExpense } = useExpenses();

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    const categories = ["All", ...CATEGORIES.map((item) => item.name)];

    const filteredExpenses = expenses.filter((expense) => {
        const matchesSearch = expense.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            expense.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const total = expenses.reduce(
        (sum, expense) => sum + expense.amount,
        0
    );

    const confirmDelete = (id: string, title: string) => {
        Alert.alert(
            "Delete Expense",
            `Are you sure you want to delete "${title}"?`,
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => deleteExpense(id),
                },
            ]
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.heading}>My Expenses</Text>
                <Text style={styles.subtitle}>
                    Keep track of where your money goes
                </Text>

                <View style={styles.summaryCard}>
                    <Text style={styles.summaryLabel}>Total Recorded Expenses</Text>
                    <Text style={styles.summaryAmount}>
                        ₹{total.toLocaleString("en-IN")}
                    </Text>
                    <Text style={styles.summaryNote}>
                        {expenses.length} transactions
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => router.push("/add-expense")}
                >
                    <Text style={styles.addButtonText}>+ Add Expense</Text>
                </TouchableOpacity>

                <TextInput
                    style={styles.searchInput}
                    placeholder="Search expenses..."
                    value={search}
                    onChangeText={setSearch}
                />

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.categoryScroll}
                >
                    {categories.map((category) => (
                        <TouchableOpacity
                            key={category}
                            style={[
                                styles.categoryChip,
                                selectedCategory === category && styles.selectedChip,
                            ]}
                            onPress={() => setSelectedCategory(category)}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    selectedCategory === category &&
                                    styles.selectedCategoryText,
                                ]}
                            >
                                {category}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <Text style={styles.sectionTitle}>Transactions</Text>

                {filteredExpenses.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyTitle}>No expenses found</Text>
                        <Text style={styles.emptyText}>
                            Add an expense or try a different search.
                        </Text>
                    </View>
                ) : (
                    filteredExpenses.map((expense) => (
                        <View key={expense.id} style={styles.expenseCard}>
                            <View style={styles.expenseDetails}>
                                <Text style={styles.expenseTitle}>
                                    {expense.title}
                                </Text>
                                <Text style={styles.expenseCategory}>
                                    {expense.category} · {expense.date}
                                </Text>
                                {expense.note ? (
                                    <Text style={styles.expenseNote}>
                                        {expense.note}
                                    </Text>
                                ) : null}
                            </View>

                            <View style={styles.rightSection}>
                                <Text style={styles.expenseAmount}>
                                    ₹{expense.amount.toLocaleString("en-IN")}
                                </Text>

                                <View style={styles.actions}>
                                    <TouchableOpacity
                                        onPress={() =>
                                            router.push({
                                                pathname: "/edit-expense",
                                                params: { id: expense.id },
                                            })
                                        }
                                    >
                                        <Text style={styles.editText}>Edit</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        onPress={() =>
                                            confirmDelete(expense.id, expense.title)
                                        }
                                    >
                                        <Text style={styles.deleteText}>Delete</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>
                    ))
                )}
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
        padding: 20,
        paddingBottom: 35,
    },
    heading: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#1B5E20",
    },
    subtitle: {
        color: "#777",
        marginTop: 6,
        marginBottom: 22,
    },
    summaryCard: {
        backgroundColor: "#1B5E20",
        padding: 22,
        borderRadius: 16,
    },
    summaryLabel: {
        color: "#DCEEDC",
        fontSize: 14,
    },
    summaryAmount: {
        color: "#FFFFFF",
        fontSize: 30,
        fontWeight: "bold",
        marginTop: 9,
    },
    summaryNote: {
        color: "#DCEEDC",
        marginTop: 6,
        fontSize: 12,
    },
    addButton: {
        backgroundColor: "#1B5E20",
        padding: 15,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 18,
    },
    addButtonText: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "bold",
    },
    searchInput: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E0E5E0",
        borderRadius: 10,
        padding: 14,
        marginTop: 22,
    },
    categoryScroll: {
        marginTop: 17,
        maxHeight: 42,
    },
    categoryChip: {
        backgroundColor: "#E8F0E9",
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        marginRight: 9,
    },
    selectedChip: {
        backgroundColor: "#1B5E20",
    },
    categoryText: {
        color: "#333",
        fontWeight: "500",
    },
    selectedCategoryText: {
        color: "#FFFFFF",
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#222",
        marginTop: 25,
        marginBottom: 14,
    },
    expenseCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        padding: 16,
        borderRadius: 12,
        marginBottom: 10,
    },
    expenseDetails: {
        flex: 1,
    },
    expenseTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#222",
    },
    expenseCategory: {
        color: "#888",
        fontSize: 12,
        marginTop: 5,
    },
    expenseNote: {
        color: "#777",
        fontSize: 12,
        marginTop: 4,
    },
    rightSection: {
        alignItems: "flex-end",
        marginLeft: 10,
    },
    expenseAmount: {
        fontWeight: "bold",
        fontSize: 15,
        color: "#222",
    },
    actions: {
        flexDirection: "row",
        gap: 12,
        marginTop: 8,
    },
    editText: {
        color: "#1B5E20",
        fontSize: 12,
        fontWeight: "600",
    },
    deleteText: {
        color: "#D32F2F",
        fontSize: 12,
    },
    emptyState: {
        backgroundColor: "#FFFFFF",
        padding: 25,
        borderRadius: 12,
        alignItems: "center",
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: "600",
        color: "#333",
    },
    emptyText: {
        color: "#888",
        marginTop: 7,
        textAlign: "center",
    },
});
