import { useEffect, useState } from "react";
import API from "../components/FormSchema/api";

function Tasks() {

    const [formdata, setFormdata] = useState({
        title: "",
        description: "",
        status: "Pending",
        priority: "Medium",
        dueDate: ""
    });

    const [tasks, setTasks] = useState([]);
    const [editid, setEditid] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    // RESET FORM
    const resetForm = () => {
        setFormdata({
            title: "",
            description: "",
            status: "Pending",
            priority: "Medium",
            dueDate: ""
        });

        setEditid(null);
    };

    // GET ALL TASKS
    const getTasks = async () => {
        try {
            setLoading(true);

            const response = await API.get("/api/tasks/gettasks");

            console.log("Get Tasks Response:", response.data);

            // Handle the expected backend response
            const taskdata = response.data?.data;

            setTasks(Array.isArray(taskdata) ? taskdata : []);

        } catch (error) {
            console.log(error.response?.data || error.message);
            setTasks([]);
            setMessage(
                error.response?.data?.message || "Unable to fetch tasks"
            );
        } finally {
            setLoading(false);
        }
    };

    // LOAD TASKS WHEN PAGE OPENS
    useEffect(() => {
        getTasks();
    }, []);

    // HANDLE INPUT CHANGES
    const handlechange = (e) => {
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value
        });
    };

    // CREATE AND UPDATE TASK
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setMessage("");

            if (editid) {

                const response = await API.patch(
                    "/api/tasks/updatetask",
                    {
                        id: editid,
                        ...formdata
                    }
                );

                if (response.data.success) {
                    alert("Task Updated Successfully");
                }

            } else {

                const response = await API.post(
                    "/api/tasks/createtask",
                    formdata
                );

                if (response.data.success) {
                    alert("Task Created Successfully");
                }
            }

            resetForm();
            await getTasks();

        } catch (error) {
            console.log(error.response?.data || error.message);

            setMessage(
                error.response?.data?.message || "Something went wrong"
            );
        }
    };

    // EDIT TASK
    const editTask = (task) => {

        setEditid(task._id);

        setFormdata({
            title: task.title || "",
            description: task.description || "",
            status: task.status || "Pending",
            priority: task.priority || "Medium",
            dueDate: task.dueDate
                ? new Date(task.dueDate).toISOString().split("T")[0]
                : ""
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // DELETE TASK
    const deleteTask = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            const response = await API.delete(
                "/api/tasks/deletetask",
                {
                    data: { id }
                }
            );

            if (response.data.success) {
                alert("Task Deleted Successfully");

                if (editid === id) {
                    resetForm();
                }

                await getTasks();
            }

        } catch (error) {
            console.log(error.response?.data || error.message);

            setMessage(
                error.response?.data?.message || "Unable to delete task"
            );
        }
    };

    // CANCEL EDIT
    const cancelEdit = () => {
        resetForm();
    };

    return (

        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-blue-100 p-5 md:p-10">

            <div className="max-w-7xl mx-auto">

                {/* HEADING */}

                <div className="text-center mb-10">

                    <h1 className="text-4xl font-bold text-gray-800">
                        Task Management
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Create, manage and track your daily tasks
                    </p>

                </div>


                {/* MESSAGE */}

                {message && (
                    <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-5">
                        {message}
                    </div>
                )}


                {/* TASK FORM */}

                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 mb-10">

                    <h2 className="text-2xl font-bold text-gray-800 mb-6">

                        {editid ? "Update Task" : "Create New Task"}

                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {/* TITLE */}

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Task Title
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={formdata.title}
                                    onChange={handlechange}
                                    placeholder="Enter task title"
                                    required
                                    className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-400"
                                />
                            </div>


                            {/* DESCRIPTION */}

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Description
                                </label>

                                <input
                                    type="text"
                                    name="description"
                                    value={formdata.description}
                                    onChange={handlechange}
                                    placeholder="Enter task description"
                                    required
                                    className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-400"
                                />
                            </div>


                            {/* STATUS */}

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Status
                                </label>

                                <select
                                    name="status"
                                    value={formdata.status}
                                    onChange={handlechange}
                                    className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-400"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>


                            {/* PRIORITY */}

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Priority
                                </label>

                                <select
                                    name="priority"
                                    value={formdata.priority}
                                    onChange={handlechange}
                                    className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-400"
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>


                            {/* DUE DATE */}

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Due Date
                                </label>

                                <input
                                    type="date"
                                    name="dueDate"
                                    value={formdata.dueDate}
                                    onChange={handlechange}
                                    required
                                    className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-400"
                                />
                            </div>

                        </div>


                        {/* BUTTONS */}

                        <div className="flex gap-3 mt-7">

                            <button
                                type="submit"
                                className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300"
                            >
                                {editid ? "Update Task" : "Create Task"}
                            </button>

                            {editid && (

                                <button
                                    type="button"
                                    onClick={cancelEdit}
                                    className="bg-gray-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-600 transition duration-300"
                                >
                                    Cancel
                                </button>

                            )}

                        </div>

                    </form>

                </div>


                {/* TASK TABLE */}

                <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">

                    <div className="flex justify-between items-center mb-6">

                        <h2 className="text-2xl font-bold text-gray-800">
                            All Tasks
                        </h2>

                        <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-semibold">
                            Total: {Array.isArray(tasks) ? tasks.length : 0}
                        </span>

                    </div>


                    <div className="overflow-x-auto">

                        <table className="w-full text-left border-collapse">

                            <thead>

                                <tr className="bg-indigo-600 text-white">

                                    <th className="p-4">S.No</th>
                                    <th className="p-4">Title</th>
                                    <th className="p-4">Description</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Priority</th>
                                    <th className="p-4">Due Date</th>
                                    <th className="p-4">Actions</th>

                                </tr>

                            </thead>


                            <tbody>

                                {loading ? (

                                    <tr>
                                        <td colSpan="7" className="text-center p-8 text-indigo-600 font-semibold">
                                            Loading tasks...
                                        </td>
                                    </tr>

                                ) : tasks.length > 0 ? (

                                    tasks.map((task, index) => (

                                        <tr
                                            key={task._id}
                                            className="border-b hover:bg-indigo-50 transition duration-200"
                                        >

                                            <td className="p-4">
                                                {index + 1}
                                            </td>

                                            <td className="p-4 font-semibold text-gray-800">
                                                {task.title}
                                            </td>

                                            <td className="p-4 text-gray-600">
                                                {task.description}
                                            </td>

                                            <td className="p-4">

                                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                    task.status === "Completed"
                                                        ? "bg-green-100 text-green-700"
                                                        : task.status === "In Progress"
                                                        ? "bg-blue-100 text-blue-700"
                                                        : "bg-yellow-100 text-yellow-700"
                                                }`}>
                                                    {task.status}
                                                </span>

                                            </td>

                                            <td className="p-4 font-medium">
                                                {task.priority}
                                            </td>

                                            <td className="p-4 text-gray-600">
                                                {task.dueDate
                                                    ? new Date(task.dueDate).toLocaleDateString()
                                                    : "-"}
                                            </td>

                                            <td className="p-4">

                                                <div className="flex gap-2">

                                                    <button
                                                        onClick={() => editTask(task)}
                                                        className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => deleteTask(task._id)}
                                                        className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td
                                            colSpan="7"
                                            className="text-center p-8 text-gray-500"
                                        >
                                            No tasks found. Create your first task!
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Tasks;