import React from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { colors, getThemeColors } from '../theme/colors';
import { useColorScheme } from 'react-native';
import { Typography } from './Typography';
import { ChevronRight } from 'lucide-react-native';

interface ButtonProps {
    onPress: () => void;
    title: string;
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    loading?: boolean;
    disabled?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
    icon?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
    onPress,
    title,
    variant = 'primary',
    loading = false,
    disabled = false,
    style,
    textStyle,
    icon = false,
}) => {
    const scheme = useColorScheme();
    const themeColors = getThemeColors(scheme);

    const getBackgroundColor = () => {
        if (disabled) return themeColors.border;
        switch (variant) {
            case 'primary': return themeColors.primary;
            case 'secondary': return themeColors.card;
            case 'outline': return 'transparent';
            case 'ghost': return 'transparent';
            default: return themeColors.primary;
        }
    };

    const getTextColor = () => {
        if (disabled) return themeColors.textSecondary;
        switch (variant) {
            case 'primary': return themeColors.white;
            case 'secondary': return themeColors.text;
            case 'outline': return themeColors.primary;
            case 'ghost': return themeColors.textSecondary;
            default: return themeColors.white;
        }
    };

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled || loading}
            style={[
                styles.button,
                { backgroundColor: getBackgroundColor() },
                variant === 'outline' && { borderWidth: 1, borderColor: themeColors.primary },
                style,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={getTextColor()} />
            ) : (
                <>
                    <Typography
                        style={[styles.text, { color: getTextColor() }, textStyle]}
                        weight="semiBold"
                    >
                        {title}
                    </Typography>
                    {icon && <ChevronRight color={getTextColor()} size={20} style={styles.icon} />}
                </>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        height: 52,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
        marginVertical: 8,
    },
    text: {
        fontSize: 16,
    },
    icon: {
        marginLeft: 8,
    },
});
