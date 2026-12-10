import { useEffect, useState } from "react";
import API from "../components/FormSchema/api";

function Dashboard() {
    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [clients, setClients] = useState([]);
    const [team, setTeam] = useState([]);
    const [loading, setLoading] = useState(true);

    // FETCH DATA - EXISTING APIs UNCHANGED
    const fetchDashboardData = async () => {
        try {
            const [
                projectResponse,
                taskResponse,
                clientResponse,
                teamResponse
            ] = await Promise.all([
                API.get("/api/projects/getprojects"),
                API.get("/api/tasks/gettasks"),
                API.get("/api/clients/getclients"),
                API.get("/api/team/getteam")
            ]);

            setProjects(projectResponse.data.data || []);
            setTasks(taskResponse.data.data || []);
            setClients(clientResponse.data.data || []);
            setTeam(teamResponse.data.data || []);

        } catch (error) {
            console.log(
                "Dashboard error:",
                error.response?.data || error.message
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    // STATISTICS
    const totalProjects = projects.length;

    const completedProjects = projects.filter(
        p => p.status === "Completed"
    ).length;

    const inProgressProjects = projects.filter(
        p => p.status === "In Progress"
    ).length;

    const pendingProjects = projects.filter(
        p => p.status === "Pending"
    ).length;

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        t => t.status === "Completed"
    ).length;

    const pendingTasks = tasks.filter(
        t => t.status === "Pending"
    ).length;

    const inProgressTasks = tasks.filter(
        t => t.status === "In Progress"
    ).length;

    // DATE
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // OVERDUE ITEMS
    const overdueProjects = projects.filter(p =>
        p.dueDate &&
        new Date(p.dueDate) < today &&
        p.status !== "Completed"
    ).length;

    const overdueTasks = tasks.filter(t =>
        t.dueDate &&
        new Date(t.dueDate) < today &&
        t.status !== "Completed"
    ).length;

    // OVERALL PROGRESS
    const projectProgress = totalProjects
        ? Math.round(
            projects.reduce(
                (sum, p) => sum + (Number(p.progress) || 0),
                0
            ) / totalProjects
        )
        : 0;

    const taskProgress = totalTasks
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0;

    // RECENT PROJECTS
    const recentProjects = [...projects]
        .sort(
            (a, b) =>
                new Date(b.createdAt || 0) -
                new Date(a.createdAt || 0)
        )
        .slice(0, 5);

    // UPCOMING DEADLINES
    const upcomingDeadlines = [
        ...projects.map(p => ({
            id: p._id,
            title: p.projectName,
            date: p.dueDate,
            type: "Project",
            status: p.status
        })),

        ...tasks.map(t => ({
            id: t._id,
            title: t.title,
            date: t.dueDate,
            type: "Task",
            status: t.status
        }))
    ]
        .filter(item => {
            if (!item.date || item.status === "Completed") {
                return false;
            }

            const date = new Date(item.date);
            date.setHours(0, 0, 0, 0);

            return date >= today;
        })
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 5);

    const formatDate = date => {
        if (!date) return "Not set";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="mt-4 font-semibold text-slate-600 dark:text-slate-300">
                        Loading Dashboard...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-5 md:p-8 transition-colors">

            {/* HEADER */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-9">

                <div>
                    <p className="text-sm font-bold text-indigo-600 mb-2">
                        WORKSPACE OVERVIEW
                    </p>

                    <h1 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white">
                        Dashboard
                    </h1>

                    <p className="text-slate-500 dark:text-slate-400 mt-2">
                        Welcome back! Here's what's happening with your projects.
                    </p>
                </div>

                <button
                    onClick={() => {
                        setLoading(true);
                        fetchDashboardData();
                    }}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-200 dark:shadow-none transition"
                >
                    ↻ Refresh Dashboard
                </button>

            </div>


            {/* STATISTICS CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

                <StatCard
                    title="Total Projects"
                    value={totalProjects}
                    subtitle="Projects in workspace"
                    icon="📁"
                    color="indigo"
                />

                <StatCard
                    title="Completed Projects"
                    value={completedProjects}
                    subtitle={`${totalProjects ? Math.round(completedProjects / totalProjects * 100) : 0}% completion rate`}
                    icon="✓"
                    color="emerald"
                />

                <StatCard
                    title="Total Tasks"
                    value={totalTasks}
                    subtitle={`${completedTasks} tasks completed`}
                    icon="☑"
                    color="blue"
                />

                <StatCard
                    title="Overdue Items"
                    value={overdueProjects + overdueTasks}
                    subtitle={`${overdueProjects} projects · ${overdueTasks} tasks`}
                    icon="⏰"
                    color="rose"
                />

            </div>


            {/* ANALYTICS */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

                {/* PROJECT ANALYTICS */}
                <div className="xl:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">

                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                                Project Analytics
                            </h2>
                            <p className="text-sm text-slate-400 mt-1">
                                Monitor your project performance.
                            </p>
                        </div>

                        <span className="bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 px-4 py-2 rounded-xl text-sm font-bold">
                            {totalProjects} Projects
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

                        {/* CIRCLE PROGRESS */}
                        <div className="flex flex-col items-center">

                            <div
                                className="w-48 h-48 rounded-full flex items-center justify-center"
                                style={{
                                    background: `conic-gradient(#4f46e5 ${projectProgress * 3.6}deg, #e2e8f0 0deg)`
                                }}
                            >
                                <div className="w-36 h-36 rounded-full bg-white dark:bg-slate-900 flex flex-col items-center justify-center">
                                    <h2 className="text-4xl font-bold text-slate-800 dark:text-white">
                                        {projectProgress}%
                                    </h2>
                                    <p className="text-xs text-slate-400 mt-1">
                                        Average Progress
                                    </p>
                                </div>
                            </div>

                            <p className="text-sm text-slate-400 mt-5">
                                Overall project progress
                            </p>

                        </div>

                        {/* STATUS PROGRESS */}
                        <div>
                            <StatusRow
                                title="Completed"
                                count={completedProjects}
                                total={totalProjects}
                                color="bg-emerald-500"
                            />

                            <StatusRow
                                title="In Progress"
                                count={inProgressProjects}
                                total={totalProjects}
                                color="bg-blue-500"
                            />

                            <StatusRow
                                title="Pending"
                                count={pendingProjects}
                                total={totalProjects}
                                color="bg-amber-500"
                            />
                        </div>

                    </div>
                </div>


                {/* TASK ANALYTICS */}
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">

                    <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                        Task Overview
                    </h2>

                    <p className="text-sm text-slate-400 mt-1 mb-7">
                        Task completion summary.
                    </p>

                    <div className="text-center mb-6">
                        <h2 className="text-5xl font-bold text-slate-800 dark:text-white">
                            {taskProgress}%
                        </h2>
                        <p className="text-sm text-slate-400 mt-2">
                            Completion Rate
                        </p>
                    </div>

                    <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-7">
                        <div
                            className="h-full bg-emerald-500 rounded-full transition-all"
                            style={{ width: `${taskProgress}%` }}
                        />
                    </div>

                    <MiniStat label="Completed" value={completedTasks} color="bg-emerald-500" />
                    <MiniStat label="In Progress" value={inProgressTasks} color="bg-blue-500" />
                    <MiniStat label="Pending" value={pendingTasks} color="bg-amber-500" />

                </div>

            </div>


            {/* CLIENT AND TEAM */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">

                <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-7 text-white shadow-lg">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-indigo-100 font-medium">
                                Total Clients
                            </p>
                            <h2 className="text-4xl font-bold mt-3">
                                {clients.length}
                            </h2>
                            <p className="text-indigo-100 text-sm mt-2">
                                Registered workspace clients
                            </p>
                        </div>
                        <div className="text-4xl bg-white/20 p-4 rounded-2xl">
                            👥
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl p-7 text-white shadow-lg">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-blue-100 font-medium">
                                Team Members
                            </p>
                            <h2 className="text-4xl font-bold mt-3">
                                {team.length}
                            </h2>
                            <p className="text-blue-100 text-sm mt-2">
                                Members in your workspace
                            </p>
                        </div>
                        <div className="text-4xl bg-white/20 p-4 rounded-2xl">
                            🧑‍💻
                        </div>
                    </div>
                </div>

            </div>


            {/* RECENT PROJECTS AND DEADLINES */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                {/* RECENT PROJECTS */}
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">

                    <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                        Recent Projects
                    </h2>

                    <p className="text-sm text-slate-400 mt-1 mb-7">
                        Your latest project activity.
                    </p>

                    {recentProjects.length === 0 ? (
                        <EmptyState message="No projects available." />
                    ) : (
                        <div className="space-y-6">

                            {recentProjects.map(project => {
                                const progress = Math.min(
                                    100,
                                    Math.max(0, Number(project.progress) || 0)
                                );

                                return (
                                    <div key={project._id} className="border-b border-slate-100 dark:border-slate-800 pb-5 last:border-0">

                                        <div className="flex justify-between gap-3 mb-3">
                                            <div>
                                                <h3 className="font-bold text-slate-800 dark:text-white">
                                                    {project.projectName}
                                                </h3>
                                                <p className="text-xs text-slate-400 mt-1">
                                                    Due: {formatDate(project.dueDate)}
                                                </p>
                                            </div>

                                            <StatusBadge status={project.status} />
                                        </div>

                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-slate-400">Progress</span>
                                            <span className="font-bold text-indigo-600">
                                                {progress}%
                                            </span>
                                        </div>

                                        <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-indigo-600 rounded-full"
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>

                                    </div>
                                );
                            })}

                        </div>
                    )}

                </div>


                {/* UPCOMING DEADLINES */}
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm">

                    <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                        Upcoming Deadlines
                    </h2>

                    <p className="text-sm text-slate-400 mt-1 mb-7">
                        Tasks and projects that need attention.
                    </p>

                    {upcomingDeadlines.length === 0 ? (
                        <EmptyState message="No upcoming deadlines." />
                    ) : (
                        <div className="space-y-4">

                            {upcomingDeadlines.map((item, index) => (
                                <div
                                    key={`${item.type}-${item.id || index}`}
                                    className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700"
                                >
                                    <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-xl ${
                                        item.type === "Project"
                                            ? "bg-indigo-100 dark:bg-indigo-950"
                                            : "bg-emerald-100 dark:bg-emerald-950"
                                    }`}>
                                        {item.type === "Project" ? "📁" : "☑"}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-slate-800 dark:text-white truncate">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs text-slate-400 mt-1">
                                            {item.type} Deadline
                                        </p>
                                    </div>

                                    <div className="text-right shrink-0">
                                        <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                                            {formatDate(item.date)}
                                        </p>
                                        <p className="text-xs text-slate-400 mt-1">
                                            {item.status}
                                        </p>
                                    </div>
                                </div>
                            ))}

                        </div>
                    )}

                </div>

            </div>

        </div>
    );
}


// STATISTICS CARD
function StatCard({ title, value, subtitle, icon, color }) {

    const colors = {
        indigo: "bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400",
        emerald: "bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400",
        blue: "bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400",
        rose: "bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-400"
    };

    return (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

            <div className="flex justify-between items-start">
                <div>
                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                        {title}
                    </p>

                    <h2 className="text-3xl font-bold text-slate-800 dark:text-white mt-4">
                        {value}
                    </h2>
                </div>

                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold ${colors[color]}`}>
                    {icon}
                </div>
            </div>

            <p className="text-xs text-slate-400 mt-4">
                {subtitle}
            </p>
        </div>
    );
}


// STATUS PROGRESS
function StatusRow({ title, count, total, color }) {

    const percentage = total
        ? Math.round((count / total) * 100)
        : 0;

    return (
        <div className="mb-6">
            <div className="flex justify-between mb-2">
                <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                    {title}
                </span>

                <span className="text-sm font-bold text-slate-800 dark:text-white">
                    {count} ({percentage}%)
                </span>
            </div>

            <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                    className={`h-full rounded-full ${color}`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}


// TASK STAT
function MiniStat({ label, value, color }) {
    return (
        <div className="flex justify-between items-center mb-5">
            <div className="flex items-center gap-3">
                <span className={`w-2.5 h-2.5 rounded-full ${color}`}></span>
                <span className="text-sm text-slate-600 dark:text-slate-300">
                    {label}
                </span>
            </div>

            <span className="font-bold text-slate-800 dark:text-white">
                {value}
            </span>
        </div>
    );
}


// STATUS BADGE
function StatusBadge({ status }) {

    const styles = {
        "Completed": "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",
        "In Progress": "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
        "Pending": "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400"
    };

    return (
        <span className={`text-xs font-bold px-3 py-1.5 rounded-full h-fit ${
            styles[status] || "bg-slate-100 text-slate-600"
        }`}>
            {status}
        </span>
    );
}


// EMPTY STATE
function EmptyState({ message }) {
    return (
        <div className="py-12 text-center">
            <div className="text-4xl mb-4">📭</div>
            <p className="text-sm text-slate-400">{message}</p>
        </div>
    );
}

export default Dashboard;