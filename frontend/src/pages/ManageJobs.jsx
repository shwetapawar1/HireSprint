
import React, { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import { ArrowLeft, Trash2, Briefcase } from "lucide-react";

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/jobs?limit=50", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJobs(response.data.jobs || []);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to fetch jobs"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleDelete = async (jobId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/jobs/${jobId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setJobs((prevJobs) =>
        prevJobs.filter((job) => job._id !== jobId)
      );

      alert("Job deleted successfully");
    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to delete job"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-6xl mx-auto">

        <Link
          to="/admin-dashboard"
          className="flex items-center gap-2 text-blue-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="flex items-center gap-3 mb-6">
          <Briefcase size={30} />
          <h1 className="text-3xl font-bold text-gray-800">
            Manage Jobs
          </h1>
        </div>

        <p className="text-gray-600 mb-6">
          Total Jobs: {jobs.length}
        </p>

        {loading && <p>Loading jobs...</p>}

        {error && (
          <p className="text-red-600">{error}</p>
        )}

        {!loading && !error && jobs.length === 0 && (
          <p className="text-gray-600">No jobs found.</p>
        )}

        <div className="space-y-4">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="bg-white p-6 rounded-xl shadow-sm flex flex-col md:flex-row justify-between gap-4"
            >
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  {job.title}
                </h2>

                <p className="text-gray-600">
                  {job.company}
                </p>

                <p className="text-sm text-gray-500 mt-2">
                  Location: {job.location}
                </p>

                <p className="text-sm text-gray-500">
                  Recruiter: {job.recruiter?.name || "N/A"}
                </p>

                <p className="text-sm text-gray-500">
                  Email: {job.recruiter?.email || "N/A"}
                </p>

                <p className="text-sm text-gray-500">
                  Job Type: {job.jobType}
                </p>
              </div>

              <div>
                <button
                  onClick={() => handleDelete(job._id)}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                >
                  <Trash2 size={17} />
                  Delete Job
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ManageJobs;
