export const colors = {
    light: {
        primary: '#2563EB',
        background: '#F9FAFB',
        card: '#FFFFFF',
        text: '#111827',
        textSecondary: '#6B7280',
        border: '#E5E7EB',
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        white: '#FFFFFF',
        black: '#000000',
        tabBar: '#FFFFFF',
        tabBarActive: '#2563EB',
        tabBarInactive: '#9CA3AF',
    },
    dark: {
        primary: '#3B82F6',
        background: '#111827',
        card: '#1F2937',
        text: '#F9FAFB',
        textSecondary: '#9CA3AF',
        border: '#374151',
        success: '#34D399',
        warning: '#FBBF24',
        error: '#F87171',
        white: '#FFFFFF',
        black: '#000000',
        tabBar: '#1F2937',
        tabBarActive: '#3B82F6',
        tabBarInactive: '#6B7280',
    },
};

export type ThemeColors = typeof colors.light;

export const getThemeColors = (scheme: string | null | undefined): ThemeColors => {
    if (scheme === 'dark') return colors.dark;
    return colors.light;
};
