import { useEffect, useState } from "react";
import API from "../components/FormSchema/api";

function Projects() {

    const [projects, setProjects] = useState([]);
    const [clients, setClients] = useState([]);
    const [team, setTeam] = useState([]);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [priorityFilter, setPriorityFilter] = useState("All");

    const [editId, setEditId] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const [formdata, setFormdata] = useState({
        projectName: "",
        description: "",
        client: "",
        teamMembers: [],
        startDate: "",
        dueDate: "",
        priority: "Medium",
        status: "Pending",
        progress: 0
    });

    // FETCH PROJECTS
    const getProjects = async () => {
        try {
            setLoading(true);

            const response = await API.get("/api/projects/getprojects");

            if (response.data.success) {
                setProjects(response.data.data);
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
        } finally {
            setLoading(false);
        }
    };

    // FETCH CLIENTS
    const getClients = async () => {
        try {
            const response = await API.get("/api/clients/getclients");

            if (response.data.success) {
                setClients(response.data.data);
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    // FETCH TEAM
    const getTeam = async () => {
        try {
            const response = await API.get("/api/team/getteam");

            if (response.data.success) {
                setTeam(response.data.data);
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        getProjects();
        getClients();
        getTeam();
    }, []);

    // INPUT CHANGE
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormdata({
            ...formdata,
            [name]: value
        });
    };

    // TEAM SELECTION
    const handleTeamChange = (e) => {
        const selectedMembers = Array.from(
            e.target.selectedOptions,
            option => option.value
        );

        setFormdata({
            ...formdata,
            teamMembers: selectedMembers
        });
    };

    // RESET FORM
    const resetForm = () => {
        setFormdata({
            projectName: "",
            description: "",
            client: "",
            teamMembers: [],
            startDate: "",
            dueDate: "",
            priority: "Medium",
            status: "Pending",
            progress: 0
        });

        setEditId(null);
        setShowForm(false);
        setMessage("");
    };

    // CREATE / UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setMessage("");

            const data = {
                ...formdata,
                progress: Number(formdata.progress)
            };

            if (editId) {
                const response = await API.patch(
                    "/api/projects/updateproject",
                    {
                        id: editId,
                        ...data
                    }
                );

                if (response.data.success) {
                    alert("Project Updated Successfully");
                }

            } else {
                const response = await API.post(
                    "/api/projects/createproject",
                    data
                );

                if (response.data.success) {
                    alert("Project Created Successfully");
                }
            }

            resetForm();
            getProjects();

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Something went wrong"
            );
        }
    };

    // EDIT PROJECT
    const editProject = (project) => {

        setEditId(project._id);

        setFormdata({
            projectName: project.projectName || "",
            description: project.description || "",
            client: project.client?._id || project.client || "",
            teamMembers: project.teamMembers?.map(member =>
                typeof member === "object" ? member._id : member
            ) || [],
            startDate: project.startDate
                ? new Date(project.startDate).toISOString().split("T")[0]
                : "",
            dueDate: project.dueDate
                ? new Date(project.dueDate).toISOString().split("T")[0]
                : "",
            priority: project.priority || "Medium",
            status: project.status || "Pending",
            progress: project.progress || 0
        });

        setShowForm(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // DELETE PROJECT
    const deleteProject = async (id) => {

        if (!window.confirm("Are you sure you want to delete this project?")) {
            return;
        }

        try {
            const response = await API.delete(
                "/api/projects/deleteproject",
                { data: { id } }
            );

            if (response.data.success) {
                alert("Project Deleted Successfully");
                getProjects();
            }

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    // STATISTICS
    const totalProjects = projects.length;

    const completedProjects = projects.filter(
        project => project.status === "Completed"
    ).length;

    const pendingProjects = projects.filter(
        project => project.status === "Pending"
    ).length;

    const activeProjects = projects.filter(
        project => project.status === "In Progress"
    ).length;

    const overdueProjects = projects.filter(project =>
        project.status !== "Completed" &&
        project.dueDate &&
        new Date(project.dueDate) < new Date()
    ).length;

    // SEARCH AND FILTER
    const filteredProjects = projects.filter(project => {

        const matchesSearch =
            project.projectName?.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "All" || project.status === statusFilter;

        const matchesPriority =
            priorityFilter === "All" || project.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    // PROGRESS COLOR
    const getProgressColor = (progress) => {
        const value = Number(progress);

        if (value === 100) return "from-emerald-400 to-green-500";
        if (value >= 50) return "from-blue-500 to-indigo-500";

        return "from-orange-400 to-amber-500";
    };

    // OVERDUE CHECK
    const isOverdue = (project) => {
        return (
            project.status !== "Completed" &&
            project.dueDate &&
            new Date(project.dueDate) < new Date()
        );
    };

    return (

        <div className="min-h-screen bg-[#f5f7fc] p-4 sm:p-6 lg:p-8">

            <div className="mx-auto max-w-[1600px]">

                {/* HEADER */}
                <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#172554] via-[#1e40af] to-[#4f46e5] p-7 shadow-xl sm:p-10">

                    <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border-[40px] border-white/10"></div>
                    <div className="absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>

                    <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">

                        <div>
                            <p className="mb-3 text-xs font-bold uppercase tracking-[4px] text-blue-200">
                                Workspace Management
                            </p>

                            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                                Project Overview
                            </h1>

                            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
                                Plan, organize and track all your projects in one place.
                            </p>
                        </div>

                        <button
                            onClick={() => {
                                if (showForm && !editId) {
                                    resetForm();
                                } else {
                                    resetForm();
                                    setShowForm(true);
                                }
                            }}
                            className="rounded-xl bg-white px-6 py-3.5 font-bold text-blue-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl"
                        >
                            + Create Project
                        </button>

                    </div>

                </div>


                {/* STATISTICS */}
                <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">

                    <StatCard
                        title="Total Projects"
                        value={totalProjects}
                        color="blue"
                        icon="📁"
                        subtitle="All registered projects"
                    />

                    <StatCard
                        title="Completed"
                        value={completedProjects}
                        color="green"
                        icon="✓"
                        subtitle="Successfully finished"
                    />

                    <StatCard
                        title="In Progress"
                        value={activeProjects}
                        color="indigo"
                        icon="⚡"
                        subtitle="Currently active"
                    />

                    <StatCard
                        title="Pending"
                        value={pendingProjects}
                        color="orange"
                        icon="◷"
                        subtitle="Waiting to start"
                    />

                    <StatCard
                        title="Overdue"
                        value={overdueProjects}
                        color="red"
                        icon="!"
                        subtitle="Past due date"
                    />

                </div>


                {/* CREATE / EDIT FORM */}
                {showForm && (

                    <div className="mb-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">

                        <div className="flex items-center justify-between bg-gradient-to-r from-slate-900 to-blue-950 px-6 py-5 sm:px-8">

                            <div>
                                <p className="text-xs font-bold uppercase tracking-widest text-blue-300">
                                    Project Details
                                </p>

                                <h2 className="mt-1 text-xl font-bold text-white">
                                    {editId ? "Update Project" : "Create New Project"}
                                </h2>
                            </div>

                            <button
                                type="button"
                                onClick={resetForm}
                                className="rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
                            >
                                ✕ Close
                            </button>

                        </div>


                        <form
                            onSubmit={handleSubmit}
                            className="grid grid-cols-1 gap-6 p-6 sm:p-8 md:grid-cols-2"
                        >

                            {/* PROJECT NAME */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Project Name *
                                </label>

                                <input
                                    type="text"
                                    name="projectName"
                                    value={formdata.projectName}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter project name"
                                    className="form-input"
                                />
                            </div>


                            {/* CLIENT */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Client *
                                </label>

                                <select
                                    name="client"
                                    value={formdata.client}
                                    onChange={handleChange}
                                    required
                                    className="form-input"
                                >
                                    <option value="">Select Client</option>

                                    {clients.map(client => (
                                        <option key={client._id} value={client._id}>
                                            {client.name || client.clientName}
                                        </option>
                                    ))}
                                </select>

                                {clients.length === 0 && (
                                    <p className="mt-2 text-xs font-medium text-orange-600">
                                        No clients available. Add a client first.
                                    </p>
                                )}
                            </div>


                            {/* DESCRIPTION */}
                            <div className="md:col-span-2">

                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Project Description *
                                </label>

                                <textarea
                                    name="description"
                                    value={formdata.description}
                                    onChange={handleChange}
                                    required
                                    rows="4"
                                    placeholder="Describe the project objectives and details..."
                                    className="form-input resize-none"
                                />

                            </div>


                            {/* TEAM */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Assign Team Members
                                </label>

                                <select
                                    multiple
                                    value={formdata.teamMembers}
                                    onChange={handleTeamChange}
                                    className="form-input min-h-36"
                                >
                                    {team.map(member => (
                                        <option key={member._id} value={member._id}>
                                            {member.name} — {member.role}
                                        </option>
                                    ))}
                                </select>

                                <p className="mt-2 text-xs text-slate-400">
                                    Hold Ctrl to select multiple members.
                                </p>

                            </div>


                            {/* PRIORITY */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Project Priority
                                </label>

                                <select
                                    name="priority"
                                    value={formdata.priority}
                                    onChange={handleChange}
                                    className="form-input"
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>

                                <div className="mt-3 flex gap-2">
                                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${
                                        formdata.priority === "High"
                                            ? "bg-red-100 text-red-700"
                                            : formdata.priority === "Medium"
                                            ? "bg-amber-100 text-amber-700"
                                            : "bg-green-100 text-green-700"
                                    }`}>
                                        {formdata.priority} Priority
                                    </span>
                                </div>
                            </div>


                            {/* START DATE */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Start Date *
                                </label>

                                <input
                                    type="date"
                                    name="startDate"
                                    value={formdata.startDate}
                                    onChange={handleChange}
                                    required
                                    className="form-input"
                                />
                            </div>


                            {/* DUE DATE */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Due Date *
                                </label>

                                <input
                                    type="date"
                                    name="dueDate"
                                    value={formdata.dueDate}
                                    onChange={handleChange}
                                    required
                                    min={formdata.startDate || undefined}
                                    className="form-input"
                                />
                            </div>


                            {/* STATUS */}
                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Project Status
                                </label>

                                <select
                                    name="status"
                                    value={formdata.status}
                                    onChange={handleChange}
                                    className="form-input"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>


                            {/* PROGRESS */}
                            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">

                                <div className="mb-4 flex items-center justify-between">

                                    <label className="text-sm font-bold text-slate-700">
                                        Project Progress
                                    </label>

                                    <span className="rounded-lg bg-blue-100 px-3 py-1 text-sm font-extrabold text-blue-700">
                                        {formdata.progress}%
                                    </span>

                                </div>

                                <input
                                    type="range"
                                    name="progress"
                                    min="0"
                                    max="100"
                                    value={formdata.progress}
                                    onChange={handleChange}
                                    className="w-full cursor-pointer accent-blue-600"
                                />

                                <div className="mt-2 flex justify-between text-xs text-slate-400">
                                    <span>0%</span>
                                    <span>50%</span>
                                    <span>100%</span>
                                </div>

                            </div>


                            {/* ERROR */}
                            {message && (
                                <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm font-medium text-red-600 md:col-span-2">
                                    {message}
                                </div>
                            )}


                            {/* BUTTONS */}
                            <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-6 md:col-span-2">

                                <button
                                    type="submit"
                                    className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
                                >
                                    {editId ? "✓ Update Project" : "+ Create Project"}
                                </button>

                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="rounded-xl border border-slate-200 bg-white px-7 py-3.5 font-bold text-slate-600 transition hover:bg-slate-100"
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </div>

                )}


                {/* SEARCH AND FILTERS */}
                <div className="mb-6 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">

                    <div className="mb-4">
                        <h2 className="text-lg font-bold text-slate-800">
                            Project Directory
                        </h2>

                        <p className="mt-1 text-sm text-slate-400">
                            Search and filter your workspace projects.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                        <div className="relative md:col-span-1">

                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400">
                                ⌕
                            </span>

                            <input
                                type="text"
                                placeholder="Search projects..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="form-input pl-11"
                            />

                        </div>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="form-input"
                        >
                            <option value="All">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>

                        <select
                            value={priorityFilter}
                            onChange={(e) => setPriorityFilter(e.target.value)}
                            className="form-input"
                        >
                            <option value="All">All Priority</option>
                            <option value="Low">Low Priority</option>
                            <option value="Medium">Medium Priority</option>
                            <option value="High">High Priority</option>
                        </select>

                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                        <p className="text-sm text-slate-500">
                            Showing <span className="font-bold text-slate-800">{filteredProjects.length}</span> of {totalProjects} projects
                        </p>

                        <button
                            onClick={() => {
                                setSearch("");
                                setStatusFilter("All");
                                setPriorityFilter("All");
                            }}
                            className="text-sm font-bold text-blue-600 transition hover:text-blue-800"
                        >
                            Clear Filters ↗
                        </button>

                    </div>

                </div>


                {/* PROJECT TABLE */}
                <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

                    <div className="flex flex-col justify-between gap-2 border-b border-slate-100 p-6 sm:flex-row sm:items-center">

                        <div>
                            <h2 className="text-xl font-extrabold text-slate-800">
                                All Projects
                            </h2>

                            <p className="mt-1 text-sm text-slate-400">
                                Manage and monitor your project activities.
                            </p>
                        </div>

                        <span className="w-fit rounded-lg bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
                            {filteredProjects.length} Projects
                        </span>

                    </div>


                    {loading ? (

                        <div className="p-16 text-center">
                            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600"></div>
                            <p className="font-medium text-slate-500">
                                Loading projects...
                            </p>
                        </div>

                    ) : filteredProjects.length === 0 ? (

                        <div className="p-16 text-center">

                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
                                📁
                            </div>

                            <h3 className="text-lg font-bold text-slate-800">
                                No Projects Found
                            </h3>

                            <p className="mt-2 text-sm text-slate-400">
                                Try changing your search or create a new project.
                            </p>

                        </div>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full min-w-[1000px] text-left">

                                <thead className="bg-slate-50">

                                    <tr className="text-xs font-bold uppercase tracking-wider text-slate-500">

                                        <th className="px-6 py-5">Project Details</th>
                                        <th className="px-6 py-5">Client</th>
                                        <th className="px-6 py-5">Priority</th>
                                        <th className="px-6 py-5">Status</th>
                                        <th className="px-6 py-5">Progress</th>
                                        <th className="px-6 py-5">Due Date</th>
                                        <th className="px-6 py-5">Actions</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {filteredProjects.map(project => (

                                        <tr
                                            key={project._id}
                                            className="border-t border-slate-100 transition duration-200 hover:bg-blue-50/40"
                                        >

                                            {/* PROJECT */}
                                            <td className="px-6 py-5">

                                                <div className="flex items-center gap-3">

                                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 text-lg font-bold text-blue-700">
                                                        {project.projectName?.charAt(0).toUpperCase()}
                                                    </div>

                                                    <div className="max-w-xs">
                                                        <p className="font-bold text-slate-800">
                                                            {project.projectName}
                                                        </p>

                                                        <p className="mt-1 truncate text-xs text-slate-400">
                                                            {project.description}
                                                        </p>
                                                    </div>

                                                </div>

                                            </td>


                                            {/* CLIENT */}
                                            <td className="px-6 py-5">

                                                <p className="text-sm font-semibold text-slate-700">
                                                    {project.client?.name ||
                                                        project.client?.clientName ||
                                                        "Not assigned"}
                                                </p>

                                            </td>


                                            {/* PRIORITY */}
                                            <td className="px-6 py-5">

                                                <PriorityBadge priority={project.priority} />

                                            </td>


                                            {/* STATUS */}
                                            <td className="px-6 py-5">

                                                <StatusBadge status={project.status} />

                                                {isOverdue(project) && (
                                                    <p className="mt-2 text-xs font-bold text-red-500">
                                                        ⚠ Overdue
                                                    </p>
                                                )}

                                            </td>


                                            {/* PROGRESS */}
                                            <td className="min-w-44 px-6 py-5">

                                                <div className="mb-2 flex items-center justify-between">

                                                    <span className="text-xs font-bold text-slate-600">
                                                        Progress
                                                    </span>

                                                    <span className="text-xs font-extrabold text-slate-800">
                                                        {Number(project.progress) || 0}%
                                                    </span>

                                                </div>

                                                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">

                                                    <div
                                                        className={`h-full rounded-full bg-gradient-to-r transition-all duration-700 ${getProgressColor(project.progress || 0)}`}
                                                        style={{
                                                            width: `${Math.min(100, Math.max(0, Number(project.progress) || 0))}%`
                                                        }}
                                                    ></div>

                                                </div>

                                            </td>


                                            {/* DUE DATE */}
                                            <td className="whitespace-nowrap px-6 py-5 text-sm font-medium text-slate-500">

                                                {project.dueDate
                                                    ? new Date(project.dueDate).toLocaleDateString()
                                                    : "N/A"}

                                            </td>


                                            {/* ACTIONS */}
                                            <td className="px-6 py-5">

                                                <div className="flex items-center gap-2">

                                                    <button
                                                        onClick={() => editProject(project)}
                                                        className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => deleteProject(project._id)}
                                                        className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>

            </div>


            {/* INPUT STYLING */}
            <style>{`
                .form-input {
                    width: 100%;
                    border: 1px solid #e2e8f0;
                    border-radius: 12px;
                    background-color: #f8fafc;
                    padding: 13px 15px;
                    color: #334155;
                    font-size: 14px;
                    outline: none;
                    transition: all 0.25s ease;
                }

                .form-input:focus {
                    border-color: #3b82f6;
                    background-color: #ffffff;
                    box-shadow: 0 0 0 4px rgba(59,130,246,0.10);
                }

                .form-input::placeholder {
                    color: #94a3b8;
                }

                .form-input option {
                    padding: 10px;
                }
            `}</style>

        </div>
    );
}


// STATISTICS CARD
function StatCard({ title, value, color, icon, subtitle }) {

    const colors = {
        blue: "from-blue-500 to-blue-700 bg-blue-50 text-blue-600",
        green: "from-emerald-500 to-green-700 bg-green-50 text-green-600",
        indigo: "from-indigo-500 to-violet-700 bg-indigo-50 text-indigo-600",
        orange: "from-orange-400 to-amber-600 bg-orange-50 text-orange-600",
        red: "from-rose-500 to-red-700 bg-red-50 text-red-600"
    };

    const styles = colors[color].split(" ");

    return (

        <div className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">

            <div className="mb-5 flex items-center justify-between">

                <p className="text-sm font-bold text-slate-500">
                    {title}
                </p>

                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${styles[2]} text-xl font-bold transition group-hover:scale-110`}>
                    {icon}
                </div>

            </div>

            <h2 className={`text-3xl font-extrabold ${styles[3]}`}>
                {value}
            </h2>

            <div className="mt-4 flex items-center gap-2">
                <div className={`h-1.5 w-8 rounded-full bg-gradient-to-r ${styles[0]} ${styles[1]}`}></div>

                <p className="text-xs font-medium text-slate-400">
                    {subtitle}
                </p>
            </div>

        </div>
    );
}


// PRIORITY BADGE
function PriorityBadge({ priority }) {

    const styles = {
        High: "bg-red-50 text-red-600 ring-red-100",
        Medium: "bg-amber-50 text-amber-600 ring-amber-100",
        Low: "bg-emerald-50 text-emerald-600 ring-emerald-100"
    };

    return (
        <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ring-1 ${styles[priority] || "bg-slate-100 text-slate-600 ring-slate-200"}`}>
            {priority || "Medium"}
        </span>
    );
}


// STATUS BADGE
function StatusBadge({ status }) {

    const styles = {
        Completed: "bg-emerald-50 text-emerald-700 ring-emerald-100",
        "In Progress": "bg-blue-50 text-blue-700 ring-blue-100",
        Pending: "bg-orange-50 text-orange-700 ring-orange-100"
    };

    return (
        <span className={`inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold ring-1 ${styles[status] || "bg-slate-100 text-slate-600 ring-slate-200"}`}>
            {status}
        </span>
    );
}

export default Projects;