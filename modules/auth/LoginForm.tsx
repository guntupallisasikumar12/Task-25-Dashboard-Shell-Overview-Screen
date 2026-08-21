import React, { useState } from 'react'
import { useAuthStore, Role } from '../../store/useAuthStore'

export const LoginForm: React.FC = () => {
    const [email, setEmail] = useState('admin@edabip.com')
    const [role, setRole] = useState<Role>('Admin')
    const { login } = useAuthStore()

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        login(email, role)
    }

    return (
        <div className="flex h-screen items-center justify-center bg-slate-900">
            <div className="w-full max-w-md p-8 bg-slate-800 rounded-xl shadow-lg border border-slate-700 text-white">
                <h2 className="text-2xl font-bold mb-6 text-center text-blue-400">EDABIP Enterprise Login</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Select Role (RBAC)</label>
                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value as Role)}
                            className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
                        >
                            <option value="Admin">Admin</option>
                            <option value="Executive">Executive</option>
                            <option value="Analyst">Analyst</option>
                            <option value="DataEngineer">Data Engineer</option>
                            <option value="Client">Client</option>
                        </select>
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 font-semibold rounded-lg transition-colors text-white mt-2"
                    >
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    )
}