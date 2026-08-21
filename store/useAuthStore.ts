import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Role = 'Admin' | 'Executive' | 'Analyst' | 'DataEngineer' | 'Client'

interface User {
    name: string
    email: string
    role: Role
}

interface AuthState {
    isAuthenticated: boolean
    user: User | null
    login: (email: string, role: Role) => void
    logout: () => void
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            // Default to false so fresh app loads/links always open the Login page first
            isAuthenticated: false,
            user: null,
            login: (email, role) => set({
                isAuthenticated: true,
                user: { name: email.split('@')[0], email, role }
            }),
            logout: () => {
                localStorage.removeItem('auth-storage')
                set({ isAuthenticated: false, user: null })
            },
        }),
        {
            name: 'auth-storage',
        }
    )
)

// Force clear local storage on initial app load if you want a strict login on every new link open
if (typeof window !== 'undefined') {
    // Uncomment the line below if you want to wipe previous persistent login on every browser refresh/new tab:
    // localStorage.removeItem('auth-storage');
}

export default useAuthStore