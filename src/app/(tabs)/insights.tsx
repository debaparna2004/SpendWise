
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { CATEGORIES } from "../../constants/categories";
import { useExpenses } from "../../context/ExpenseContext";

export default function InsightsScreen() {
    const { expenses } = useExpenses();

    const total = expenses.reduce(
        (sum, expense) => sum + expense.amount,
        0
    );

    const categoryData = CATEGORIES.map((category) => {
        const amount = expenses
            .filter((expense) => expense.category === category.name)
            .reduce((sum, expense) => sum + expense.amount, 0);

        return {
            name: category.name,
            amount,
            percentage: total > 0 ? (amount / total) * 100 : 0,
        };
    }).filter((category) => category.amount > 0);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.heading}>Insights</Text>
                <Text style={styles.subtitle}>
                    Understand your spending habits
                </Text>

                <View style={styles.summaryCard}>
                    <Text style={styles.summaryLabel}>Total Spending</Text>
                    <Text style={styles.summaryAmount}>
                        ₹{total.toLocaleString("en-IN")}
                    </Text>
                    <Text style={styles.summaryNote}>
                        Across {expenses.length} transactions
                    </Text>
                </View>

                <Text style={styles.sectionTitle}>
                    Category Breakdown
                </Text>

                {categoryData.length === 0 ? (
                    <View style={styles.emptyCard}>
                        <Text style={styles.emptyTitle}>
                            No spending data yet
                        </Text>
                        <Text style={styles.emptyText}>
                            Add some expenses to see your spending breakdown here.
                        </Text>
                    </View>
                ) : (
                    categoryData.map((category) => (
                        <View key={category.name} style={styles.categoryCard}>
                            <View style={styles.categoryHeader}>
                                <Text style={styles.categoryName}>
                                    {category.name}
                                </Text>
                                <Text style={styles.categoryAmount}>
                                    ₹{category.amount.toLocaleString("en-IN")}
                                </Text>
                            </View>

                            <View style={styles.progressBackground}>
                                <View
                                    style={[
                                        styles.progressFill,
                                        { width: `${category.percentage}%` },
                                    ]}
                                />
                            </View>

                            <Text style={styles.percentage}>
                                {Math.round(category.percentage)}% of total spending
                            </Text>
                        </View>
                    ))
                )}

                <View style={styles.tipCard}>
                    <Text style={styles.tipTitle}>Spending Overview</Text>
                    <Text style={styles.tipText}>
                        {expenses.length === 0
                            ? "Your insights will appear here once you start recording expenses."
                            : `You've recorded ${expenses.length} expenses across ${categoryData.length} categories. Keep tracking to understand your spending patterns.`}
                    </Text>
                </View>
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
        padding: 24,
        borderRadius: 16,
    },
    summaryLabel: {
        color: "#DCEEDC",
        fontSize: 14,
    },
    summaryAmount: {
        color: "#FFFFFF",
        fontSize: 32,
        fontWeight: "bold",
        marginTop: 10,
    },
    summaryNote: {
        color: "#DCEEDC",
        fontSize: 12,
        marginTop: 7,
    },
    sectionTitle: {
        fontSize: 19,
        fontWeight: "bold",
        color: "#222",
        marginTop: 28,
        marginBottom: 15,
    },
    categoryCard: {
        backgroundColor: "#FFFFFF",
        padding: 17,
        borderRadius: 12,
        marginBottom: 12,
    },
    categoryHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    categoryName: {
        fontSize: 15,
        fontWeight: "600",
        color: "#333",
    },
    categoryAmount: {
        fontSize: 15,
        fontWeight: "bold",
        color: "#222",
    },
    progressBackground: {
        height: 9,
        backgroundColor: "#E8F0E9",
        borderRadius: 10,
        marginTop: 13,
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        backgroundColor: "#1B5E20",
        borderRadius: 10,
    },
    percentage: {
        color: "#888",
        fontSize: 12,
        marginTop: 8,
    },
    emptyCard: {
        backgroundColor: "#FFFFFF",
        padding: 22,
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
        textAlign: "center",
        marginTop: 8,
    },
    tipCard: {
        backgroundColor: "#E8F0E9",
        padding: 18,
        borderRadius: 12,
        marginTop: 15,
    },
    tipTitle: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#1B5E20",
    },
    tipText: {
        color: "#555",
        fontSize: 13,
        lineHeight: 20,
        marginTop: 8,
    },
});
