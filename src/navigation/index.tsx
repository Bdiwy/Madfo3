import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useColorScheme } from 'react-native';
import { colors, getThemeColors } from '../theme/colors';
import { LayoutGrid, CreditCard, Receipt, Users, MoreHorizontal } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';

// Screens
import { DashboardScreen } from '../screens/DashboardScreen';
import { PaymentsScreen } from '../screens/PaymentsScreen';
import { InvoicesScreen } from '../screens/InvoicesScreen';
import { CustomersScreen } from '../screens/CustomersScreen';
import { LoginScreen } from '../screens/LoginScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabNavigator() {
    const scheme = useColorScheme();
    const themeColors = getThemeColors(scheme);
    const { t } = useTranslation();

    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: themeColors.tabBarActive,
                tabBarInactiveTintColor: themeColors.tabBarInactive,
                tabBarStyle: {
                    backgroundColor: themeColors.tabBar,
                    borderTopColor: themeColors.border,
                    height: 85,
                    paddingBottom: 25,
                },
                headerShown: false,
            }}
        >
            <Tab.Screen
                name="Home"
                component={DashboardScreen}
                options={{
                    tabBarLabel: t('tabs.home'),
                    tabBarIcon: ({ color, size }) => <LayoutGrid color={color as any} size={size} />,
                }}
            />
            <Tab.Screen
                name="Payments"
                component={PaymentsScreen}
                options={{
                    tabBarLabel: t('tabs.payments'),
                    tabBarIcon: ({ color, size }) => <CreditCard color={color as any} size={size} />,
                }}
            />
            <Tab.Screen
                name="Invoices"
                component={InvoicesScreen}
                options={{
                    tabBarLabel: t('tabs.invoices'),
                    tabBarIcon: ({ color, size }) => <Receipt color={color as any} size={size} />,
                }}
            />
            <Tab.Screen
                name="Customers"
                component={CustomersScreen}
                options={{
                    tabBarLabel: t('tabs.customers'),
                    tabBarIcon: ({ color, size }) => <Users color={color as any} size={size} />,
                }}
            />
            <Tab.Screen
                name="More"
                component={DashboardScreen} // Placeholder
                options={{
                    tabBarLabel: t('tabs.more'),
                    tabBarIcon: ({ color, size }) => <MoreHorizontal color={color as any} size={size} />,
                }}
            />
        </Tab.Navigator>
    );
}

export const AppNavigator = () => {
    // set explicitly to true to show the dashboard by default for this demo
    const [isAuthenticated, setIsAuthenticated] = React.useState(true);

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {isAuthenticated ? (
                <Stack.Screen name="Main" component={TabNavigator} />
            ) : (
                <Stack.Screen name="Login" component={LoginScreen} />
            )}
        </Stack.Navigator>
    );
};
