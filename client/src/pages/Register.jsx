import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.email || !formData.password) {
      return setError("All fields are required");
    }

    try {
      await register(formData);
    } catch (err) {
      setError("Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1c1c1c]">
      <div className="bg-[#e1e1e1] p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="w-full bg-[#e7d0a476] text-sm  p-2 rounded focus:outline-none focus:ring-0 focus:border-transparent"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full bg-[#e7d0a476] text-sm   p-2 rounded focus:outline-none focus:ring-0 focus:border-transparent"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full bg-[#e7d0a476] text-sm  p-2 rounded focus:outline-none focus:ring-0 focus:border-transparent"
            onChange={handleChange}
          />

          <button
            type="submit"
            className="w-full bg-[#e76118] text-white p-2 rounded hover:bg-green-600"
          >
            Register
          </button>
        </form>

        <p className="text-sm mt-4 text-center">
          Already have an account?{" "}
          <a href="/login" className="text-[#e76118]">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;