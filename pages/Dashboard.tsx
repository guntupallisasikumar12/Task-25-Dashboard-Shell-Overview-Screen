import React, { useState, useEffect } from 'react'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { getMockDashboardData, DataSource, Activity } from '../data/mockDashboardStore'
import { useDashboardStore } from '../store/useDashboardStore'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

export const Dashboard: React.FC = () => {
    const [data, setData] = useState(getMockDashboardData())
    const { refreshCount, searchTerm } = useDashboardStore()

    useEffect(() => {
        setData(getMockDashboardData())
    }, [refreshCount])

    // Date Filter States for Charts
    const [revFromDate, setRevFromDate] = useState('')
    const [revToDate, setRevToDate] = useState('')
    const [userFromDate, setUserFromDate] = useState('')
    const [userToDate, setUserToDate] = useState('')

    const filterChartData = (dataList: any[], from: string, to: string) => {
        if (!dataList || dataList.length === 0) return []
        if (!from && !to) return dataList

        const filtered = dataList.filter(item => {
            const rawDate = item.date || item.month
            if (!rawDate) return true

            if (from && !to) return rawDate >= from
            if (!from && to) return rawDate <= to
            return rawDate >= from && rawDate <= to
        })

        return filtered.length > 0 ? filtered : dataList
    }

    // Pagination State for Recent Activity
    const [currentPage, setCurrentPage] = useState(1)
    const rowsPerPage = 10

    // Sorting State
    const [sortField, setSortField] = useState<keyof Activity>('dateTime')
    const [sortAsc, setSortAsc] = useState(false)

    const handleSort = (field: keyof Activity) => {
        if (sortField === field) setSortAsc(!sortAsc)
        else {
            setSortField(field)
            setSortAsc(true)
        }
    }

    // ---- SEARCH FILTER LOGIC FOR RECENT ACTIVITY ----
    const searchedActivity = data.recentActivity.filter(act => {
        const term = searchTerm ? searchTerm.toLowerCase().trim() : ''
        if (!term) return true

        return (
            act.user.toLowerCase().includes(term) ||
            act.module.toLowerCase().includes(term) ||
            act.action.toLowerCase().includes(term) ||
            act.id.toLowerCase().includes(term)
        )
    })

    const sortedActivity = [...searchedActivity].sort((a, b) => {
        if (a[sortField] < b[sortField]) return sortAsc ? -1 : 1
        if (a[sortField] > b[sortField]) return sortAsc ? 1 : -1
        return 0
    })

    const paginatedActivity = sortedActivity.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)

    const filteredRevenueData = filterChartData(data.revenueTrend, revFromDate, revToDate)
    const filteredUsersData = filterChartData(data.activeUsersTrend, userFromDate, userToDate)

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Top Control Bar */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
                        <p className="text-xs text-slate-500 mt-0.5">System synchronized (Refreshed: {refreshCount} times)</p>
                    </div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {Object.entries(data.kpis).map(([key, value]) => (
                        <div key={key} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{key}</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1">{value || "0"}</p>
                        </div>
                    ))}
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                            <h2 className="font-bold text-slate-800">Revenue Trend</h2>
                            <div className="flex items-center gap-1">
                                <span className="text-xs text-slate-500">From:</span>
                                <input
                                    type="date"
                                    value={revFromDate}
                                    onChange={(e) => setRevFromDate(e.target.value)}
                                    className="text-xs border rounded px-2 py-1"
                                />
                                <span className="text-xs text-slate-500">To:</span>
                                <input
                                    type="date"
                                    value={revToDate}
                                    onChange={(e) => setRevToDate(e.target.value)}
                                    className="text-xs border rounded px-2 py-1"
                                />
                            </div>
                        </div>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={filteredRevenueData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="month" />
                                    <YAxis />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                            <h2 className="font-bold text-slate-800">Active Users Trend</h2>
                            <div className="flex items-center gap-1">
                                <span className="text-xs text-slate-500">From:</span>
                                <input
                                    type="date"
                                    value={userFromDate}
                                    onChange={(e) => setUserFromDate(e.target.value)}
                                    className="text-xs border rounded px-2 py-1"
                                />
                                <span className="text-xs text-slate-500">To:</span>
                                <input
                                    type="date"
                                    value={userToDate}
                                    onChange={(e) => setUserToDate(e.target.value)}
                                    className="text-xs border rounded px-2 py-1"
                                />
                            </div>
                        </div>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={filteredUsersData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="month" />
                                    <YAxis />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="users" stroke="#10b981" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Data Sources & Reports Status Widgets (Restored) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <h2 className="font-bold text-slate-800 mb-4">Active Data Sources</h2>
                        <div className="space-y-3">
                            {data.dataSources.map((ds: DataSource) => (
                                <div key={ds.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg text-sm">
                                    <div className="flex items-center space-x-3">
                                        <span className={`w-3 h-3 rounded-full ${ds.status === 'Active' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                        <span className="font-medium text-slate-700">{ds.name}</span>
                                    </div>
                                    <span className="text-xs text-slate-500">Sync: {ds.lastSync}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
                        <div>
                            <h2 className="font-bold text-slate-800 mb-4">Reports Status</h2>
                            <div className="space-y-4">
                                <div className="flex justify-between p-3 bg-blue-50 rounded-lg text-blue-900">
                                    <span>Scheduled Reports</span>
                                    <span className="font-bold">{data.reportsSummary.scheduled}</span>
                                </div>
                                <div className="flex justify-between p-3 bg-amber-50 rounded-lg text-amber-900">
                                    <span>Pending Reports</span>
                                    <span className="font-bold">{data.reportsSummary.pending}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity Table with Search Filtering */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-slate-200 flex justify-between items-center">
                        <h2 className="font-bold text-slate-800">Recent Activity Logs</h2>
                        {searchTerm && (
                            <span className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full font-medium">
                                Searching for: "{searchTerm}"
                            </span>
                        )}
                    </div>
                    <table className="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                                <th className="p-4 cursor-pointer hover:bg-slate-100" onClick={() => handleSort('id')}>Activity ID ↕</th>
                                <th className="p-4 cursor-pointer hover:bg-slate-100" onClick={() => handleSort('user')}>User ↕</th>
                                <th className="p-4 cursor-pointer hover:bg-slate-100" onClick={() => handleSort('module')}>Module ↕</th>
                                <th className="p-4 cursor-pointer hover:bg-slate-100" onClick={() => handleSort('action')}>Action ↕</th>
                                <th className="p-4 cursor-pointer hover:bg-slate-100" onClick={() => handleSort('dateTime')}>Date & Time ↕</th>
                                <th className="p-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {paginatedActivity.length > 0 ? (
                                paginatedActivity.map((act) => (
                                    <tr key={act.id} className="hover:bg-slate-50">
                                        <td className="p-4 font-mono text-xs">{act.id}</td>
                                        <td className="p-4">{act.user}</td>
                                        <td className="p-4">{act.module}</td>
                                        <td className="p-4">{act.action}</td>
                                        <td className="p-4 text-xs text-slate-500">{act.dateTime}</td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 text-xs rounded-full font-medium ${act.status === 'Success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {act.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSection={6} colSpan={6} className="p-8 text-center text-slate-400 text-sm">
                                        No matching records found for "{searchTerm}".
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    {/* Pagination Controls */}
                    <div className="p-4 border-t border-slate-200 flex justify-between items-center text-sm">
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                            className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-slate-50"
                        >
                            Previous
                        </button>
                        <span>Page {currentPage} of {Math.max(1, Math.ceil(sortedActivity.length / rowsPerPage))}</span>
                        <button
                            disabled={currentPage * rowsPerPage >= sortedActivity.length}
                            onClick={() => setCurrentPage(p => p + 1)}
                            className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-slate-50"
                        >
                            Next
                        </button>
                    </div>
                </div>

            </div>
        </DashboardLayout>
    )
}

export default Dashboard;