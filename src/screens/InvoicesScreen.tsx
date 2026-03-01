import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useColorScheme } from 'react-native';
import { colors, getThemeColors } from '../theme/colors';
import { Typography } from '../components/Typography';
import { Plus, Receipt, History, Eye, FileText } from 'lucide-react-native';
import { Button } from '../components/Button';

export const InvoicesScreen = () => {
    const { t } = useTranslation();
    const scheme = useColorScheme();
    const themeColors = getThemeColors(scheme);

    const invoiceStats = [
        { label: 'Draft', count: 12, color: themeColors.textSecondary },
        { label: 'Sent', count: 45, color: themeColors.primary },
        { label: 'Paid', count: 128, color: themeColors.success },
        { label: 'Overdue', count: 5, color: themeColors.error },
    ];

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background }]}>
            <View style={styles.header}>
                <Typography variant="h2" weight="bold">Invoices</Typography>
                <TouchableOpacity style={styles.addButton}>
                    <Plus size={24} color={themeColors.primary as any} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.statsContainer}>
                    {invoiceStats.map((stat, index) => (
                        <View key={index} style={[styles.statItem, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
                            <Typography variant="h2" weight="bold" color={stat.color}>{stat.count}</Typography>
                            <Typography variant="caption" color={themeColors.textSecondary}>{stat.label}</Typography>
                        </View>
                    ))}
                </View>

                <View style={styles.actionsContainer}>
                    <TouchableOpacity style={[styles.mainAction, { backgroundColor: themeColors.primary }]}>
                        <Plus size={32} color={themeColors.white as any} />
                        <Typography weight="bold" color={themeColors.white} style={styles.actionLabel}>Create New Invoice</Typography>
                    </TouchableOpacity>

                    <View style={styles.secondaryActions}>
                        <TouchableOpacity style={[styles.smallAction, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
                            <History size={24} color={themeColors.text as any} />
                            <Typography variant="label" weight="bold" style={styles.smallActionLabel}>History</Typography>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.smallAction, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
                            <Eye size={24} color={themeColors.text as any} />
                            <Typography variant="label" weight="bold" style={styles.smallActionLabel}>Preview</Typography>
                        </TouchableOpacity>
                    </View>
                </View>

                <Typography variant="h3" weight="bold" style={styles.sectionTitle}>Recent Invoices</Typography>

                {[1, 2, 3].map((i) => (
                    <View key={i} style={[styles.invoiceItem, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
                        <View style={[styles.invoiceIcon, { backgroundColor: '#F3F4F6' }]}>
                            <FileText size={20} color={themeColors.textSecondary as any} />
                        </View>
                        <View style={styles.invoiceInfo}>
                            <Typography weight="bold">INV-2024-00{i}</Typography>
                            <Typography variant="caption" color={themeColors.textSecondary}>Customer Name • March {i}, 2024</Typography>
                        </View>
                        <View style={styles.invoiceMeta}>
                            <Typography weight="bold">$1,200.00</Typography>
                            <Typography variant="label" color={themeColors.success} weight="bold">PAID</Typography>
                        </View>
                    </View>
                ))}

                <Button
                    variant="outline"
                    title="VIEW ALL INVOICES"
                    onPress={() => { }}
                    style={styles.viewAllButton}
                />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingTop: 60,
        paddingHorizontal: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    addButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        padding: 24,
    },
    statsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    statItem: {
        width: '48%',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        marginBottom: 16,
        alignItems: 'center',
    },
    actionsContainer: {
        marginBottom: 32,
    },
    mainAction: {
        height: 120,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    actionLabel: {
        marginTop: 12,
        fontSize: 18,
    },
    secondaryActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    smallAction: {
        width: '48%',
        height: 80,
        borderRadius: 16,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    smallActionLabel: {
        marginTop: 8,
    },
    sectionTitle: {
        marginBottom: 16,
    },
    invoiceItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        marginBottom: 12,
    },
    invoiceIcon: {
        width: 40,
        height: 40,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    invoiceInfo: {
        flex: 1,
    },
    invoiceMeta: {
        alignItems: 'flex-end',
    },
    viewAllButton: {
        marginTop: 12,
    }
});
