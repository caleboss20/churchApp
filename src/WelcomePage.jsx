import React, { useState } from 'react';
import { FiAlertCircle } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
function AdminForm() {
  const [form, setForm] = useState({ email: '', churchName: '' });
  const [errors, setErrors] = useState({ email: '', churchName: '' });
  const navigate=useNavigate();
  
  // Real-time validation
  const validateField = (name, value) => {
    let error = '';
    if (name === 'email') {
      if (!value) error = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(value)) error = 'Invalid email address';
    }
    if (name === 'churchName') {
      if (!value) error = 'Church name is required';
      else if (value.length < 3) error = 'Church name must be at least 3 characters';
    }
    setErrors((prev) => ({ ...prev, [name]: error }));
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    validateField(name, value); // real-time validation
  };
  const handleBlur = (e) => {
    const { name, value } = e.target;
    validateField(name, value); // validate on blur
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate all fields
    const newErrors = {};
    Object.keys(form).forEach((key) => {
      validateField(key, form[key]);
      if (!form[key]) newErrors[key] = `${key} is required`;
    });
    setErrors(newErrors);
    if (!Object.values(newErrors).some(Boolean)) {
     navigate("/session");
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-6 text-center">Attendance Login Form</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-10">
          {/* Church Name */}
          <div className="relative mt-10">
            <input
              type="text"
              name="churchName"
              placeholder="Church Name"
              value={form.churchName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-2 border rounded focus:outline-none ${
                errors.churchName ? 'border-red-500 pr-10' : 'border-gray-300'
              }`}
            />
            {errors.churchName && (
              <FiAlertCircle className="absolute right-3 top-3 text-red-500 w-5 h-5" />
            )}
            {errors.churchName && (
              <p className="text-red-500 text-sm mt-1">{errors.churchName}</p>
            )}
          </div>
          {/* Email */}
          <div className="relative">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-2 border rounded focus:outline-none ${
                errors.email ? 'border-red-500 pr-10' : 'border-gray-300'
              }`}
            />
            {errors.email && (
              <FiAlertCircle className="absolute right-3 top-3 text-red-500 w-5 h-5" />
            )}
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>
          <button
            type="submit"
            className="cursor-pointer bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition mt-8"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
export default AdminForm;