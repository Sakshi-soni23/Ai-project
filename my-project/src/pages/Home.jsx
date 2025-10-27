import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

export default function Home() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");

  // Function to handle posting project data to backend
  const postProject = async () => {
    try {
      await API.post("/projects", {
        title,
        description,
        budget,
        client: "64f8a1c2d1e3b5b7e1f12345", // must exist in your 'users' collection
      });
      alert("✅ Project Posted Successfully!");
      setTitle("");
      setDescription("");
      setBudget("");
    } catch (err) {
      console.log(err.response ? err.response.data : err);
      alert("❌ Error posting project");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center px-4">
      {/* Form Container */}
      <div className="bg-gray-800 shadow-2xl rounded-2xl p-8 w-full max-w-lg mb-8">
        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          Post a Project
        </h1>

        {/* Title Input */}
        <input
          type="text"
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-gray-700 text-white border border-gray-600 rounded-lg p-3 mb-4 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />

        {/* Description Input */}
        <textarea
          placeholder="Project Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="bg-gray-700 text-white border border-gray-600 rounded-lg p-3 mb-4 w-full h-32 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />

        {/* Budget Input */}
        <input
          type="number"
          placeholder="Budget (USD)"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="bg-gray-700 text-white border border-gray-600 rounded-lg p-3 mb-6 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />

        {/* Post Button */}
        <button
          onClick={postProject}
          className="bg-blue-500 text-white w-full py-3 rounded-lg hover:bg-blue-600 transition duration-300 font-semibold"
        >
          Post Project
        </button>
      </div>

      {/* Go to Dashboard Button */}
      <Link
        to="/dashboard"
        className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition duration-300 font-semibold"
      >
        Go to Dashboard
      </Link>
    </div>
  );
}
