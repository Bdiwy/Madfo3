import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { colors, getThemeColors } from '../theme/colors';
import { useColorScheme } from 'react-native';

interface TypographyProps extends TextProps {
    variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'label';
    color?: string;
    weight?: 'normal' | 'bold' | 'semiBold' | 'medium';
    align?: 'left' | 'center' | 'right';
}

export const Typography: React.FC<TypographyProps> = ({
    variant = 'body',
    color,
    weight = 'normal',
    align = 'left',
    style,
    children,
    ...props
}) => {
    const scheme = useColorScheme();
    const themeColors = getThemeColors(scheme);

    const getFontSize = () => {
        switch (variant) {
            case 'h1': return 28;
            case 'h2': return 22;
            case 'h3': return 18;
            case 'body': return 16;
            case 'caption': return 12;
            case 'label': return 11;
            default: return 16;
        }
    };

    const getFontWeight = () => {
        switch (weight) {
            case 'bold': return '700';
            case 'semiBold': return '600';
            case 'medium': return '500';
            default: return '400';
        }
    };

    return (
        <Text
            style={[
                {
                    fontSize: getFontSize(),
                    fontWeight: getFontWeight(),
                    color: color || themeColors.text,
                    textAlign: align,
                },
                style,
            ]}
            {...props}
        >
            {children}
        </Text>
    );
};
