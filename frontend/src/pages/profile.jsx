import { useEffect, useState } from "react";
import API from "../components/FormSchema/api";

function Profile() {
    const [userdata, setUserdata] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getUser = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/users/getuserdata", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (response.data.success) {
                    setUserdata(response.data.data);
                }
            } catch (error) {
                console.log(error.response?.data || error.message);
            } finally {
                setLoading(false);
            }
        };

        getUser();
    }, []);

    const information = [
        {
            label: "User ID",
            value: userdata._id || "Not available",
            icon: "🆔",
        },
        {
            label: "Full Name",
            value: userdata.name || "Not available",
            icon: "👤",
        },
        {
            label: "Email Address",
            value: userdata.email || "Not available",
            icon: "✉️",
        },
        {
            label: "Age",
            value: userdata.age ?? "Not provided",
            icon: "🎂",
        },
        {
            label: "Account Role",
            value: userdata.role || "User",
            icon: "🛡️",
        },
    ];

    return (
        <div className="min-h-screen bg-[#f4f6fb] px-4 py-8 sm:px-8 lg:px-10">

            <div className="mx-auto max-w-7xl">

                {/* PAGE HEADING */}
                <div className="mb-8">
                    <div className="mb-3 flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-blue-600"></span>
                        <p className="text-xs font-extrabold uppercase tracking-[3px] text-blue-600">
                            Account Settings
                        </p>
                    </div>

                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                        My Profile
                    </h1>

                    <p className="mt-2 text-sm text-slate-500 sm:text-base">
                        Manage and view your personal account information.
                    </p>
                </div>


                {/* MAIN PROFILE CARD */}
                <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_15px_50px_rgba(15,23,42,0.06)]">

                    {/* COVER BANNER */}
                    <div className="relative h-40 overflow-hidden bg-gradient-to-r from-[#172554] via-[#1d4ed8] to-[#6366f1] sm:h-48">

                        <div className="absolute -right-16 -top-28 h-80 w-80 rounded-full border-[35px] border-white/10"></div>

                        <div className="absolute -right-5 -top-16 h-64 w-64 rounded-full border-[25px] border-white/10"></div>

                        <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl"></div>

                        <div className="absolute left-7 top-7 z-10 sm:left-10 sm:top-9">
                            <span className="rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-bold tracking-wider text-white backdrop-blur-md">
                                PERSONAL ACCOUNT
                            </span>
                        </div>

                    </div>


                    {/* PROFILE IDENTITY SECTION */}
                    <div className="px-6 pb-8 sm:px-10">

                        <div className="flex flex-col gap-5 sm:flex-row sm:items-end">

                            {/* AVATAR - ONLY AVATAR OVERLAPS */}
                            <div className="relative z-10 -mt-14 flex h-32 w-32 shrink-0 self-center items-center justify-center rounded-3xl border-[6px] border-white bg-gradient-to-br from-blue-100 to-indigo-200 shadow-xl sm:self-auto">

                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="h-20 w-20 text-blue-600"
                                >
                                    <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.42 0-8 2.24-8 5v2h16v-2c0-2.76-3.58-5-8-5Z" />
                                </svg>

                            </div>


                            {/* USER DETAILS */}
                            <div className="min-w-0 flex-1 pb-2 text-center sm:text-left">

                                <h2 className="break-words text-2xl font-extrabold text-slate-900 sm:text-3xl">
                                    {loading ? "Loading..." : userdata.name || "User"}
                                </h2>

                                <p className="mt-2 break-all text-sm text-slate-500">
                                    {userdata.email || "Email not available"}
                                </p>

                                <div className="mt-3 flex flex-wrap items-center justify-center gap-3 sm:justify-start">

                                    <span className="rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-700">
                                        {userdata.role || "User"}
                                    </span>

                                    <span className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-bold text-emerald-700">
                                        <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                                        Account Active
                                    </span>

                                </div>

                            </div>

                        </div>


                        {/* DIVIDER */}
                        <div className="my-9 border-t border-slate-100"></div>


                        {/* INFORMATION HEADING */}
                        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

                            <div>
                                <h3 className="text-xl font-extrabold text-slate-800">
                                    Personal Information
                                </h3>

                                <p className="mt-1 text-sm text-slate-400">
                                    Your registered account details.
                                </p>
                            </div>

                            <div className="rounded-xl bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-500">
                                ACCOUNT OVERVIEW
                            </div>

                        </div>


                        {/* INFORMATION CARDS */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                            {information.map((item, index) => (

                                <div
                                    key={index}
                                    className="group rounded-2xl border border-slate-100 bg-[#f8faff] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-[0_12px_30px_rgba(37,99,235,0.09)]"
                                >

                                    <div className="mb-5 flex items-center justify-between">

                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl transition-all duration-300 group-hover:bg-blue-600 group-hover:scale-105">
                                            <span className="transition group-hover:scale-110">
                                                {item.icon}
                                            </span>
                                        </div>

                                        <span className="text-xs font-bold text-slate-300">
                                            0{index + 1}
                                        </span>

                                    </div>

                                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                        {item.label}
                                    </p>

                                    <p className="mt-2 break-all text-base font-bold text-slate-800">
                                        {loading ? "Loading..." : item.value}
                                    </p>

                                </div>

                            ))}

                        </div>


                        {/* BOTTOM INFORMATION */}
                        <div className="mt-9 overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 via-indigo-50 to-violet-50 p-5 sm:p-6">

                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold text-white shadow-lg shadow-blue-200">
                                    ✓
                                </div>

                                <div>
                                    <h4 className="font-extrabold text-slate-800">
                                        Your account is looking good!
                                    </h4>

                                    <p className="mt-1 text-sm leading-6 text-slate-500">
                                        Your profile information is securely retrieved from your registered account.
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>


                {/* FOOTER */}
                <p className="mt-6 text-center text-xs font-medium text-slate-400">
                    Account Profile • Personal Information
                </p>

            </div>

        </div>
    );
}

export default Profile;