import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useColorScheme } from 'react-native';
import { colors, getThemeColors } from '../theme/colors';
import { Typography } from '../components/Typography';
import { Search, Download, CreditCard, RefreshCcw, MoreVertical, ShieldCheck } from 'lucide-react-native';
import { payments } from '../constants/mockData';

export const PaymentsScreen = () => {
    const { t } = useTranslation();
    const scheme = useColorScheme();
    const themeColors = getThemeColors(scheme);

    const renderItem = ({ item }: { item: typeof payments[0] }) => (
        <View style={[styles.paymentCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <View style={styles.paymentMain}>
                <View style={[styles.methodIcon, { backgroundColor: '#EFF6FF' }]}>
                    {item.method.includes('Visa') ? <ShieldCheck size={20} color={themeColors.primary as any} /> : <CreditCard size={20} color={themeColors.primary as any} />}
                </View>
                <View style={styles.paymentInfo}>
                    <Typography weight="bold">{item.customer}</Typography>
                    <Typography variant="caption" color={themeColors.textSecondary}>{item.id} • {item.method}</Typography>
                </View>
                <View style={styles.paymentAmount}>
                    <Typography weight="bold">{item.amount}</Typography>
                    <Typography variant="caption" color={themeColors.textSecondary}>{item.time} {item.status === 'Success' ? null : <Typography variant="caption" color={item.status === 'Failed' ? themeColors.error : themeColors.warning} weight="bold">{item.status}</Typography>}</Typography>
                </View>
            </View>

            <View style={[styles.paymentActions, { borderTopColor: themeColors.border }]}>
                <TouchableOpacity style={styles.actionButton}>
                    <RefreshCcw size={16} color={themeColors.textSecondary as any} />
                    <Typography variant="label" weight="bold" color={themeColors.textSecondary} style={styles.actionText}>
                        {item.status === 'Failed' ? 'RETRY PAYMENT' : 'ISSUE REFUND'}
                    </Typography>
                </TouchableOpacity>
                <TouchableOpacity>
                    <MoreVertical size={20} color={themeColors.textSecondary as any} />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background }]}>
            <View style={styles.header}>
                <Typography variant="h2" weight="bold">Payments</Typography>
                <View style={styles.headerIcons}>
                    <TouchableOpacity style={[styles.circleButton, { borderColor: themeColors.border }]}>
                        <Download size={20} color={themeColors.text as any} />
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.circleButton, { borderColor: themeColors.border }]}>
                        <Search size={20} color={themeColors.text as any} />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.searchBar}>
                <View style={[styles.inputContainer, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
                    <Search size={20} color={themeColors.textSecondary as any} style={styles.searchIcon} />
                    <TextInput
                        placeholder="Search customer, ID, or amount..."
                        placeholderTextColor={themeColors.textSecondary}
                        style={[styles.searchInput, { color: themeColors.text }]}
                    />
                </View>
            </View>

            <View style={styles.filterRow}>
                <TouchableOpacity style={[styles.filterButton, { backgroundColor: themeColors.primary }]}>
                    <Typography variant="label" weight="bold" color={themeColors.white}>All 42</Typography>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.filterButton, { borderColor: themeColors.border, borderWidth: 1 }]}>
                    <Typography variant="label" weight="bold">Success</Typography>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.filterButton, { borderColor: themeColors.border, borderWidth: 1 }]}>
                    <Typography variant="label" weight="bold">Pending</Typography>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.filterButton, { borderColor: themeColors.border, borderWidth: 1 }]}>
                    <Typography variant="label" weight="bold">Failed</Typography>
                </TouchableOpacity>
            </View>

            <View style={styles.subHeader}>
                <Typography variant="label" weight="bold" color={themeColors.textSecondary}>RECENT TRANSACTIONS</Typography>
                <TouchableOpacity>
                    <Typography variant="label" weight="bold" color={themeColors.primary}>SAVED VIEWS (2)</Typography>
                </TouchableOpacity>
            </View>

            <FlatList
                data={payments}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                ListFooterComponent={() => (
                    <TouchableOpacity style={[styles.loadMore, { borderColor: themeColors.border }]}>
                        <Typography variant="label" weight="bold">LOAD MORE PAYMENTS</Typography>
                    </TouchableOpacity>
                )}
            />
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
    },
    headerIcons: {
        flexDirection: 'row',
    },
    circleButton: {
        width: 40,
        height: 40,
        borderRadius: 8,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 12,
    },
    searchBar: {
        paddingHorizontal: 24,
        marginTop: 20,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 48,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
    },
    filterRow: {
        flexDirection: 'row',
        paddingHorizontal: 24,
        marginTop: 16,
        justifyContent: 'space-between',
    },
    filterButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 6,
        minWidth: 70,
        alignItems: 'center',
    },
    subHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        marginTop: 24,
        marginBottom: 12,
    },
    listContent: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    paymentCard: {
        borderRadius: 12,
        borderWidth: 1,
        marginBottom: 16,
        overflow: 'hidden',
    },
    paymentMain: {
        flexDirection: 'row',
        padding: 16,
        alignItems: 'center',
    },
    methodIcon: {
        width: 44,
        height: 44,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    paymentInfo: {
        flex: 1,
    },
    paymentAmount: {
        alignItems: 'flex-end',
    },
    paymentActions: {
        flexDirection: 'row',
        padding: 12,
        borderTopWidth: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionText: {
        marginLeft: 8,
    },
    loadMore: {
        marginTop: 16,
        height: 48,
        borderWidth: 1,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    }
});
