import { useEffect, useState } from "react";
import API from "../components/FormSchema/api";

function Team() {
    const [team, setTeam] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(true);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        role: "",
        department: "",
        skills: "",
        availability: "Available"
    });

    // GET TEAM
    const getTeam = async () => {
        try {
            setLoading(true);
            const response = await API.get("/api/team/getteam");
            setTeam(response.data.data || []);
        } catch (error) {
            alert(error.response?.data?.message || "Unable to fetch team");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getTeam();
    }, []);

    // INPUT CHANGE
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // RESET FORM
    const resetForm = () => {
        setFormData({
            name: "",
            email: "",
            phone: "",
            role: "",
            department: "",
            skills: "",
            availability: "Available"
        });
        setEditId(null);
        setShowForm(false);
    };

    // CREATE FORM
    const openCreateForm = () => {
        resetForm();
        setShowForm(true);
    };

    // EDIT MEMBER
    const handleEdit = (member) => {
        setEditId(member._id);

        setFormData({
            name: member.name || "",
            email: member.email || "",
            phone: member.phone || "",
            role: member.role || "",
            department: member.department || "",
            skills: member.skills?.join(", ") || "",
            availability: member.availability || "Available"
        });

        setShowForm(true);
    };

    // CREATE / UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = {
                ...formData,
                skills: formData.skills
                    .split(",")
                    .map(skill => skill.trim())
                    .filter(skill => skill !== "")
            };

            if (editId) {
                await API.patch("/api/team/updateteam", {
                    id: editId,
                    ...data
                });
                alert("Team member updated successfully");
            } else {
                await API.post("/api/team/createteam", data);
                alert("Team member added successfully");
            }

            resetForm();
            getTeam();

        } catch (error) {
            alert(error.response?.data?.message || "Operation failed");
        }
    };

    // DELETE
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this member?")) {
            return;
        }

        try {
            await API.delete("/api/team/deleteteam", {
                data: { id }
            });

            alert("Team member deleted successfully");
            getTeam();

        } catch (error) {
            alert(error.response?.data?.message || "Unable to delete member");
        }
    };

    // SEARCH AND FILTER
    const filteredTeam = team.filter(member => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            member.name?.toLowerCase().includes(searchText) ||
            member.email?.toLowerCase().includes(searchText) ||
            member.role?.toLowerCase().includes(searchText) ||
            member.department?.toLowerCase().includes(searchText);

        const matchesFilter =
            filter === "All" || member.availability === filter;

        return matchesSearch && matchesFilter;
    });

    // STATISTICS
    const totalMembers = team.length;

    const availableMembers = team.filter(
        member => member.availability === "Available"
    ).length;

    const busyMembers = team.filter(
        member => member.availability === "Busy"
    ).length;

    const leaveMembers = team.filter(
        member => member.availability === "On Leave"
    ).length;

    const availabilityPercentage = totalMembers
        ? Math.round((availableMembers / totalMembers) * 100)
        : 0;

    return (
        <div className="min-h-screen bg-[#f5f7fc] p-4 sm:p-6 lg:p-8">

            <div className="mx-auto max-w-[1500px]">

                {/* HEADER */}
                <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">

                    <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-indigo-600">
                            Workspace / Team
                        </p>

                        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                            Team Overview
                        </h1>

                        <p className="mt-2 text-sm text-slate-500 sm:text-base">
                            Manage your people, monitor availability and build a stronger team.
                        </p>
                    </div>

                    <button
                        onClick={openCreateForm}
                        className="rounded-xl bg-indigo-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
                    >
                        + Add New Member
                    </button>

                </div>


                {/* HERO DASHBOARD */}
                <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-[#172554] via-[#3730a3] to-[#6366f1] p-7 shadow-xl sm:p-9">

                    <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border-[45px] border-white/10"></div>
                    <div className="absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl"></div>

                    <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-2">

                        <div>
                            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-wider text-indigo-100">
                                TEAM PERFORMANCE
                            </span>

                            <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                                Great teams build
                                <br />
                                <span className="text-indigo-200">great projects.</span>
                            </h2>

                            <p className="mt-4 max-w-lg text-sm leading-7 text-indigo-100">
                                Keep your team organized, understand member availability and manage your workforce from one place.
                            </p>

                            <button
                                onClick={() => {
                                    document.getElementById("team-directory")?.scrollIntoView({
                                        behavior: "smooth"
                                    });
                                }}
                                className="mt-6 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50"
                            >
                                Explore Team Members →
                            </button>
                        </div>

                        <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">

                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-indigo-100">
                                        Team Availability
                                    </p>

                                    <h3 className="mt-2 text-4xl font-extrabold text-white">
                                        {availabilityPercentage}%
                                    </h3>
                                </div>

                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                                    👥
                                </div>
                            </div>

                            <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/20">
                                <div
                                    className="h-full rounded-full bg-emerald-300 transition-all duration-700"
                                    style={{ width: `${availabilityPercentage}%` }}
                                ></div>
                            </div>

                            <div className="mt-4 flex justify-between text-xs font-medium text-indigo-100">
                                <span>{availableMembers} Available Members</span>
                                <span>{totalMembers} Total Members</span>
                            </div>

                        </div>

                    </div>
                </div>


                {/* STATISTICS */}
                <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                    <StatCard
                        title="Total Members"
                        value={totalMembers}
                        icon="👥"
                        color="indigo"
                        description="Registered team members"
                    />

                    <StatCard
                        title="Available"
                        value={availableMembers}
                        icon="✓"
                        color="green"
                        description="Ready for new projects"
                    />

                    <StatCard
                        title="Busy"
                        value={busyMembers}
                        icon="⚡"
                        color="orange"
                        description="Currently occupied"
                    />

                    <StatCard
                        title="On Leave"
                        value={leaveMembers}
                        icon="◷"
                        color="rose"
                        description="Currently unavailable"
                    />

                </div>


                {/* FORM */}
                {showForm && (
                    <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">

                        <div className="flex items-center justify-between bg-slate-900 px-6 py-5">

                            <div>
                                <p className="text-xs font-bold uppercase tracking-widest text-indigo-300">
                                    Member Details
                                </p>

                                <h2 className="mt-1 text-xl font-bold text-white">
                                    {editId ? "Edit Team Member" : "Add Team Member"}
                                </h2>
                            </div>

                            <button
                                onClick={resetForm}
                                className="rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20"
                            >
                                ✕ Close
                            </button>

                        </div>

                        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">

                            <FormField label="Full Name">
                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter full name"
                                    required
                                    className="team-input"
                                />
                            </FormField>

                            <FormField label="Email Address">
                                <input
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter email"
                                    required
                                    className="team-input"
                                />
                            </FormField>

                            <FormField label="Phone Number">
                                <input
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Enter phone number"
                                    required
                                    className="team-input"
                                />
                            </FormField>

                            <FormField label="Job Role">
                                <input
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    placeholder="Frontend Developer"
                                    required
                                    className="team-input"
                                />
                            </FormField>

                            <FormField label="Department">
                                <input
                                    name="department"
                                    value={formData.department}
                                    onChange={handleChange}
                                    placeholder="Development"
                                    required
                                    className="team-input"
                                />
                            </FormField>

                            <FormField label="Skills">
                                <input
                                    name="skills"
                                    value={formData.skills}
                                    onChange={handleChange}
                                    placeholder="React, JavaScript, Node.js"
                                    className="team-input"
                                />
                            </FormField>

                            <FormField label="Availability">
                                <select
                                    name="availability"
                                    value={formData.availability}
                                    onChange={handleChange}
                                    className="team-input"
                                >
                                    <option value="Available">Available</option>
                                    <option value="Busy">Busy</option>
                                    <option value="On Leave">On Leave</option>
                                </select>
                            </FormField>

                            <div className="flex items-end gap-3">
                                <button
                                    type="submit"
                                    className="rounded-xl bg-indigo-600 px-7 py-3 font-bold text-white transition hover:bg-indigo-700"
                                >
                                    {editId ? "Update Member" : "Save Member"}
                                </button>

                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="rounded-xl border border-slate-200 px-7 py-3 font-bold text-slate-600 hover:bg-slate-100"
                                >
                                    Cancel
                                </button>
                            </div>

                        </form>
                    </div>
                )}


                {/* TEAM DIRECTORY */}
                <div id="team-directory" className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">

                    <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">

                        <div>
                            <h2 className="text-xl font-extrabold text-slate-900">
                                Team Directory
                            </h2>

                            <p className="mt-1 text-sm text-slate-400">
                                Discover and manage your team members.
                            </p>
                        </div>

                        <span className="w-fit rounded-lg bg-indigo-50 px-4 py-2 text-sm font-bold text-indigo-700">
                            {filteredTeam.length} Members
                        </span>

                    </div>


                    {/* SEARCH */}
                    <div className="mb-7 grid grid-cols-1 gap-4 md:grid-cols-3">

                        <div className="relative md:col-span-2">

                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400">
                                ⌕
                            </span>

                            <input
                                type="text"
                                placeholder="Search members by name, email, role..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="team-input pl-11"
                            />

                        </div>

                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="team-input"
                        >
                            <option value="All">All Availability</option>
                            <option value="Available">Available</option>
                            <option value="Busy">Busy</option>
                            <option value="On Leave">On Leave</option>
                        </select>

                    </div>


                    {/* MEMBER CARDS */}
                    {loading ? (

                        <div className="py-20 text-center">
                            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600"></div>
                            <p className="mt-4 text-sm text-slate-500">Loading team members...</p>
                        </div>

                    ) : filteredTeam.length > 0 ? (

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                            {filteredTeam.map(member => (

                                <div
                                    key={member._id}
                                    className="group overflow-hidden rounded-2xl border border-slate-100 bg-white transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl"
                                >

                                    {/* CARD HEADER */}
                                    <div className="relative h-24 overflow-hidden bg-gradient-to-r from-[#172554] to-[#6366f1]">

                                        <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full border-[22px] border-white/10"></div>

                                        <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold tracking-widest text-white">
                                            TEAM MEMBER
                                        </span>

                                    </div>


                                    {/* PROFILE */}
                                    <div className="relative z-10 px-5 pb-5">

                                        <div className="relative -mt-10 flex items-end justify-between">

                                            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-indigo-100 text-3xl font-extrabold text-indigo-700 shadow-lg">
                                                {member.name?.charAt(0).toUpperCase()}
                                            </div>

                                            <AvailabilityBadge availability={member.availability} />

                                        </div>


                                        <div className="mt-4">
                                            <h3 className="text-xl font-extrabold text-slate-900">
                                                {member.name}
                                            </h3>

                                            <p className="mt-1 text-sm font-semibold text-indigo-600">
                                                {member.role}
                                            </p>
                                        </div>


                                        {/* DETAILS */}
                                        <div className="mt-5 space-y-3 rounded-xl bg-slate-50 p-4">

                                            <InfoRow icon="✉" value={member.email} />
                                            <InfoRow icon="☎" value={member.phone} />
                                            <InfoRow icon="▦" value={member.department} />

                                        </div>


                                        {/* SKILLS */}
                                        <div className="mt-5">

                                            <div className="mb-3 flex justify-between">
                                                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                                                    Skills & Expertise
                                                </h4>

                                                <span className="text-xs font-bold text-slate-400">
                                                    {member.skills?.length || 0} Skills
                                                </span>
                                            </div>

                                            <div className="flex flex-wrap gap-2">

                                                {member.skills?.length > 0 ? (

                                                    member.skills.map((skill, index) => (
                                                        <span
                                                            key={index}
                                                            className="rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700"
                                                        >
                                                            {skill}
                                                        </span>
                                                    ))

                                                ) : (
                                                    <span className="text-sm text-slate-400">
                                                        No skills added
                                                    </span>
                                                )}

                                            </div>
                                        </div>


                                        {/* ACTIONS */}
                                        <div className="mt-6 flex gap-3 border-t border-slate-100 pt-5">

                                            <button
                                                onClick={() => handleEdit(member)}
                                                className="flex-1 rounded-xl bg-indigo-50 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-600 hover:text-white"
                                            >
                                                ✎ Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(member._id)}
                                                className="flex-1 rounded-xl bg-rose-50 py-3 text-sm font-bold text-rose-600 transition hover:bg-rose-600 hover:text-white"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    ) : (

                        <div className="py-16 text-center">

                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-3xl">
                                👥
                            </div>

                            <h3 className="mt-5 text-lg font-bold text-slate-800">
                                No Team Members Found
                            </h3>

                            <p className="mt-2 text-sm text-slate-400">
                                Try another search or add a new member.
                            </p>

                            <button
                                onClick={openCreateForm}
                                className="mt-5 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-700"
                            >
                                + Add Member
                            </button>

                        </div>

                    )}

                </div>

            </div>


            {/* CUSTOM INPUT CSS */}
            <style>{`
                .team-input {
                    width: 100%;
                    padding: 13px 15px;
                    border: 1px solid #e2e8f0;
                    border-radius: 12px;
                    background: #f8fafc;
                    color: #334155;
                    font-size: 14px;
                    outline: none;
                    transition: all 0.25s ease;
                }

                .team-input:focus {
                    border-color: #6366f1;
                    background: white;
                    box-shadow: 0 0 0 4px rgba(99,102,241,0.10);
                }

                .team-input::placeholder {
                    color: #94a3b8;
                }
            `}</style>

        </div>
    );
}


// STATISTICS CARD
function StatCard({ title, value, icon, color, description }) {

    const styles = {
        indigo: {
            icon: "bg-indigo-50 text-indigo-600",
            number: "text-indigo-700"
        },
        green: {
            icon: "bg-emerald-50 text-emerald-600",
            number: "text-emerald-600"
        },
        orange: {
            icon: "bg-orange-50 text-orange-600",
            number: "text-orange-600"
        },
        rose: {
            icon: "bg-rose-50 text-rose-600",
            number: "text-rose-600"
        }
    };

    return (
        <div className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">

            <div className="flex items-center justify-between">

                <p className="text-sm font-semibold text-slate-500">
                    {title}
                </p>

                <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl font-bold transition group-hover:scale-110 ${styles[color].icon}`}>
                    {icon}
                </div>

            </div>

            <h2 className={`mt-5 text-3xl font-extrabold ${styles[color].number}`}>
                {value}
            </h2>

            <p className="mt-2 text-xs font-medium text-slate-400">
                {description}
            </p>

            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"></div>
            </div>

        </div>
    );
}


// AVAILABILITY BADGE
function AvailabilityBadge({ availability }) {

    const styles = {
        Available: "bg-emerald-50 text-emerald-700 ring-emerald-100",
        Busy: "bg-orange-50 text-orange-700 ring-orange-100",
        "On Leave": "bg-rose-50 text-rose-700 ring-rose-100"
    };

    const dotStyles = {
        Available: "bg-emerald-500",
        Busy: "bg-orange-500",
        "On Leave": "bg-rose-500"
    };

    return (
        <span className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-bold ring-1 ${styles[availability] || "bg-slate-100 text-slate-600 ring-slate-200"}`}>
            <span className={`h-2 w-2 rounded-full ${dotStyles[availability] || "bg-slate-400"}`}></span>
            {availability || "Unknown"}
        </span>
    );
}


// INFORMATION ROW
function InfoRow({ icon, value }) {

    return (
        <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-sm text-indigo-600 shadow-sm">
                {icon}
            </span>

            <span className="truncate text-sm font-medium text-slate-600">
                {value || "Not provided"}
            </span>
        </div>
    );
}


// FORM FIELD
function FormField({ label, children }) {

    return (
        <div>
            <label className="mb-2 block text-sm font-bold text-slate-700">
                {label}
            </label>
            {children}
        </div>
    );
}

export default Team;