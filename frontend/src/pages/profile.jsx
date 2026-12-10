import { useEffect, useState } from "react";
import API from "../components/FormSchema/api";

function Profile() {
    const [userdata, setUserdata] = useState({});

    useEffect(() => {
        const getUser = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/users/getuserdata", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                }
            } catch (error) {
                console.log(error.response?.data || error.message);
            }
        };

        getUser();
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 px-4 py-12">

            <div className="mx-auto max-w-3xl">

                {/* Heading */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        My Profile
                    </h1>

                    <p className="mt-2 text-gray-500">
                        View your personal account information.
                    </p>
                </div>

                {/* Profile Card */}
                <div className="overflow-hidden rounded-2xl bg-white shadow-xl">

                    {/* Header */}
                    <div className="h-36 bg-gradient-to-r from-blue-600 to-indigo-600"></div>

                    <div className="px-8 pb-8">

                        {/* Default Avatar */}
                        <div className="-mt-16 flex flex-col items-center text-center">

                            <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-white bg-blue-100 text-5xl text-blue-600 shadow-lg">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                    className="h-20 w-20"
                                >
                                    <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.42 0-8 2.24-8 5v2h16v-2c0-2.76-3.58-5-8-5Z" />
                                </svg>
                            </div>

                            <h2 className="mt-4 text-2xl font-bold text-gray-800">
                                {userdata.name || "Loading..."}
                            </h2>

                            <span className="mt-2 rounded-full bg-blue-100 px-5 py-1 text-sm font-semibold text-blue-700">
                                {userdata.role || "User"}
                            </span>

                        </div>

                        {/* Personal Information */}
                        <div className="mt-10">

                            <h3 className="mb-6 border-b border-gray-200 pb-3 text-lg font-bold text-gray-800">
                                Personal Information
                            </h3>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                {/* User ID */}
                                <div className="rounded-xl border border-gray-100 bg-gray-50 p-5 transition hover:shadow-md">
                                    <p className="text-sm font-medium text-gray-500">
                                        User ID
                                    </p>

                                    <p className="mt-2 break-all font-semibold text-gray-800">
                                        {userdata._id || "Loading..."}
                                    </p>
                                </div>

                                {/* Name */}
                                <div className="rounded-xl border border-gray-100 bg-gray-50 p-5 transition hover:shadow-md">
                                    <p className="text-sm font-medium text-gray-500">
                                        Full Name
                                    </p>

                                    <p className="mt-2 font-semibold text-gray-800">
                                        {userdata.name || "Loading..."}
                                    </p>
                                </div>

                                {/* Email */}
                                <div className="rounded-xl border border-gray-100 bg-gray-50 p-5 transition hover:shadow-md">
                                    <p className="text-sm font-medium text-gray-500">
                                        Email Address
                                    </p>

                                    <p className="mt-2 break-all font-semibold text-gray-800">
                                        {userdata.email || "Loading..."}
                                    </p>
                                </div>

                                {/* Age */}
                                <div className="rounded-xl border border-gray-100 bg-gray-50 p-5 transition hover:shadow-md">
                                    <p className="text-sm font-medium text-gray-500">
                                        Age
                                    </p>

                                    <p className="mt-2 font-semibold text-gray-800">
                                        {userdata.age ?? "Not provided"}
                                    </p>
                                </div>

                                {/* Role */}
                                <div className="rounded-xl border border-gray-100 bg-gray-50 p-5 transition hover:shadow-md">
                                    <p className="text-sm font-medium text-gray-500">
                                        Account Role
                                    </p>

                                    <p className="mt-2 font-semibold capitalize text-blue-600">
                                        {userdata.role || "User"}
                                    </p>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default Profile;