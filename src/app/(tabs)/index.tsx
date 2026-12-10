
import { useRouter } from "expo-router";
import { useState } from "react";

import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

import { useAuth } from "../../context/AuthContext";
import { useExpenses } from "../../context/ExpenseContext";

export default function HomeScreen() {
    const router = useRouter();
    const { expenses } = useExpenses();

    const { signOut } = useAuth();
    const [loggingOut, setLoggingOut] = useState(false);

    const handleLogout = () => {
        Alert.alert(
            "Log Out",
            "Are you sure you want to log out?",
            [
                {
                    text: "Cancel",
                    style: "cancel",
                },
                {
                    text: "Log Out",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            setLoggingOut(true);
                            await signOut();
                            router.replace("/(auth)/login");
                        } catch (error: any) {
                            Alert.alert("Logout Failed", error.message);
                        } finally {
                            setLoggingOut(false);
                        }
                    },
                },
            ]
        );
    };

    const today = new Date().toISOString().split("T")[0];
    const currentMonth = today.slice(0, 7);

    const monthlyExpenses = expenses.filter((expense) =>
        expense.date.startsWith(currentMonth)
    );

    const todayExpenses = expenses.filter(
        (expense) => expense.date === today
    );

    const monthlyTotal = monthlyExpenses.reduce(
        (sum, expense) => sum + expense.amount,
        0
    );

    const todayTotal = todayExpenses.reduce(
        (sum, expense) => sum + expense.amount,
        0
    );

    const recentExpenses = [...expenses]
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 5);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Hello there,</Text>
                        <Text style={styles.heading}>SpendWise</Text>
                    </View>

                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>S</Text>
                    </View>
                </View>

                <View style={styles.mainCard}>
                    <Text style={styles.cardLabel}>
                        Total Monthly Spending
                    </Text>
                    <Text style={styles.mainAmount}>
                        ₹{monthlyTotal.toLocaleString("en-IN")}
                    </Text>
                    <Text style={styles.cardNote}>
                        Your spending this month
                    </Text>
                </View>

                <View style={styles.summaryRow}>
                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryLabel}>
                            Today's Spending
                        </Text>
                        <Text style={styles.summaryAmount}>
                            ₹{todayTotal.toLocaleString("en-IN")}
                        </Text>
                    </View>

                    <View style={styles.summaryCard}>
                        <Text style={styles.summaryLabel}>
                            Transactions
                        </Text>
                        <Text style={styles.summaryAmount}>
                            {monthlyExpenses.length}
                        </Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => router.push("/add-expense")}
                >
                    <Text style={styles.addButtonText}>
                        + Add Expense
                    </Text>
                </TouchableOpacity>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                        Recent Expenses
                    </Text>

                    <TouchableOpacity
                        onPress={() => router.push("/(tabs)/expenses")}
                    >
                        <Text style={styles.seeAll}>See all</Text>
                    </TouchableOpacity>
                </View>

                {recentExpenses.length === 0 ? (
                    <View style={styles.emptyCard}>
                        <Text style={styles.emptyText}>
                            No expenses yet. Add your first expense!
                        </Text>
                    </View>
                ) : (
                    recentExpenses.map((expense) => (
                        <View key={expense.id} style={styles.transactionCard}>
                            <View style={styles.transactionIcon}>
                                <Text>💰</Text>
                            </View>

                            <View style={styles.transactionDetails}>
                                <Text style={styles.transactionTitle}>
                                    {expense.title}
                                </Text>
                                <Text style={styles.transactionCategory}>
                                    {expense.category} · {expense.date}
                                </Text>
                            </View>

                            <Text style={styles.transactionAmount}>
                                - ₹{expense.amount.toLocaleString("en-IN")}
                            </Text>
                        </View>
                    ))
                )}

                <TouchableOpacity
                    style={styles.logoutButton}
                    onPress={handleLogout}
                    disabled={loggingOut}
                >
                    <Text style={styles.logoutButtonText}>
                        {loggingOut ? "Logging out..." : "Log Out"}
                    </Text>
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
        padding: 20,
        paddingBottom: 35,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 25,
    },
    greeting: {
        fontSize: 14,
        color: "#777",
    },
    heading: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#1B5E20",
        marginTop: 3,
    },
    avatar: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: "#1B5E20",
        justifyContent: "center",
        alignItems: "center",
    },
    avatarText: {
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: "bold",
    },
    mainCard: {
        backgroundColor: "#1B5E20",
        padding: 24,
        borderRadius: 18,
        marginBottom: 18,
    },
    cardLabel: {
        color: "#DCEEDC",
        fontSize: 14,
    },
    mainAmount: {
        color: "#FFFFFF",
        fontSize: 32,
        fontWeight: "bold",
        marginTop: 10,
    },
    cardNote: {
        color: "#DCEEDC",
        fontSize: 12,
        marginTop: 8,
    },
    summaryRow: {
        flexDirection: "row",
        gap: 12,
    },
    summaryCard: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        padding: 18,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#E8EDE8",
    },
    summaryLabel: {
        color: "#777",
        fontSize: 12,
    },
    summaryAmount: {
        color: "#222",
        fontSize: 22,
        fontWeight: "bold",
        marginTop: 8,
    },
    addButton: {
        backgroundColor: "#1B5E20",
        padding: 16,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 20,
    },
    addButtonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "bold",
    },
    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 30,
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#222",
    },
    seeAll: {
        color: "#1B5E20",
        fontWeight: "600",
    },
    transactionCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
    },
    transactionIcon: {
        width: 42,
        height: 42,
        borderRadius: 12,
        backgroundColor: "#E8F0E9",
        justifyContent: "center",
        alignItems: "center",
    },
    transactionDetails: {
        flex: 1,
        marginLeft: 12,
    },
    transactionTitle: {
        fontSize: 15,
        fontWeight: "600",
        color: "#222",
    },
    transactionCategory: {
        fontSize: 12,
        color: "#888",
        marginTop: 4,
    },
    transactionAmount: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#333",
    },
    emptyCard: {
        backgroundColor: "#FFFFFF",
        padding: 20,
        borderRadius: 12,
        alignItems: "center",
    },
    emptyText: {
        color: "#888",
        textAlign: "center",
    },
    logoutButton: {
        backgroundColor: "#FFFFFF",
        padding: 15,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 30,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: "#E5E7EB",
    },
    logoutButtonText: {
        color: "#B91C1C",
        fontSize: 15,
        fontWeight: "600",
    },
});
