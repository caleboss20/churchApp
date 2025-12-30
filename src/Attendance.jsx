import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { FiEye, FiEyeOff, FiX } from "react-icons/fi";
import beepSound from "./assets/beep.mp3";
function Attendance() {
  const categories = [
    "Children",
    "Elders",
    "Deacons",
    "Deaconesses",
    "Male Adults",
    "Female Adults",
  ];
  const beep = useRef(new Audio(beepSound));
  beep.current.volume = 0.5;
  // Load counts from localStorage
  const storedCounts = JSON.parse(localStorage.getItem("counts")) || {};
  const initialCounts = categories.reduce(
    (acc, cat) => ({ ...acc, [cat]: storedCounts[cat] || 0 }),
    {}
  );
  const [counts, setCounts] = useState(initialCounts);
  const [history, setHistory] = useState([]);
  const [sessionStart, setSessionStart] = useState(
    parseInt(localStorage.getItem("sessionStart")) || Date.now()
  );
  const [now, setNow] = useState(new Date());
  const [showTotal, setShowTotal] = useState(true);
  const [undoModal, setUndoModal] = useState(false);
  const [resetModal, setResetModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Persist counts and session start
  useEffect(() => {
    localStorage.setItem("counts", JSON.stringify(counts));
    localStorage.setItem("sessionStart", sessionStart.toString());
  }, [counts, sessionStart]);
  // Live timer
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
      setElapsed(Math.floor((Date.now() - sessionStart) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, [sessionStart]);
  const handleClick = (cat) => {
    beep.current.currentTime = 0;
    beep.current.play();
    setCounts((prev) => {
      const updated = { ...prev, [cat]: prev[cat] + 1 };
      setHistory((h) => [...h, { category: cat, prevValue: prev[cat] }]);
      return updated;
    });
  };
  // Undo last click
  const confirmUndo = () => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    setCounts((prev) => ({
      ...prev,
      [last.category]: last.prevValue,
    }));
    setHistory((prev) => prev.slice(0, -1));
    setUndoModal(false);
  };
  // Reset session
  const confirmReset = () => {
    const resetCounts = categories.reduce((acc, cat) => ({ ...acc, [cat]: 0 }), {});
    setCounts(resetCounts);
    setHistory([]);
    setSessionStart(Date.now());
    localStorage.removeItem("counts");
    localStorage.setItem("sessionStart", Date.now().toString());
    setResetModal(false);
  };
  // Export CSV
  const handleExportCSV = () => {
    const header = ["Category", "Count"];
    const rows = categories.map((cat) => [cat, counts[cat]]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [header, ...rows].map((e) => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    const timestamp = new Date().toISOString().slice(0, 19).replace("T", "_");
    link.setAttribute("download", `attendance_${timestamp}.csv`);
    link.setAttribute("href", encodedUri);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const totalCount = Object.values(counts).reduce((a, b) => a + b, 0);
  const formatTime = (sec) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h.toString().padStart(2, "0")}:${m
      .toString()
      .padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };
  const formatCurrentTime = (date) => {
    const h = date.getHours().toString().padStart(2, "0");
    const m = date.getMinutes().toString().padStart(2, "0");
    const s = date.getSeconds().toString().padStart(2, "0");
    return `${h}:${m}:${s}`;
  };
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-md p-6 flex flex-col gap-6 transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="flex justify-between items-center">
          <h2 className="font-bold text-xl">Church Counter</h2>
          <button
            className="md:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <FiX className="w-6 h-6" />
          </button>
        </div>
        <nav className="flex flex-col gap-4">
          <span className="cursor-pointer hover:text-black">Dashboard</span>
          <span className="cursor-pointer hover:text-black">Members</span>
          <span className="cursor-pointer hover:text-black">Attendance</span>
        </nav>
      </div>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
      {/* Main Panel */}
      <div className="flex-1 p-6 md:ml-64">
        {/* Sidebar toggle button */}
        <button
          className="md:hidden mb-4 px-4 py-2 bg-blue-600 text-white rounded"
          onClick={() => setSidebarOpen(true)}
        >
          Open Menu
        </button>
        {/* Top info */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
          <div>
            <h2 className="text-2xl font-bold">Normal Service Attendance</h2>
            <p className="text-black">Current Time: {formatCurrentTime(now)}</p>
            <p className="text-black mt-1">Session Timer: {formatTime(elapsed)}</p>
          </div>
          {/* Total count with eye toggle */}
          <div className="flex items-center gap-2 text-3xl font-bold text-black cursor-pointer">
            <span className="text-lg">Total Members:</span>
            <span>{showTotal ? totalCount : "*****"}</span>
            <button onClick={() => setShowTotal((prev) => !prev)}>
              {showTotal ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
        </div>
        {/* Grid of category boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-6">
          {categories.map((cat) => (
            <motion.div
              key={cat}
              whileTap={{ scale: 0.95 }}
              className={`py-12 rounded-lg text-center cursor-pointer shadow-lg
              ${counts[cat] > 0 ? "bg-gray-700 text-white" : "bg-white text-gray-700"}`}
              onClick={() => handleClick(cat)}
            >
              <h3 className="font-semibold text-2xl">{cat}</h3>
              <p className="text-3xl font-bold mt-2">{counts[cat]}</p>
            </motion.div>
          ))}
        </div>
        {/* Action buttons */}
        <div className="flex flex-wrap gap-4 mb-6">
          <button
            onClick={() => setUndoModal(true)}
            className="px-4 py-2 bg-yellow-500 text-white rounded-lg shadow hover:bg-yellow-600"
          >
            Undo Last Click
          </button>
          <button
            onClick={() => setResetModal(true)}
            className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600"
          >
            Reset Session
          </button>
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
          >
            Export CSV
          </button>
        </div>
        {/* Undo Confirmation Modal */}
        {undoModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <motion.div
              className="bg-white p-6 rounded shadow w-80"
              animate={{ scale: [0.95, 1.02, 0.95] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <h3 className="text-lg font-bold mb-4">Confirm Undo</h3>
              <p className="mb-6">Are you sure you want to undo the last click?</p>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setUndoModal(false)}
                  className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmUndo}
                  className="px-4 py-2 rounded bg-yellow-500 text-white hover:bg-yellow-600"
                >
                  Yes, Undo
                </button>
              </div>
            </motion.div>
          </div>
        )}
        {/* Reset Confirmation Modal */}
        {resetModal && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <motion.div
              className="bg-white p-6 rounded shadow w-80"
              animate={{ scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <h3 className="text-lg font-bold mb-4">Confirm Reset</h3>
              <p className="mb-6">Are you sure you want to reset the entire session?</p>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setResetModal(false)}
                  className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmReset}
                  className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600"
                >
                  Yes, Reset
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
export default Attendance;