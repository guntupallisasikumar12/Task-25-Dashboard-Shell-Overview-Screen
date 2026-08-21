export interface DataSource {
    id: string
    name: string
    type: 'ERP' | 'CRM' | 'HRMS' | 'APIs' | 'Cloud'
    status: 'Active' | 'Failed'
    lastSync: string
}

export interface Activity {
    id: string
    user: string
    module: string
    action: string
    dateTime: string
    status: 'Success' | 'Failed' | 'Pending'
}

export const getMockDashboardData = () => ({
    kpis: {
        revenue: "$1,245,800",
        customers: "3,420",
        reports: "184",
        kpiScore: "94.2%"
    },
    revenueTrend: [
        { month: "2026-08-10", revenue: 40000 },
        { month: "2026-08-11", revenue: 30000 },
        { month: "2026-08-12", revenue: 55000 },
        { month: "2026-08-13", revenue: 48000 },
        { month: "2026-08-14", revenue: 62000 },
        { month: "2026-08-15", revenue: 75000 },
    ],
    activeUsersTrend: [
        { month: "2026-08-10", users: 1200 },
        { month: "2026-08-11", users: 1500 },
        { month: "2026-08-12", users: 1800 },
        { month: "2026-08-13", users: 2100 },
        { month: "2026-08-14", users: 2900 },
        { month: "2026-08-15", users: 3420 },
    ],
    dataSources: [
        { id: "1", name: "SAP ERP Production", type: "ERP", status: "Active", lastSync: "10 mins ago" },
        { id: "2", name: "Salesforce CRM", type: "CRM", status: "Active", lastSync: "2 mins ago" },
        { id: "3", name: "Workday HRMS", type: "HRMS", status: "Failed", lastSync: "2 hours ago" },
        { id: "4", name: "AWS S3 Cloud Lake", type: "Cloud", status: "Active", lastSync: "Just now" },
    ] as DataSource[],
    reportsSummary: {
        scheduled: 12,
        pending: 4
    },
    recentActivity: Array.from({ length: 25 }, (_, index) => {
        // All 5 RBAC roles included as users
        const usersList = [
            "John Admin",
            "Robert Executive",
            "Priya Analyst",
            "Alex Data Engineer",
            "Sarah Client"
        ];
        const modulesList = ["Power BI", "Tableau", "Looker", "Excel Reports", "SQL Analytics"];

        return {
            id: `ACT-${1000 + index}`,
            user: usersList[index % usersList.length],
            module: modulesList[index % modulesList.length],
            action: index % 2 === 0 ? "Exported Report" : "Updated Schema",
            dateTime: `2026-08-${String(15 - (index % 5)).padStart(2, '0')} 14:32`,
            status: (index % 4 === 0 ? "Failed" : "Success") as "Success" | "Failed" | "Pending"
        }
    }) as Activity[]
})