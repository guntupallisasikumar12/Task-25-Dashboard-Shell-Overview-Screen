import React from 'react'
import { useAuthStore, Role } from '../../store/useAuthStore'
import { useDashboardStore } from '../../store/useDashboardStore'

interface MenuItem {
    name: string
    path: string
    allowedRoles: Role[]
}

const RBAC_MATRIX: MenuItem[] = [
    { name: 'Dashboard', path: '/dashboard', allowedRoles: ['Admin', 'Executive', 'Analyst', 'DataEngineer', 'Client'] },
    { name: 'Data ETL', path: '/etl', allowedRoles: ['Admin', 'DataEngineer', 'Analyst'] },
    { name: 'Power BI', path: '/power-bi', allowedRoles: ['Admin', 'Executive', 'Analyst', 'Client'] },
    { name: 'Tableau', path: '/tableau', allowedRoles: ['Admin', 'Executive', 'Analyst', 'Client'] },
    { name: 'Analytics', path: '/analytics', allowedRoles: ['Admin', 'Executive', 'Analyst', 'DataEngineer'] },
    { name: 'Reports', path: '/reports', allowedRoles: ['Admin', 'Executive', 'Analyst', 'DataEngineer'] },
    { name: 'Billing', path: '/billing', allowedRoles: ['Admin', 'Client'] },
    { name: 'Users', path: '/users', allowedRoles: ['Admin'] },
    { name: 'Settings', path: '/settings', allowedRoles: ['Admin'] },
]

export const Sidebar: React.FC = () => {
    const { user } = useAuthStore()
    const { sidebarOpen } = useDashboardStore()
    const currentRole = user?.role || 'Admin' // தற்காலிகமாக பார்க்க Admin கொடுத்துள்ளோம்

    const filteredMenu = RBAC_MATRIX.filter(item => item.allowedRoles.includes(currentRole))

    if (!sidebarOpen) return null

    return (
        <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen shrink-0 border-r border-slate-800">
            <div className="p-5 font-bold text-xl text-white border-b border-slate-800 flex items-center justify-between">
                <span>EDABIP Enterprise</span>
            </div>
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {filteredMenu.map((item) => (
                    <a
                        key={item.name}
                        href={item.path}
                        className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${item.name === 'Dashboard'
                                ? 'bg-blue-600 text-white'
                                : 'hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        {item.name}
                    </a>
                ))}
            </nav>
            <div className="p-4 border-t border-slate-800 text-xs text-slate-500">
                Role: <span className="text-slate-300 font-semibold">{currentRole}</span>
            </div>
        </aside>
    )
}