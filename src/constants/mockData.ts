export const recentActivity = [
    {
        id: '1',
        title: 'Global Tech Solution',
        time: 'Today, 14:20',
        amount: '+ $2,450.00',
        status: 'Success',
        type: 'income',
        image: 'globe',
    },
    {
        id: '2',
        title: 'Cloud Services Inc',
        time: 'Today, 11:05',
        amount: '- $120.50',
        status: 'Success',
        type: 'expense',
        image: 'cloud',
    },
    {
        id: '3',
        title: 'Jessica Smith',
        time: 'Yesterday, 18:45',
        amount: '+ $890.00',
        status: 'Pending',
        type: 'income',
        image: 'user',
    },
    {
        id: '4',
        title: 'Digital Ocean VPN',
        time: 'Yesterday, 09:12',
        amount: '- $15.00',
        status: 'Failed',
        type: 'expense',
        image: 'monitor',
    },
];

export const payments = [
    {
        id: 'TXN-9821',
        customer: 'Acme Corp Services',
        amount: 'USD 1,240.00',
        time: '14:20 PM',
        status: 'Success',
        method: 'Visa •• 4242',
        canRefund: true,
    },
    {
        id: 'TXN-9819',
        customer: 'Janice Henderson',
        amount: 'USD 45.00',
        time: '13:05 PM',
        status: 'Failed',
        method: 'PayPal Balance',
        canRetry: true,
    },
    {
        id: 'TXN-9815',
        customer: 'Global Tech Logistics',
        amount: 'EUR 8,900.50',
        time: '11:45 AM',
        status: 'Success',
        method: 'ACH Transfer',
        canRefund: true,
    },
    {
        id: 'TXN-9812',
        customer: 'Sarah Miller',
        amount: 'USD 250.00',
        time: '10:30 AM',
        status: 'Pending',
        method: 'Amex •• 1005',
        canRefund: true,
    },
];

export const revenueData = {
    total: '$128,430.00',
    change: '+12.5%',
    successful: '1,240',
    conversion: '98.2%',
};

export const chartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
        {
            data: [3800, 4200, 3100, 4800, 4500, 6200, 5800, 7400],
            color: (opacity = 1) => `rgba(37, 99, 235, ${opacity})`,
            strokeWidth: 2
        }
    ],
};
