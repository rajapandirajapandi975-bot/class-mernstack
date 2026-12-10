import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/register";

import Projects from "./pages/projects";
import Tasks from "./pages/tasks";
import Clients from "./pages/clients";
import Dashboard from "./pages/dashboard";
import Settings from "./pages/settings";
import Team from "./pages/team";
import Profile from "./pages/profile";
import Calendar from "./pages/calendar";

import Layout from "./components/layout";

import Adminlayout from "./pages/Admin/adminlayout";
import AdminDashboard from "./pages/Admin/dashboard";
import UserDetails from "./pages/Admin/userDetails";
import AdminSettings from "./pages/Admin/settings";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Authentication Pages */}
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* User Pages with Common Layout */}
                <Route element={<Layout />}>

                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/tasks" element={<Tasks />} />
                    <Route path="/calendar" element={<Calendar />} />
                    <Route path="/clients" element={<Clients />} />
                    <Route path="/team" element={<Team />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/profile" element={<Profile />} />

                </Route>

                {/* Admin Pages */}
                <Route path="/admin" element={<Adminlayout />}>

                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="userDetails" element={<UserDetails />} />
                    <Route path="settings" element={<AdminSettings />} />

                </Route>

                {/* Invalid URL */}
                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;