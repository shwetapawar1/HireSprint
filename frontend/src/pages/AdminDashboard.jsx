
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  LogOut,
} from "lucide-react";
import API from "../services/api";

const AdminDashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalJobseekers: 0,
    totalRecruiters: 0,
    totalJobs: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Admin Statistics
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await API.get("/users/stats", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setStats(response.data.stats);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Failed to load dashboard statistics"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">
          HireSprint Admin
        </h1>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          <LogOut size={18} />
          Logout
        </button>
      </nav>

      {/* Dashboard Content */}
      <div className="p-8">

        <h1 className="text-3xl font-bold text-gray-800">
          Welcome, {user?.name}!
        </h1>

        <p className="text-gray-600 mt-2">
          Manage users, jobs and platform activities.
        </p>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Users size={35} className="text-blue-600" />
            <h2 className="text-lg font-semibold mt-4">
              Total Users
            </h2>
            <p className="text-3xl font-bold mt-2">
              {loading ? "..." : stats.totalUsers}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Users size={35} className="text-purple-600" />
            <h2 className="text-lg font-semibold mt-4">
              Jobseekers
            </h2>
            <p className="text-3xl font-bold mt-2">
              {loading ? "..." : stats.totalJobseekers}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Users size={35} className="text-orange-600" />
            <h2 className="text-lg font-semibold mt-4">
              Recruiters
            </h2>
            <p className="text-3xl font-bold mt-2">
              {loading ? "..." : stats.totalRecruiters}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <BriefcaseBusiness size={35} className="text-green-600" />
            <h2 className="text-lg font-semibold mt-4">
              Total Jobs
            </h2>
            <p className="text-3xl font-bold mt-2">
              {loading ? "..." : stats.totalJobs}
            </p>
          </div>

        </div>

        {error && (
          <p className="text-red-600 mt-4">{error}</p>
        )}

        {/* Management Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Users size={30} className="text-blue-600" />

            <h2 className="text-xl font-bold mt-4">
              Manage Users
            </h2>

            <p className="text-gray-600 mt-2">
              View and manage registered jobseekers and recruiters.
            </p>

            <Link
              to="/manage-users"
              className="inline-block mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              View Users
            </Link>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <BriefcaseBusiness size={30} className="text-green-600" />

            <h2 className="text-xl font-bold mt-4">
              Manage Jobs
            </h2>

            <p className="text-gray-600 mt-2">
              View and manage all jobs posted on HireSprint.
            </p>

            <Link
              to="/manage-jobs"
              className="inline-block mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              View Jobs
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
