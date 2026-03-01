import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useColorScheme } from 'react-native';
import { colors, getThemeColors } from '../theme/colors';
import { Typography } from '../components/Typography';
import { Search, UserPlus, Mail, Phone, MoreHorizontal, ChevronRight } from 'lucide-react-native';

export const CustomersScreen = () => {
    const { t } = useTranslation();
    const scheme = useColorScheme();
    const themeColors = getThemeColors(scheme);

    const customers = [
        { id: '1', name: 'John Doe', email: 'john@example.com', phone: '+1 234 567 890', image: 'https://i.pravatar.cc/150?u=1' },
        { id: '2', name: 'Alice Smith', email: 'alice@company.com', phone: '+1 987 654 321', image: 'https://i.pravatar.cc/150?u=2' },
        { id: '3', name: 'Bob Johnson', email: 'bob@tech.io', phone: '+44 123 456 789', image: 'https://i.pravatar.cc/150?u=3' },
        { id: '4', name: 'Sarah Wilson', email: 'sarah@design.com', phone: '+61 412 345 678', image: 'https://i.pravatar.cc/150?u=4' },
        { id: '5', name: 'Michael Brown', email: 'michael@build.com', phone: '+49 170 123 456', image: 'https://i.pravatar.cc/150?u=5' },
    ];

    const renderItem = ({ item }: { item: typeof customers[0] }) => (
        <TouchableOpacity style={[styles.customerCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <Image source={{ uri: item.image }} style={styles.avatar} />
            <View style={styles.customerInfo}>
                <Typography weight="bold">{item.name}</Typography>
                <Typography variant="caption" color={themeColors.textSecondary}>{item.email}</Typography>
            </View>
            <ChevronRight size={20} color={themeColors.textSecondary as any} />
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background }]}>
            <View style={styles.header}>
                <Typography variant="h2" weight="bold">Customers</Typography>
                <TouchableOpacity style={[styles.addButton, { backgroundColor: themeColors.primary }]}>
                    <UserPlus size={20} color={themeColors.white as any} />
                </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
                <View style={[styles.searchInputContainer, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
                    <Search size={20} color={themeColors.textSecondary as any} style={styles.searchIcon} />
                    <Typography color={themeColors.textSecondary}>Search customers...</Typography>
                </View>
            </View>

            <FlatList
                data={customers}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                ListHeaderComponent={() => (
                    <View style={styles.listHeader}>
                        <Typography variant="label" weight="bold" color={themeColors.textSecondary}>ALL CUSTOMERS (128)</Typography>
                        <TouchableOpacity>
                            <Typography variant="label" weight="bold" color={themeColors.primary}>FILTER</Typography>
                        </TouchableOpacity>
                    </View>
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
        marginBottom: 20,
    },
    addButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchContainer: {
        paddingHorizontal: 24,
        marginBottom: 16,
    },
    searchInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 48,
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 16,
    },
    searchIcon: {
        marginRight: 10,
    },
    listContent: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    listHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    customerCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        marginBottom: 12,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginRight: 12,
    },
    customerInfo: {
        flex: 1,
    },
});
