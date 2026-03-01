import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useColorScheme } from 'react-native';
import { colors, getThemeColors } from '../theme/colors';
import { Typography } from '../components/Typography';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Github } from 'lucide-react-native';
import { Zap, ShieldCheck } from 'lucide-react-native';

export const LoginScreen = ({ navigation }: any) => {
    const { t } = useTranslation();
    const scheme = useColorScheme();
    const themeColors = getThemeColors(scheme);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <ScrollView contentContainerStyle={[styles.container, { backgroundColor: themeColors.card }]}>
            <View style={styles.header}>
                <View style={[styles.logoContainer, { backgroundColor: '#111827' }]}>
                    <Zap color={"#FFFFFF" as any} size={40} fill={"#FFFFFF" as any} />
                </View>
                <Typography variant="h1" weight="bold" style={styles.title}>
                    {t('auth.welcomeBack')}
                </Typography>
                <Typography color={themeColors.textSecondary} align="center" style={styles.subtitle}>
                    {t('auth.subtitle')}
                </Typography>
            </View>

            <View style={[styles.alert, { backgroundColor: '#EFF6FF', borderColor: '#3B82F6' }]}>
                <ShieldCheck size={20} color={"#3B82F6" as any} />
                <View style={styles.alertContent}>
                    <Typography variant="label" weight="bold" color="#3B82F6">
                        MULTI-FACTOR AUTH
                    </Typography>
                    <Typography variant="caption" color="#3B82F6">
                        An authorization code will be required after your password check.
                    </Typography>
                </View>
                <View style={styles.badge}>
                    <Typography variant="label" weight="bold" color="#3B82F6">ACTIVE</Typography>
                </View>
            </View>

            <View style={styles.socialButtons}>
                <TouchableOpacity style={[styles.socialButton, { borderColor: themeColors.border }]}>
                    <Github size={20} color={themeColors.text as any} />
                    <Typography weight="medium" style={styles.socialText}>{t('auth.github')}</Typography>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.socialButton, { borderColor: themeColors.border }]}>
                    <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg' }} style={{ width: 20, height: 20 }} />
                    <Typography weight="medium" style={styles.socialText}>{t('auth.google')}</Typography>
                </TouchableOpacity>
            </View>

            <View style={styles.dividerContainer}>
                <View style={[styles.divider, { backgroundColor: themeColors.border }]} />
                <Typography variant="label" color={themeColors.textSecondary} style={styles.dividerText}>
                    {t('auth.orContinueWith')}
                </Typography>
                <View style={[styles.divider, { backgroundColor: themeColors.border }]} />
            </View>

            <Input
                label={t('auth.email')}
                placeholder="name@company.com"
                value={email}
                onChangeText={setEmail}
                icon="mail"
                success={email.includes('@')}
            />

            <View style={styles.passwordHeader}>
                <Typography variant="label" weight="semiBold" color={themeColors.textSecondary}>
                    {t('auth.password')}
                </Typography>
                <TouchableOpacity>
                    <Typography variant="label" weight="bold" color={themeColors.primary}>
                        {t('auth.forgotPassword')}
                    </Typography>
                </TouchableOpacity>
            </View>
            <Input
                placeholder="••••••••"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                icon="lock"
            />

            <TouchableOpacity style={styles.rememberMe}>
                <View style={[styles.checkbox, { borderColor: themeColors.border }]} />
                <Typography variant="label" weight="semiBold" color={themeColors.textSecondary}>
                    {t('auth.rememberMe')}
                </Typography>
            </TouchableOpacity>

            <Button
                title={t('auth.signIn')}
                onPress={() => { }} // Handle auth
                icon
                style={styles.signInButton}
            />

            <View style={styles.footer}>
                <Typography variant="label" weight="semiBold" color={themeColors.textSecondary}>
                    {t('auth.noAccount')}
                </Typography>
                <TouchableOpacity>
                    <Typography weight="bold" style={styles.contactSales}>
                        {t('auth.contactSales')}
                    </Typography>
                </TouchableOpacity>
            </View>

            <View style={styles.pciContainer}>
                <ShieldCheck size={14} color={themeColors.textSecondary as any} />
                <Typography variant="label" color={themeColors.textSecondary} style={styles.pciText}>
                    PCI-DSS COMPLIANT
                </Typography>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 24,
        paddingTop: 60,
        flexGrow: 1,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    logoContainer: {
        width: 80,
        height: 80,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        marginBottom: 8,
        letterSpacing: 1,
    },
    subtitle: {
        lineHeight: 20,
        paddingHorizontal: 20,
    },
    alert: {
        flexDirection: 'row',
        padding: 16,
        borderRadius: 8,
        borderWidth: 1,
        alignItems: 'center',
        marginBottom: 24,
    },
    alertContent: {
        flex: 1,
        marginLeft: 12,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        backgroundColor: '#DBEAFE',
    },
    socialButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    socialButton: {
        flex: 0.48,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 48,
        borderRadius: 8,
        borderWidth: 1,
    },
    socialText: {
        marginLeft: 8,
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    divider: {
        flex: 1,
        height: 1,
    },
    dividerText: {
        marginHorizontal: 12,
    },
    passwordHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    rememberMe: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 16,
    },
    checkbox: {
        width: 18,
        height: 18,
        borderRadius: 4,
        borderWidth: 1,
        marginRight: 8,
    },
    signInButton: {
        marginTop: 8,
    },
    footer: {
        alignItems: 'center',
        marginTop: 32,
    },
    contactSales: {
        marginTop: 8,
        textDecorationLine: 'underline',
    },
    pciContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 40,
        opacity: 0.5,
    },
    pciText: {
        marginLeft: 6,
        letterSpacing: 1,
    },
});
