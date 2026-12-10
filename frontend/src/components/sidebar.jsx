import { NavLink } from "react-router-dom";

const Sidebar = () => {

    const menuItems = [
        { name: "Dashboard", path: "/dashboard" },
        { name: "Projects", path: "/projects" },
        { name: "Tasks", path: "/tasks" },
        { name: "Clients", path: "/clients" },
        { name: "Team", path: "/team" },
        { name: "Calendar", path: "/calendar" },
        { name: "Settings", path: "/settings" }
    ];

    return (
        <div className="w-64 min-h-screen p-5 shrink-0
                        bg-white text-gray-900 border-r border-gray-200
                        dark:bg-gray-900 dark:text-white dark:border-gray-700">

            <h1 className="text-2xl font-bold mb-8">
                Project Manager
            </h1>

            <div className="flex flex-col gap-3">

                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `p-3 rounded-lg transition-colors ${
                                isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                            }`
                        }
                    >
                        {item.name}
                    </NavLink>
                ))}

            </div>

        </div>
    );
};

export default Sidebar;