import { create } from 'zustand'

interface DashboardState {
    sidebarOpen: boolean
    toggleSidebar: () => void

    searchTerm: string
    setSearchTerm: (term: string) => void

    dateRange: { startDate: string; endDate: string }
    setDateRange: (startDate: string, endDate: string) => void

    refreshCount: number
    refreshDashboard: () => void
}

export const useDashboardStore = create<DashboardState>((set) => ({
    sidebarOpen: true,
    toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

    searchTerm: '',
    setSearchTerm: (term) => set({ searchTerm: term }),

    dateRange: { startDate: '', endDate: '' },
    setDateRange: (startDate, endDate) => set({ dateRange: { startDate, endDate } }),

    refreshCount: 0,
    refreshDashboard: () => set((state) => ({ refreshCount: state.refreshCount + 1 })),
}))