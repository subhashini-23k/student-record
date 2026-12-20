
import { useState } from "react";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    marks: "",
    class: "",
  });

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/students",
        {
          ...formData,
          age: Number(formData.age),
          marks: Number(formData.marks),
        }
      );

      setSuccess(true);
      setMessage(response.data.message || "Student saved successfully!");

      setFormData({
        name: "",
        age: "",
        marks: "",
        class: "",
      });
    } catch (error) {
      setSuccess(false);
      setMessage(
        error.response?.data?.message || "Failed to save student. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
<div
  style={{
    background: "linear-gradient(135deg, #D8BFD8,#B39DDB)"
  }}
  className="min-h-screen flex items-center justify-center p-5"
>
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-8">

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-purple-200 text-purple-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
            🎓
          </div>

          <h1 className="text-3xl font-bold text-slate-800">  
            Student Registration
          </h1>

          <p className="text-slate-500 mt-2">
            Enter student details below
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Student Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter student name"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Age
            </label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              placeholder="Enter age"
              min="1"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Marks
            </label>
            <input
              type="number"
              name="marks"
              value={formData.marks}
              onChange={handleChange}
              placeholder="Enter marks"
              min="0"
              max="100"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Class
            </label>
            <input
              type="text"
              name="class"
              value={formData.class}
              onChange={handleChange}
              placeholder="Enter class"
              required
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {message && (
            <div className={`p-3 rounded-lg text-sm ${
              success
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}>
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-600 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition duration-200"
          >
            {loading ? "Saving..." : "Save Student"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default App;
