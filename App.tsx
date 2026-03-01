import React, { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import FlashMessage from 'react-native-flash-message';
import { AppNavigator } from './src/navigation';
import './src/i18n'; // Initialize i18n
import { colors } from './src/theme/colors';

export default function App() {
  const scheme = useColorScheme() || 'light';

  const MyDefaultTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: colors.light.primary,
      background: colors.light.background,
      card: colors.light.card,
      text: colors.light.text,
      border: colors.light.border,
    },
  };

  const MyDarkTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: colors.dark.primary,
      background: colors.dark.background,
      card: colors.dark.card,
      text: colors.dark.text,
      border: colors.dark.border,
    },
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={scheme === 'dark' ? MyDarkTheme : MyDefaultTheme}>
        <AppNavigator />
        <FlashMessage position="top" />
        <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
