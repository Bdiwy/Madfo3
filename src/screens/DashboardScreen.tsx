import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useColorScheme } from 'react-native';
import { colors, getThemeColors } from '../theme/colors';
import { Typography } from '../components/Typography';
import { Search, Bell, TrendingUp, MoreVertical, Plus } from 'lucide-react-native';
import { LineChart } from 'react-native-chart-kit';
import { recentActivity, revenueData, chartData } from '../constants/mockData';

const screenWidth = Dimensions.get("window").width;

export const DashboardScreen = () => {
    const { t } = useTranslation();
    const scheme = useColorScheme();
    const themeColors = getThemeColors(scheme);

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background }]}>
            <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
                <View style={styles.headerTop}>
                    <Typography variant="h3" weight="bold">Fintech Payments</Typography>
                    <View style={styles.headerIcons}>
                        <TouchableOpacity style={styles.iconButton}>
                            <Search color={themeColors.text as any} size={24} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.iconButton}>
                            <Bell color={themeColors.text as any} size={24} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.statsRow}>
                    <View style={[styles.statCard, { backgroundColor: '#EFF6FF', flex: 0.58 }]}>
                        <View style={styles.statHeader}>
                            <Typography variant="label" weight="semiBold" color={themeColors.textSecondary}>TOTAL REVENUE</Typography>
                            <TrendingUp size={16} color={themeColors.primary as any} />
                        </View>
                        <Typography variant="h2" weight="bold" style={styles.statValue}>{revenueData.total}</Typography>
                        <View style={styles.statBadge}>
                            <Typography variant="label" weight="bold" color={themeColors.primary}>
                                {revenueData.change} <Typography variant="label" color={themeColors.textSecondary}>vs last month</Typography>
                            </Typography>
                        </View>
                    </View>

                    <View style={[styles.statCard, { backgroundColor: themeColors.card, flex: 0.4 }]}>
                        <Typography variant="label" weight="semiBold" color={themeColors.textSecondary}>SUCCESSFUL</Typography>
                        <Typography variant="h2" weight="bold" style={styles.statValue}>{revenueData.successful}</Typography>
                        <Typography variant="label" color={themeColors.textSecondary}>{revenueData.conversion} conversion</Typography>
                    </View>
                </View>

                <View style={styles.sectionHeader}>
                    <Typography weight="bold">Revenue Trends</Typography>
                    <View style={[styles.toggleContainer, { backgroundColor: themeColors.border }]}>
                        <View style={[styles.toggleActive, { backgroundColor: themeColors.card }]}>
                            <Typography variant="label" weight="bold">7D</Typography>
                        </View>
                        <View style={styles.toggleInactive}>
                            <Typography variant="label" color={themeColors.textSecondary}>30D</Typography>
                        </View>
                    </View>
                </View>

                <LineChart
                    data={chartData}
                    width={screenWidth - 48}
                    height={220}
                    chartConfig={{
                        backgroundColor: themeColors.card,
                        backgroundGradientFrom: themeColors.card,
                        backgroundGradientTo: themeColors.card,
                        decimalPlaces: 0,
                        color: (opacity = 1) => `rgba(37, 99, 235, ${opacity})`,
                        labelColor: (opacity = 1) => themeColors.textSecondary,
                        style: {
                            borderRadius: 16,
                        },
                        propsForDots: {
                            r: "0",
                        },
                    }}
                    bezier
                    style={styles.chart}
                    withHorizontalLines={true}
                    withVerticalLines={false}
                    withDots={false}
                    withShadow={false}
                    withInnerLines={true}
                />

                <View style={styles.sectionHeader}>
                    <Typography weight="bold">Recent Activity</Typography>
                    <TouchableOpacity>
                        <Typography color={themeColors.primary} weight="semiBold">View All</Typography>
                    </TouchableOpacity>
                </View>

                {recentActivity.map((item) => (
                    <View key={item.id} style={[styles.activityItem, { borderBottomColor: themeColors.border }]}>
                        <View style={[styles.activityIcon, { backgroundColor: themeColors.border }]}>
                            <Typography variant="h3">🏢</Typography>
                        </View>
                        <View style={styles.activityInfo}>
                            <Typography weight="bold">{item.title}</Typography>
                            <Typography variant="caption" color={themeColors.textSecondary}>{item.time}</Typography>
                        </View>
                        <View style={styles.activityMeta}>
                            <Typography weight="bold" color={item.type === 'income' ? themeColors.text : themeColors.text}>{item.amount}</Typography>
                            <View style={[styles.statusBadge, { backgroundColor: item.status === 'Success' ? '#F0FDF4' : item.status === 'Pending' ? '#FFFBEB' : '#FEF2F2' }]}>
                                <Typography variant="label" weight="bold" color={item.status === 'Success' ? '#16A34A' : item.status === 'Pending' ? '#D97706' : '#DC2626'}>
                                    {item.status}
                                </Typography>
                            </View>
                        </View>
                    </View>
                ))}

                <View style={[styles.connectivityCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
                    <View style={[styles.connectivityIcon, { backgroundColor: '#EFF6FF' }]}>
                        <Typography>⚙️</Typography>
                    </View>
                    <View style={styles.connectivityInfo}>
                        <Typography weight="bold">API Connectivity</Typography>
                        <Typography variant="caption" color={themeColors.textSecondary}>All systems operational</Typography>
                    </View>
                    <Plus size={20} color={themeColors.textSecondary as any} style={{ transform: [{ rotate: '45deg' }] }} />
                </View>
            </ScrollView>

            <TouchableOpacity style={styles.fab}>
                <Plus color={"#FFFFFF" as any} size={32} />
            </TouchableOpacity>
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
        paddingBottom: 20,
        borderBottomWidth: 1,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerIcons: {
        flexDirection: 'row',
    },
    iconButton: {
        marginLeft: 16,
    },
    scrollContent: {
        padding: 24,
        paddingBottom: 100,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    statCard: {
        padding: 16,
        borderRadius: 12,
    },
    statHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    statValue: {
        marginVertical: 4,
    },
    statBadge: {
        marginTop: 8,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 16,
    },
    toggleContainer: {
        flexDirection: 'row',
        borderRadius: 6,
        padding: 2,
    },
    toggleActive: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 4,
    },
    toggleInactive: {
        paddingHorizontal: 12,
        paddingVertical: 4,
    },
    chart: {
        marginVertical: 8,
        borderRadius: 16,
        marginLeft: -12,
    },
    activityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
    },
    activityIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    activityInfo: {
        flex: 1,
    },
    activityMeta: {
        alignItems: 'flex-end',
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
        marginTop: 4,
    },
    connectivityCard: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 24,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
    },
    connectivityIcon: {
        width: 40,
        height: 40,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    connectivityInfo: {
        flex: 1,
    },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 24,
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#3B82F6',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#3B82F6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
});
