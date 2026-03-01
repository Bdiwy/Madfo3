import React from 'react';
import { View, TextInput, StyleSheet, ViewStyle } from 'react-native';
import { colors, getThemeColors } from '../theme/colors';
import { useColorScheme } from 'react-native';
import { Typography } from './Typography';
import { Mail, Lock, CheckCircle2 } from 'lucide-react-native';

interface InputProps {
    label?: string;
    placeholder: string;
    value: string;
    onChangeText: (text: string) => void;
    secureTextEntry?: boolean;
    icon?: 'mail' | 'lock';
    success?: boolean;
    style?: ViewStyle;
}

export const Input: React.FC<InputProps> = ({
    label,
    placeholder,
    value,
    onChangeText,
    secureTextEntry = false,
    icon,
    success = false,
    style,
}) => {
    const scheme = useColorScheme();
    const themeColors = getThemeColors(scheme);

    return (
        <View style={[styles.container, style]}>
            {label && (
                <Typography variant="label" weight="semiBold" style={styles.label} color={themeColors.textSecondary}>
                    {label.toUpperCase()}
                </Typography>
            )}
            <View style={[styles.inputContainer, { backgroundColor: themeColors.background, borderColor: themeColors.border }]}>
                {icon === 'mail' && <Mail size={20} color={themeColors.textSecondary as any} style={styles.icon} />}
                {icon === 'lock' && <Lock size={20} color={themeColors.textSecondary as any} style={styles.icon} />}
                <TextInput
                    style={[styles.input, { color: themeColors.text }]}
                    placeholder={placeholder}
                    placeholderTextColor={themeColors.textSecondary}
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={secureTextEntry}
                />
                {success && <CheckCircle2 size={20} color={themeColors.success as any} style={styles.successIcon} />}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 10,
        width: '100%',
    },
    label: {
        marginBottom: 8,
        letterSpacing: 0.5,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 8,
        height: 52,
        paddingHorizontal: 12,
    },
    icon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        height: '100%',
        fontSize: 16,
    },
    successIcon: {
        marginLeft: 10,
    },
});
