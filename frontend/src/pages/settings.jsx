import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/FormSchema/api";

function Settings() {
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState("profile");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        age: ""
    });

    const [settings, setSettings] = useState({
        theme: "light",
        dateFormat: "DD/MM/YYYY",
        timezone: "Asia/Kolkata",
        notifications: {
            taskReminder: true,
            projectReminder: true,
            statusUpdates: true,
            teamActivity: false
        }
    });

    const [password, setPassword] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    // APPLY THEME TO ENTIRE DOCUMENT
    const applyTheme = (theme) => {
        document.documentElement.classList.toggle(
            "dark",
            theme === "dark"
        );

        localStorage.setItem("theme", theme);
    };

    // FETCH SETTINGS
    const fetchSettings = async () => {
        try {
            const response = await API.get("/api/settings/getsettings");

            const data = response.data.data;

            setProfile({
                name: data.name || "",
                email: data.email || "",
                age: data.age ?? ""
            });

            const savedSettings = {
                theme: data.settings?.theme || "light",
                dateFormat: data.settings?.dateFormat || "DD/MM/YYYY",
                timezone: data.settings?.timezone || "Asia/Kolkata",
                notifications: {
                    taskReminder: true,
                    projectReminder: true,
                    statusUpdates: true,
                    teamActivity: false,
                    ...(data.settings?.notifications || {})
                }
            };

            setSettings(savedSettings);

            // RESTORE SAVED THEME
            applyTheme(savedSettings.theme);

        } catch (error) {
            console.log(error.response?.data || error.message);

            alert(
                error.response?.data?.message ||
                "Unable to load settings"
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSettings();
    }, []);

    // UPDATE PROFILE
    const updateProfile = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);

            const response = await API.patch(
                "/api/settings/updateprofile",
                {
                    ...profile,
                    age: Number(profile.age)
                }
            );

            const updatedUser = response.data.data;

            setProfile({
                name: updatedUser.name,
                email: updatedUser.email,
                age: updatedUser.age
            });

            alert(response.data.message);

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Profile update failed"
            );

        } finally {
            setSaving(false);
        }
    };

    // UPDATE SETTINGS API
    const updateSettings = async (updatedData) => {
        const response = await API.patch(
            "/api/settings/updatesettings",
            updatedData
        );

        return response.data.data;
    };

    // UPDATE NOTIFICATIONS
    const handleNotification = async (key) => {
        if (saving) return;

        const updatedNotifications = {
            ...settings.notifications,
            [key]: !settings.notifications[key]
        };

        try {
            setSaving(true);

            const savedData = await updateSettings({
                notifications: updatedNotifications
            });

            setSettings(prev => ({
                ...prev,
                notifications: {
                    ...prev.notifications,
                    ...(savedData.notifications || updatedNotifications)
                }
            }));

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Notification update failed"
            );

        } finally {
            setSaving(false);
        }
    };

    // CHANGE THEME
    const handleTheme = async (value) => {
        if (saving || settings.theme === value) return;

        try {
            setSaving(true);

            const savedData = await updateSettings({
                theme: value
            });

            const savedTheme = savedData.theme || value;

            setSettings(prev => ({
                ...prev,
                theme: savedTheme
            }));

            // APPLY THEME AFTER SUCCESSFUL SAVE
            applyTheme(savedTheme);

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Theme update failed"
            );

        } finally {
            setSaving(false);
        }
    };

    // UPDATE PREFERENCES
    const handlePreference = async (key, value) => {
        if (saving) return;

        try {
            setSaving(true);

            const savedData = await updateSettings({
                [key]: value
            });

            setSettings(prev => ({
                ...prev,
                [key]: savedData[key] ?? value
            }));

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Preference update failed"
            );

        } finally {
            setSaving(false);
        }
    };

    // CHANGE PASSWORD
    const handlePassword = async (e) => {
        e.preventDefault();

        if (password.newPassword !== password.confirmPassword) {
            return alert("New password and confirm password do not match");
        }

        if (password.newPassword.length < 8) {
            return alert("Password must contain at least 8 characters");
        }

        try {
            setSaving(true);

            const response = await API.patch(
                "/api/settings/changepassword",
                {
                    currentPassword: password.currentPassword,
                    newPassword: password.newPassword
                }
            );

            alert(response.data.message);

            setPassword({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Password update failed"
            );

        } finally {
            setSaving(false);
        }
    };

    // LOGOUT
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("theme");

        document.documentElement.classList.remove("dark");

        navigate("/");
    };

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center bg-slate-50 dark:bg-slate-950">
                <h2 className="text-xl font-bold text-indigo-600">
                    Loading Settings...
                </h2>
            </div>
        );
    }

    const tabs = [
        { id: "profile", label: "My Profile", icon: "👤" },
        { id: "security", label: "Security", icon: "🔐" },
        { id: "notifications", label: "Notifications", icon: "🔔" },
        { id: "appearance", label: "Appearance", icon: "🎨" },
        { id: "preferences", label: "Preferences", icon: "⚙️" },
        { id: "account", label: "Account", icon: "🚪" }
    ];

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-5 md:p-10 transition-colors duration-300">

            {/* HEADER */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
                    Settings
                </h1>

                <p className="text-slate-500 dark:text-slate-400 mt-2">
                    Manage your account and application preferences.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                {/* SIDEBAR */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm p-4 h-fit border border-slate-100 dark:border-slate-800">

                    {tabs.map(tab => (
                        <button
                            type="button"
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 p-4 rounded-xl mb-2 text-left font-semibold transition ${
                                activeTab === tab.id
                                    ? "bg-indigo-600 text-white shadow-lg"
                                    : "text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-800"
                            }`}
                        >
                            <span>{tab.icon}</span>
                            {tab.label}
                        </button>
                    ))}

                </div>

                {/* MAIN CONTENT */}
                <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 md:p-8">

                    {/* PROFILE */}
                    {activeTab === "profile" && (
                        <form onSubmit={updateProfile}>

                            <SectionTitle
                                title="My Profile"
                                description="Manage your personal information."
                            />

                            <FormInput
                                label="Full Name"
                                value={profile.name}
                                onChange={e => setProfile({
                                    ...profile,
                                    name: e.target.value
                                })}
                            />

                            <FormInput
                                label="Email Address"
                                type="email"
                                value={profile.email}
                                onChange={e => setProfile({
                                    ...profile,
                                    email: e.target.value
                                })}
                            />

                            <FormInput
                                label="Age"
                                type="number"
                                value={profile.age}
                                onChange={e => setProfile({
                                    ...profile,
                                    age: e.target.value
                                })}
                            />

                            <SaveButton
                                text="Save Profile Changes"
                                disabled={saving}
                            />

                        </form>
                    )}

                    {/* SECURITY */}
                    {activeTab === "security" && (
                        <form onSubmit={handlePassword}>

                            <SectionTitle
                                title="Account Security"
                                description="Change your account password securely."
                            />

                            <FormInput
                                label="Current Password"
                                type="password"
                                value={password.currentPassword}
                                onChange={e => setPassword({
                                    ...password,
                                    currentPassword: e.target.value
                                })}
                            />

                            <FormInput
                                label="New Password"
                                type="password"
                                value={password.newPassword}
                                onChange={e => setPassword({
                                    ...password,
                                    newPassword: e.target.value
                                })}
                            />

                            <FormInput
                                label="Confirm New Password"
                                type="password"
                                value={password.confirmPassword}
                                onChange={e => setPassword({
                                    ...password,
                                    confirmPassword: e.target.value
                                })}
                            />

                            <SaveButton
                                text="Change Password"
                                disabled={saving}
                            />

                        </form>
                    )}

                    {/* NOTIFICATIONS */}
                    {activeTab === "notifications" && (
                        <div>

                            <SectionTitle
                                title="Notifications"
                                description="Choose which notifications you want to receive."
                            />

                            <NotificationRow
                                title="Task Reminders"
                                description="Get reminders about task deadlines."
                                checked={settings.notifications.taskReminder}
                                disabled={saving}
                                onChange={() => handleNotification("taskReminder")}
                            />

                            <NotificationRow
                                title="Project Reminders"
                                description="Get reminders about project deadlines."
                                checked={settings.notifications.projectReminder}
                                disabled={saving}
                                onChange={() => handleNotification("projectReminder")}
                            />

                            <NotificationRow
                                title="Status Updates"
                                description="Receive project and task status updates."
                                checked={settings.notifications.statusUpdates}
                                disabled={saving}
                                onChange={() => handleNotification("statusUpdates")}
                            />

                            <NotificationRow
                                title="Team Activity"
                                description="Receive updates about team activities."
                                checked={settings.notifications.teamActivity}
                                disabled={saving}
                                onChange={() => handleNotification("teamActivity")}
                            />

                        </div>
                    )}

                    {/* APPEARANCE */}
                    {activeTab === "appearance" && (
                        <div>

                            <SectionTitle
                                title="Appearance"
                                description="Customize your application theme."
                            />

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                <button
                                    type="button"
                                    disabled={saving}
                                    onClick={() => handleTheme("light")}
                                    className={`p-6 rounded-2xl border-2 text-left transition ${
                                        settings.theme === "light"
                                            ? "border-indigo-600 bg-indigo-50 dark:bg-slate-800"
                                            : "border-slate-200 dark:border-slate-700 hover:border-indigo-300"
                                    }`}
                                >
                                    <div className="h-20 rounded-xl bg-white border border-slate-200 mb-4"></div>

                                    <h3 className="font-bold text-slate-800 dark:text-white">
                                        ☀️ Light Mode
                                    </h3>

                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                        Clean and bright appearance.
                                    </p>
                                </button>

                                <button
                                    type="button"
                                    disabled={saving}
                                    onClick={() => handleTheme("dark")}
                                    className={`p-6 rounded-2xl border-2 text-left transition ${
                                        settings.theme === "dark"
                                            ? "border-indigo-600 bg-indigo-50 dark:bg-slate-800"
                                            : "border-slate-200 dark:border-slate-700 hover:border-indigo-300"
                                    }`}
                                >
                                    <div className="h-20 rounded-xl bg-slate-900 mb-4"></div>

                                    <h3 className="font-bold text-slate-800 dark:text-white">
                                        🌙 Dark Mode
                                    </h3>

                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                                        Dark appearance preference.
                                    </p>
                                </button>

                            </div>

                        </div>
                    )}

                    {/* PREFERENCES */}
                    {activeTab === "preferences" && (
                        <div>

                            <SectionTitle
                                title="Preferences"
                                description="Customize your application preferences."
                            />

                            <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                Date Format
                            </label>

                            <select
                                value={settings.dateFormat}
                                disabled={saving}
                                onChange={e => handlePreference("dateFormat", e.target.value)}
                                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white mb-6"
                            >
                                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                            </select>

                            <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-2">
                                Timezone
                            </label>

                            <select
                                value={settings.timezone}
                                disabled={saving}
                                onChange={e => handlePreference("timezone", e.target.value)}
                                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white"
                            >
                                <option value="Asia/Kolkata">India (Asia/Kolkata)</option>
                                <option value="Asia/Dubai">Dubai</option>
                                <option value="Europe/London">London</option>
                                <option value="America/New_York">New York</option>
                                <option value="Asia/Tokyo">Tokyo</option>
                            </select>

                        </div>
                    )}

                    {/* ACCOUNT */}
                    {activeTab === "account" && (
                        <div>

                            <SectionTitle
                                title="Account Management"
                                description="Manage your login session."
                            />

                            <div className="bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900 rounded-2xl p-6">

                                <h3 className="font-bold text-red-700 dark:text-red-400 text-lg">
                                    Logout from your account
                                </h3>

                                <p className="text-sm text-red-500 dark:text-red-300 mt-2 mb-5">
                                    You will need to login again to access your account.
                                </p>

                                <button
                                    type="button"
                                    onClick={logout}
                                    className="bg-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition"
                                >
                                    Logout →
                                </button>

                            </div>

                        </div>
                    )}

                </div>

            </div>

        </div>
    );
}


// SECTION TITLE
function SectionTitle({ title, description }) {
    return (
        <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                {title}
            </h2>

            <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
                {description}
            </p>

            <div className="h-1 w-16 bg-indigo-600 rounded-full mt-4"></div>
        </div>
    );
}


// FORM INPUT
function FormInput({ label, type = "text", value, onChange }) {
    return (
        <div className="mb-5">
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-2">
                {label}
            </label>

            <input
                type={type}
                value={value}
                onChange={onChange}
                required
                className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 dark:focus:ring-indigo-900"
            />
        </div>
    );
}


// SAVE BUTTON
function SaveButton({ text, disabled }) {
    return (
        <button
            type="submit"
            disabled={disabled}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-7 py-3.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition disabled:opacity-50"
        >
            {disabled ? "Please wait..." : text}
        </button>
    );
}


// NOTIFICATION ROW
function NotificationRow({ title, description, checked, onChange, disabled }) {
    return (
        <div className="flex justify-between items-center gap-4 py-5 border-b border-slate-100 dark:border-slate-800">

            <div>
                <h3 className="font-semibold text-slate-800 dark:text-white">
                    {title}
                </h3>

                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {description}
                </p>
            </div>

            <button
                type="button"
                onClick={onChange}
                disabled={disabled}
                role="switch"
                aria-checked={checked}
                aria-label={title}
                className={`w-12 h-6 rounded-full relative transition disabled:opacity-50 ${
                    checked ? "bg-indigo-600" : "bg-slate-300 dark:bg-slate-600"
                }`}
            >
                <span
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                        checked ? "left-7" : "left-1"
                    }`}
                />
            </button>

        </div>
    );
}

export default Settings;