import { useEffect, useState } from "react";
import API from "../components/FormSchema/api";

function Calendar() {

    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);

    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());

    const [filter, setFilter] = useState("All");
    const [loading, setLoading] = useState(true);

    // FETCH PROJECTS AND TASKS
    const getCalendarData = async () => {
        try {
            setLoading(true);

            const [projectResponse, taskResponse] = await Promise.all([
                API.get("/api/projects/getprojects"),
                API.get("/api/tasks/gettasks")
            ]);

            setProjects(projectResponse.data.data || []);
            setTasks(taskResponse.data.data || []);

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert("Unable to load calendar data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getCalendarData();
    }, []);

    // DATE HELPERS
    const formatDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    const parseDate = (value) => {
        if (!value) return null;

        const dateString = String(value).slice(0, 10);
        const [year, month, day] = dateString.split("-").map(Number);

        if (!year || !month || !day) return null;

        const date = new Date(year, month - 1, day);

        return Number.isNaN(date.getTime()) ? null : date;
    };

    // GENERATE CALENDAR EVENTS
    const calendarEvents = [];

    projects.forEach((project) => {

        const startDate = parseDate(project.startDate);
        const dueDate = parseDate(project.dueDate);

        if (startDate) {
            calendarEvents.push({
                id: `${project._id}-start`,
                title: project.projectName,
                date: formatDate(startDate),
                type: "Project Start",
                color: "blue",
                status: project.status
            });
        }

        if (dueDate) {
            calendarEvents.push({
                id: `${project._id}-deadline`,
                title: project.projectName,
                date: formatDate(dueDate),
                type: "Project Deadline",
                color: "purple",
                status: project.status
            });
        }
    });

    tasks.forEach((task) => {

        const dueDate = parseDate(task.dueDate);

        if (dueDate) {
            calendarEvents.push({
                id: task._id,
                title: task.title,
                date: formatDate(dueDate),
                type: "Task",
                color: "green",
                status: task.status
            });
        }
    });

    // FILTER EVENTS
    const filteredEvents = calendarEvents.filter((event) => {

        if (filter === "All") return true;

        if (filter === "Projects") {
            return event.type !== "Task";
        }

        return event.type === "Task";
    });

    // CALENDAR DAYS
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const calendarDays = [];

    for (let i = 0; i < firstDay; i++) {
        calendarDays.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        calendarDays.push(day);
    }

    // EVENTS FOR SELECTED DATE
    const selectedDateEvents = filteredEvents.filter(
        (event) => event.date === formatDate(selectedDate)
    );

    // UPCOMING EVENTS
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingEvents = filteredEvents
        .filter((event) => {
            const eventDate = parseDate(event.date);
            return eventDate && eventDate >= today;
        })
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 5);

    // NAVIGATION
    const previousMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };

    const goToToday = () => {
        const date = new Date();
        setCurrentDate(date);
        setSelectedDate(date);
    };

    // CHECK TODAY
    const isToday = (day) => {
        if (!day) return false;

        return formatDate(new Date(year, month, day)) === formatDate(new Date());
    };

    // CHECK SELECTED DATE
    const isSelected = (day) => {
        if (!day) return false;

        return formatDate(new Date(year, month, day)) === formatDate(selectedDate);
    };

    // EVENTS FOR A PARTICULAR DAY
    const getDayEvents = (day) => {
        if (!day) return [];

        const date = formatDate(new Date(year, month, day));

        return filteredEvents.filter(event => event.date === date);
    };

    // EVENT COLORS
    const getEventStyle = (color) => {

        const styles = {
            blue: "bg-blue-100 text-blue-700",
            purple: "bg-purple-100 text-purple-700",
            green: "bg-emerald-100 text-emerald-700"
        };

        return styles[color] || "bg-gray-100 text-gray-700";
    };

    return (

        <div className="min-h-screen bg-[#f5f7fc] p-4 sm:p-6 lg:p-8">

            <div className="mx-auto max-w-[1500px]">

                {/* HEADER */}
                <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-center">

                    <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-indigo-600">
                            Workspace / Calendar
                        </p>

                        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                            Calendar
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Manage project deadlines and task schedules in one place.
                        </p>
                    </div>

                    <button
                        onClick={goToToday}
                        className="rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700"
                    >
                        Today
                    </button>

                </div>


                {/* SUMMARY CARDS */}
                <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">

                    <SummaryCard
                        title="Total Events"
                        value={filteredEvents.length}
                        icon="📅"
                        color="indigo"
                    />

                    <SummaryCard
                        title="Project Events"
                        value={filteredEvents.filter(e => e.type !== "Task").length}
                        icon="📁"
                        color="purple"
                    />

                    <SummaryCard
                        title="Task Deadlines"
                        value={filteredEvents.filter(e => e.type === "Task").length}
                        icon="✓"
                        color="green"
                    />

                </div>


                {/* MAIN CONTENT */}
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                    {/* CALENDAR */}
                    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7 xl:col-span-2">

                        {/* MONTH HEADER */}
                        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

                            <div>
                                <h2 className="text-2xl font-extrabold text-slate-900">
                                    {currentDate.toLocaleString("default", {
                                        month: "long",
                                        year: "numeric"
                                    })}
                                </h2>

                                <p className="mt-1 text-sm text-slate-400">
                                    View your monthly schedule
                                </p>
                            </div>

                            <div className="flex gap-2">

                                <button
                                    onClick={previousMonth}
                                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-xl text-slate-600 hover:bg-slate-100"
                                >
                                    ‹
                                </button>

                                <button
                                    onClick={nextMonth}
                                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-xl text-slate-600 hover:bg-slate-100"
                                >
                                    ›
                                </button>

                            </div>

                        </div>


                        {/* FILTERS */}
                        <div className="mb-6 flex flex-wrap gap-2">

                            {["All", "Projects", "Tasks"].map((item) => (

                                <button
                                    key={item}
                                    onClick={() => setFilter(item)}
                                    className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
                                        filter === item
                                            ? "bg-indigo-600 text-white shadow-md"
                                            : "bg-slate-100 text-slate-600 hover:bg-indigo-50"
                                    }`}
                                >
                                    {item}
                                </button>

                            ))}

                        </div>


                        {/* LEGEND */}
                        <div className="mb-5 flex flex-wrap gap-5 text-xs font-semibold text-slate-500">

                            <span className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full bg-blue-500"></span>
                                Project Start
                            </span>

                            <span className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full bg-purple-500"></span>
                                Project Deadline
                            </span>

                            <span className="flex items-center gap-2">
                                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                                Task
                            </span>

                        </div>


                        {/* WEEK DAYS */}
                        <div className="grid grid-cols-7 border-b border-slate-100 pb-3">

                            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (

                                <div
                                    key={day}
                                    className="text-center text-xs font-extrabold uppercase tracking-wider text-slate-400"
                                >
                                    {day}
                                </div>

                            ))}

                        </div>


                        {/* CALENDAR GRID */}
                        {loading ? (

                            <div className="py-20 text-center text-slate-500">
                                Loading calendar...
                            </div>

                        ) : (

                            <div className="grid grid-cols-7">

                                {calendarDays.map((day, index) => {

                                    const dayEvents = getDayEvents(day);

                                    return (

                                        <div
                                            key={index}
                                            onClick={() => {
                                                if (day) {
                                                    setSelectedDate(
                                                        new Date(year, month, day)
                                                    );
                                                }
                                            }}
                                            className={`min-h-24 cursor-pointer border-b border-r border-slate-100 p-1 transition sm:min-h-32 sm:p-2 ${
                                                !day ? "bg-slate-50/50" : "hover:bg-indigo-50"
                                            } ${
                                                isSelected(day)
                                                    ? "bg-indigo-50 ring-2 ring-inset ring-indigo-400"
                                                    : ""
                                            }`}
                                        >

                                            {day && (

                                                <>

                                                    <div className="mb-2 flex justify-center">

                                                        <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                                                            isToday(day)
                                                                ? "bg-indigo-600 text-white"
                                                                : "text-slate-700"
                                                        }`}>
                                                            {day}
                                                        </span>

                                                    </div>


                                                    {/* EVENT INDICATORS */}
                                                    <div className="space-y-1">

                                                        {dayEvents.slice(0, 3).map(event => (

                                                            <div
                                                                key={event.id}
                                                                className={`truncate rounded-md px-1.5 py-1 text-[9px] font-bold sm:text-[11px] ${getEventStyle(event.color)}`}
                                                                title={`${event.type}: ${event.title}`}
                                                            >
                                                                {event.type === "Task" ? "✓ " : "● "}
                                                                {event.title}
                                                            </div>

                                                        ))}

                                                        {dayEvents.length > 3 && (
                                                            <p className="px-1 text-[10px] font-bold text-slate-400">
                                                                +{dayEvents.length - 3} more
                                                            </p>
                                                        )}

                                                    </div>

                                                </>

                                            )}

                                        </div>

                                    );
                                })}

                            </div>

                        )}

                    </div>


                    {/* RIGHT SIDEBAR */}
                    <div className="space-y-6">

                        {/* SELECTED DATE EVENTS */}
                        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

                            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                                Selected Date
                            </p>

                            <h2 className="mt-2 text-xl font-extrabold text-slate-900">
                                {selectedDate.toLocaleDateString("en-US", {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric"
                                })}
                            </h2>

                            <div className="mt-5 space-y-3">

                                {selectedDateEvents.length > 0 ? (

                                    selectedDateEvents.map(event => (

                                        <EventCard
                                            key={event.id}
                                            event={event}
                                            getEventStyle={getEventStyle}
                                        />

                                    ))

                                ) : (

                                    <div className="rounded-xl bg-slate-50 p-6 text-center">

                                        <div className="text-3xl">📅</div>

                                        <p className="mt-3 text-sm font-bold text-slate-700">
                                            No Events
                                        </p>

                                        <p className="mt-1 text-xs text-slate-400">
                                            Nothing scheduled for this date.
                                        </p>

                                    </div>

                                )}

                            </div>

                        </div>


                        {/* UPCOMING EVENTS */}
                        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

                            <div className="mb-5 flex items-center justify-between">

                                <div>
                                    <h2 className="text-lg font-extrabold text-slate-900">
                                        Upcoming Events
                                    </h2>

                                    <p className="mt-1 text-xs text-slate-400">
                                        Your next deadlines
                                    </p>
                                </div>

                                <span className="rounded-lg bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600">
                                    {upcomingEvents.length}
                                </span>

                            </div>


                            <div className="space-y-4">

                                {upcomingEvents.length > 0 ? (

                                    upcomingEvents.map(event => (

                                        <button
                                            key={event.id}
                                            onClick={() => {
                                                const date = parseDate(event.date);
                                                setSelectedDate(date);
                                                setCurrentDate(date);
                                            }}
                                            className="flex w-full items-start gap-3 rounded-xl p-2 text-left transition hover:bg-slate-50"
                                        >

                                            <div className={`mt-1 h-10 w-1.5 shrink-0 rounded-full ${
                                                event.color === "blue"
                                                    ? "bg-blue-500"
                                                    : event.color === "purple"
                                                    ? "bg-purple-500"
                                                    : "bg-emerald-500"
                                            }`}></div>

                                            <div className="min-w-0 flex-1">

                                                <p className="truncate text-sm font-bold text-slate-800">
                                                    {event.title}
                                                </p>

                                                <p className="mt-1 text-xs text-slate-400">
                                                    {event.type}
                                                </p>

                                                <p className="mt-2 text-xs font-bold text-indigo-600">
                                                    {parseDate(event.date)?.toLocaleDateString("en-US", {
                                                        day: "numeric",
                                                        month: "short",
                                                        year: "numeric"
                                                    })}
                                                </p>

                                            </div>

                                        </button>

                                    ))

                                ) : (

                                    <p className="py-6 text-center text-sm text-slate-400">
                                        No upcoming events.
                                    </p>

                                )}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}


// SUMMARY CARD
function SummaryCard({ title, value, icon, color }) {

    const styles = {
        indigo: "bg-indigo-50 text-indigo-600",
        purple: "bg-purple-50 text-purple-600",
        green: "bg-emerald-50 text-emerald-600"
    };

    return (

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

            <div className="flex items-center justify-between">

                <p className="text-sm font-semibold text-slate-500">
                    {title}
                </p>

                <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${styles[color]}`}>
                    {icon}
                </div>

            </div>

            <h2 className="mt-5 text-3xl font-extrabold text-slate-900">
                {value}
            </h2>

        </div>
    );
}


// EVENT CARD
function EventCard({ event, getEventStyle }) {

    return (

        <div className={`rounded-xl p-4 ${getEventStyle(event.color)}`}>

            <p className="text-xs font-extrabold uppercase tracking-wider">
                {event.type}
            </p>

            <h3 className="mt-2 font-bold">
                {event.title}
            </h3>

            <p className="mt-2 text-xs font-medium">
                Status: {event.status || "Not specified"}
            </p>

        </div>
    );
}

export default Calendar;