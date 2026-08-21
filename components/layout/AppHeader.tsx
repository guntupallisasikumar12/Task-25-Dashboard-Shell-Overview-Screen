import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const SearchSchema = z.object({
    query: z.string().min(3, "Type at least 3 characters").max(100),
});

export default function AppHeader() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(SearchSchema),
    });

    const onSubmit = (data: any) => {
        console.log("Search:", data);
    };

    return (
        <header className="app-header">
            {/* Logo */}
            <div className="logo" onClick={() => (window.location.href = "/dashboard")}>
                <strong>EDABIP</strong>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSubmit(onSubmit)} className="search-form">
                <input {...register("query")} placeholder="Search..." />
                {errors.query && <span className="error">{errors.query.message}</span>}
                <button type="submit">Go</button>
            </form>

            {/* Notification Bell */}
            <div className="notifications">
                🔔 <span className="badge">3</span>
            </div>

            {/* Profile Dropdown */}
            <div className="profile">
                <img
                    src="https://via.placeholder.com/32"
                    alt="Profile"
                    className="avatar"
                />
                <div className="dropdown">
                    <ul>
                        <li>My Profile</li>
                        <li>Account Settings</li>
                        <li>Change Password</li>
                        <li>Help</li>
                        <li onClick={() => console.log("Logout clicked")}>Logout</li>
                    </ul>
                </div>
            </div>
        </header>
    );
}
