import React, { useState } from "react";
import { FiAlertCircle } from "react-icons/fi";
import {FiInfo} from "react-icons/fi"
import { useNavigate } from "react-router-dom";
function JointService() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    day: "",
    date: "",
    time: "",
    branch: "",
  });
  const [errors, setErrors] = useState({});
  const clearError = (field) => {
    setErrors((prev) => {
      const updated = { ...prev };
      delete updated[field];
      return updated;
    });
  };
  const validate = () => {
    const newErrors = {};
    if (!form.day) newErrors.day = "Please select a day";
    if (!form.date) newErrors.date = "Please choose a date";
    if (!form.time) newErrors.time = "Please select a time";
    if (!form.branch.trim())
      newErrors.branch = "Branch name is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    navigate("/attendance");
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-lg h-120 bg-white p-6 rounded shadow">
        <h2 className="font-bold text-center text-2xl">
          Joint Service Attendance
        </h2>
        <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-7">
          {/* Day & Date */}
          <div className="flex gap-5">
            <div className="flex flex-col flex-1">
              <label>Choose Day</label>
              <select
                className="border-1 w-full py-2 px-3 rounded-lg mt-2"
                value={form.day}
                onChange={(e) => {
                  setForm({ ...form, day: e.target.value });
                  clearError("day");
                }}
              >
                <option value="">Day</option>
                <option value="Sunday">Sunday</option>
                <option value="Monday">Monday</option>
                <option value="Tuesday">Tuesday</option>
                <option value="Wednesday">Wednesday</option>
                <option value="Thursday">Thursday</option>
                <option value="Friday">Friday</option>
                <option value="Saturday">Saturday</option>
              </select>
              {errors.day && (
                <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
                  <FiAlertCircle /> {errors.day}
                </p>
              )}
            </div>
            <div className="flex flex-col flex-1">
              <label>Choose Date</label>
              <input
                type="date"
                className="border-1 w-full py-2 px-3 rounded-lg mt-2"
                value={form.date}
                onChange={(e) => {
                  setForm({ ...form, date: e.target.value });
                  clearError("date");
                }}
              />
              {errors.date && (
                <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
                  <FiAlertCircle /> {errors.date}
                </p>
              )}
            </div>
          </div>
          {/* Time & Branch */}
          <div className="flex gap-5">
            <div className="flex flex-col flex-1">
              <label>Time</label>
              <input
                type="time"
                className="border-1 w-full py-2 px-3 rounded-lg mt-2"
                value={form.time}
                onChange={(e) => {
                  setForm({ ...form, time: e.target.value });
                  clearError("time");
                }}
              />
              {errors.time && (
                <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
                  <FiAlertCircle /> {errors.time}
                </p>
              )}
            </div>
            <div className="flex flex-col flex-1">
              <label>Location / Branch</label>
              <input
                type="text"
                placeholder="example.Suhum"
                className="border-1 w-full py-2 px-3 rounded-lg mt-2"
                value={form.branch}
                onChange={(e) => {
                  setForm({ ...form, branch: e.target.value });
                  clearError("branch");
                }}
              />
              {errors.branch && (
                <p className="text-red-500 text-sm flex items-center gap-1 mt-1">
                  <FiAlertCircle /> {errors.branch}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-start gap-2">
            <FiInfo className="w-5 h-5 text-yellow-500 "/>
            <p className="text-sm text-yellow-500">Please kindly confirm the service details above to ensure accurate attendance records.</p>
          </div>
          
          <button className="mt-2 w-full rounded-lg py-3 bg-blue-600 text-white font-medium cursor-pointer">
            Start Attendance
          </button>
        </form>
      </div>
    </div>
  );
}
export default JointService;