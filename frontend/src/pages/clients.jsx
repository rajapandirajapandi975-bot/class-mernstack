import { useEffect, useState } from "react";
import API from "../components/FormSchema/api";

function Clients() {

    const [clients, setClients] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        address: "",
        status: "Active"
    });

    // GET CLIENTS
    const getClients = async () => {
        try {
            const response = await API.get("/api/clients/getclients");
            setClients(response.data.data);
        } catch (error) {
            alert(error.response?.data?.message || "Unable to fetch clients");
        }
    };

    useEffect(() => {
        getClients();
    }, []);

    // INPUT CHANGE
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // OPEN CREATE FORM
    const openCreateForm = () => {
        setEditId(null);

        setFormData({
            name: "",
            email: "",
            phone: "",
            company: "",
            address: "",
            status: "Active"
        });

        setShowForm(true);
    };

    // EDIT CLIENT
    const handleEdit = (client) => {
        setEditId(client._id);

        setFormData({
            name: client.name || "",
            email: client.email || "",
            phone: client.phone || "",
            company: client.company || "",
            address: client.address || "",
            status: client.status || "Active"
        });

        setShowForm(true);
    };

    // CREATE / UPDATE CLIENT
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editId) {
                await API.patch("/api/clients/updateclient", {
                    id: editId,
                    ...formData
                });

                alert("Client updated successfully");
            } else {
                await API.post("/api/clients/createclient", formData);

                alert("Client created successfully");
            }

            setShowForm(false);
            getClients();

        } catch (error) {
            alert(error.response?.data?.message || "Operation failed");
        }
    };

    // DELETE CLIENT
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this client?")) {
            return;
        }

        try {
            await API.delete("/api/clients/deleteclient", {
                data: { id }
            });

            alert("Client deleted successfully");
            getClients();

        } catch (error) {
            alert(error.response?.data?.message || "Unable to delete client");
        }
    };

    // SEARCH AND FILTER
    const filteredClients = clients.filter((client) => {

        const matchesSearch =
            client.name?.toLowerCase().includes(search.toLowerCase()) ||
            client.email?.toLowerCase().includes(search.toLowerCase()) ||
            client.company?.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || client.status === filter;

        return matchesSearch && matchesFilter;
    });

    // STATISTICS
    const totalClients = clients.length;

    const activeClients = clients.filter(
        (client) => client.status === "Active"
    ).length;

    const inactiveClients = clients.filter(
        (client) => client.status === "Inactive"
    ).length;

    return (

        <div className="min-h-screen bg-gray-100 p-6">

            {/* HEADER */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">

                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Clients
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage your clients and their information
                    </p>
                </div>

                <button
                    onClick={openCreateForm}
                    className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
                >
                    + Add Client
                </button>

            </div>


            {/* STATISTICS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

                <div className="bg-white p-6 rounded-xl shadow">
                    <p className="text-gray-500">Total Clients</p>
                    <h2 className="text-3xl font-bold mt-2">
                        {totalClients}
                    </h2>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <p className="text-gray-500">Active Clients</p>
                    <h2 className="text-3xl font-bold text-green-600 mt-2">
                        {activeClients}
                    </h2>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <p className="text-gray-500">Inactive Clients</p>
                    <h2 className="text-3xl font-bold text-red-500 mt-2">
                        {inactiveClients}
                    </h2>
                </div>

            </div>


            {/* SEARCH AND FILTER */}
            <div className="bg-white p-5 rounded-xl shadow mb-6 flex flex-col md:flex-row gap-4">

                <input
                    type="text"
                    placeholder="Search by name, email or company..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border rounded-lg p-3 flex-1 outline-none focus:ring-2 focus:ring-blue-400"
                />

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="border rounded-lg p-3 outline-none"
                >
                    <option value="All">All Clients</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>

            </div>


            {/* CLIENT FORM */}
            {showForm && (

                <div className="bg-white p-6 rounded-xl shadow mb-8">

                    <div className="flex justify-between items-center mb-5">

                        <h2 className="text-xl font-bold">
                            {editId ? "Update Client" : "Add New Client"}
                        </h2>

                        <button
                            onClick={() => setShowForm(false)}
                            className="text-red-500 font-semibold"
                        >
                            Close
                        </button>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <input
                                name="name"
                                placeholder="Client Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="border rounded-lg p-3"
                            />

                            <input
                                name="email"
                                type="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="border rounded-lg p-3"
                            />

                            <input
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                                className="border rounded-lg p-3"
                            />

                            <input
                                name="company"
                                placeholder="Company Name"
                                value={formData.company}
                                onChange={handleChange}
                                className="border rounded-lg p-3"
                            />

                            <input
                                name="address"
                                placeholder="Address"
                                value={formData.address}
                                onChange={handleChange}
                                className="border rounded-lg p-3"
                            />

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="border rounded-lg p-3"
                            >
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>

                        </div>

                        <button
                            type="submit"
                            className="bg-green-600 text-white px-6 py-3 rounded-lg mt-5 hover:bg-green-700"
                        >
                            {editId ? "Update Client" : "Save Client"}
                        </button>

                    </form>

                </div>

            )}


            {/* CLIENT TABLE */}
            <div className="bg-white rounded-xl shadow overflow-x-auto">

                <table className="w-full text-left">

                    <thead className="bg-gray-200">

                        <tr>
                            <th className="p-4">Client</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Phone</th>
                            <th className="p-4">Company</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Actions</th>
                        </tr>

                    </thead>

                    <tbody>

                        {filteredClients.length > 0 ? (

                            filteredClients.map((client) => (

                                <tr key={client._id} className="border-t hover:bg-gray-50">

                                    <td className="p-4 font-semibold">
                                        {client.name}
                                    </td>

                                    <td className="p-4">
                                        {client.email}
                                    </td>

                                    <td className="p-4">
                                        {client.phone}
                                    </td>

                                    <td className="p-4">
                                        {client.company || "-"}
                                    </td>

                                    <td className="p-4">

                                        <span className={`px-3 py-1 rounded-full text-sm ${
                                            client.status === "Active"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                        }`}>
                                            {client.status}
                                        </span>

                                    </td>

                                    <td className="p-4">

                                        <div className="flex gap-3">

                                            <button
                                                onClick={() => handleEdit(client)}
                                                className="text-blue-600 font-semibold"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(client._id)}
                                                className="text-red-600 font-semibold"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan="6" className="text-center p-8 text-gray-500">
                                    No clients found
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Clients;