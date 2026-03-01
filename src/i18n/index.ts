import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

const resources = {
    en: {
        translation: {
            common: {
                search: "Search",
                all: "All",
                success: "Success",
                pending: "Pending",
                failed: "Failed",
                viewAll: "View All",
                loadMore: "Load More",
                continue: "Continue",
                save: "Save",
                cancel: "Cancel",
                delete: "Delete",
                edit: "Edit",
                back: "Back",
                done: "Done",
            },
            tabs: {
                home: "Home",
                payments: "Payments",
                invoices: "Invoices",
                customers: "Customers",
                more: "More",
            },
            auth: {
                welcomeBack: "WELCOME BACK",
                subtitle: "Manage your enterprise payments with precision.",
                email: "INSTITUTIONAL EMAIL",
                password: "PASSWORD",
                forgotPassword: "Forgot?",
                rememberMe: "REMEMBER THIS DEVICE",
                signIn: "Sign Into Account",
                noAccount: "DON'T HAVE AN ENTERPRISE ACCOUNT?",
                contactSales: "Contact Sales / Register",
                google: "Google",
                github: "GitHub",
                orContinueWith: "OR CONTINUE WITH",
            },
            dashboard: {
                totalRevenue: "TOTAL REVENUE",
                successful: "SUCCESSFUL",
                revenueTrends: "Revenue Trends",
                recentActivity: "Recent Activity",
                vsLastMonth: "vs last month",
                conversion: "conversion",
            },
            payments: {
                title: "Payments",
                searchPlaceholder: "Search customer, ID, or amount...",
                issueRefund: "ISSUE REFUND",
                retryPayment: "RETRY PAYMENT",
                details: "Payment Details",
            },
            invoices: {
                title: "Invoices",
                create: "Create Invoice",
                history: "Invoice History",
                preview: "Invoice Preview",
            },
            customers: {
                title: "Customers",
                profile: "Customer Profile",
            }
        }
    },
    ar: {
        translation: {
            common: {
                search: "بحث",
                all: "الكل",
                success: "ناجح",
                pending: "قيد الانتظار",
                failed: "فاشل",
                viewAll: "عرض الكل",
                loadMore: "تحميل المزيد",
                continue: "استمرار",
                save: "حفظ",
                cancel: "إلغاء",
                delete: "حذف",
                edit: "تعديل",
                back: "رجوع",
                done: "تم",
            },
            tabs: {
                home: "الرئيسية",
                payments: "المدفوعات",
                invoices: "الفواتير",
                customers: "العملاء",
                more: "المزيد",
            },
            auth: {
                welcomeBack: "مرحباً بعودتك",
                subtitle: "إدارة مدفوعات شركتك بدقة.",
                email: "البريد الإلكتروني للمؤسسة",
                password: "كلمة المرور",
                forgotPassword: "نسيت؟",
                rememberMe: "تذكر هذا الجهاز",
                signIn: "تسجيل الدخول",
                noAccount: "ليس لديك حساب مؤسسة؟",
                contactSales: "اتصل بالمبيعات / التسجيل",
                google: "جوجل",
                github: "جيت هاب",
                orContinueWith: "أو الاستمرار باستخدام",
            },
            dashboard: {
                totalRevenue: "إجمالي الإيرادات",
                successful: "ناجح",
                revenueTrends: "اتجاهات الإيرادات",
                recentActivity: "النشاط الأخير",
                vsLastMonth: "مقارنة بالشهر الماضي",
                conversion: "معدل التحويل",
            },
            payments: {
                title: "المدفوعات",
                searchPlaceholder: "ابحث عن عميل، معرف، أو مبلغ...",
                issueRefund: "إصدار استرداد",
                retryPayment: "إعادة المحاولة",
                details: "تفاصيل الدفع",
            },
            invoices: {
                title: "الفواتير",
                create: "إنشاء فاتورة",
                history: "سجل الفواتير",
                preview: "معاينة الفاتورة",
            },
            customers: {
                title: "العملاء",
                profile: "ملف العميل",
            }
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: Localization.getLocales()[0].languageCode ?? 'en',
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
