import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function EmployeeDashboard() {
  const [weeklyHours, setWeeklyHours] = useState([
    { day: "Mon", hours: 3 },
    { day: "Tue", hours: 5 },
    { day: "Wed", hours: 4 },
    { day: "Thu", hours: 6 },
    { day: "Fri", hours: 2 },
    { day: "Sat", hours: 0 },
    { day: "Sun", hours: 0 },
  ]);

  // ===============================
  // TIME TRACKER LOGIC
  // ===============================
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning]);

  const formatTime = (secs) => {
    const h = String(Math.floor(secs / 3600)).padStart(2, "0");
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  // ===============================

  return (
    <div className="p-6 bg-gray-100 min-h-screen font-sans">

      {/* ======= HEADER ======= */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-800">
          👋 Welcome Back, Employee!
        </h1>
        <p className="text-gray-600">Here’s today’s productivity summary.</p>
      </motion.div>

      {/* ======= STATS + TIME TRACKER ======= */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* Work Hours */}
        <motion.div
          className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-600"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-gray-700">Today's Work Hours</h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {formatTime(seconds)}
          </p>
        </motion.div>

        {/* Tasks Completed */}
        <motion.div
          className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-600"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-gray-700">Tasks Completed</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">3</p>
        </motion.div>

        {/* Productivity Score */}
        <motion.div
          className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-600"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-gray-700">Productivity Score</h2>
          <p className="text-3xl font-bold text-purple-600 mt-2">82%</p>
        </motion.div>

        {/* TIME TRACKER CARD */}
        <motion.div
          className="bg-white p-6 rounded-xl shadow-md border-l-4 border-orange-500"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-gray-700">⏱ Time Tracker</h2>

          <p className="text-2xl font-bold mt-3 text-gray-800 text-center">
            {formatTime(seconds)}
          </p>

          <div className="flex justify-center gap-3 mt-4">
            {!isRunning ? (
              <button
                onClick={() => setIsRunning(true)}
                className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700"
              >
                Start
              </button>
            ) : (
              <button
                onClick={() => setIsRunning(false)}
                className="px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
              >
                Stop
              </button>
            )}

            <button
              onClick={() => setSeconds(0)}
              className="px-4 py-2 rounded-md bg-gray-500 text-white hover:bg-gray-600"
            >
              Reset
            </button>
          </div>
        </motion.div>

      </div>

      {/* ======= CHART + ACTIVITIES ======= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">

        {/* Weekly Hours Chart */}
        <motion.div
          className="bg-white p-6 rounded-xl shadow-md lg:col-span-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h3 className="text-xl font-semibold text-gray-700 mb-4">
            📊 Weekly Work Hours
          </h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyHours}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="hours" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Activity Log */}
        <motion.div
          className="bg-white p-6 rounded-xl shadow-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h3 className="text-xl font-semibold text-gray-700 mb-4">
            📝 Today's Activity Log
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li>✔ Completed UI design for dashboard</li>
            <li>✔ Fixed login authentication issue</li>
            <li>✔ Updated task API response</li>
          </ul>
        </motion.div>
      </div>

      {/* ===== Tasks Section ===== */}
      <motion.div
        className="bg-white p-6 rounded-xl shadow-md mt-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h3 className="text-xl font-semibold text-gray-700 mb-4">
          📌 Tasks Overview
        </h3>

        <div className="space-y-3">
          <div className="p-4 bg-gray-100 rounded-md flex justify-between">
            <span>Design Landing Page UI</span>
            <span className="text-blue-600 font-semibold">In Progress</span>
          </div>
          <div className="p-4 bg-gray-100 rounded-md flex justify-between">
            <span>API Integration Work</span>
            <span className="text-green-600 font-semibold">Completed</span>
          </div>
          <div className="p-4 bg-gray-100 rounded-md flex justify-between">
            <span>Test Time Tracker</span>
            <span className="text-orange-600 font-semibold">Pending</span>
          </div>
        </div>
      </motion.div>

    </div>
  );
}

export default EmployeeDashboard;
