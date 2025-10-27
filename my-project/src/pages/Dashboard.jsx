import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await API.get("/projects");
        console.log("Projects fetched:", res.data); // <--- Check here
        setProjects(res.data);
      } catch (err) {
        console.log(err.response ? err.response.data : err);
      }
    };
    fetchProjects();
  }, []);


  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <h1 className="text-3xl font-bold text-white mb-6 text-center">
        Dashboard
      </h1>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.length === 0 && (
          <p className="text-gray-400 text-center col-span-2">
            No projects posted yet.
          </p>
        )}
        {projects.map((project) => (
          <Link key={project._id} to={`/project/${project._id}`}>
            <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300">
              <h2 className="text-xl font-semibold text-white mb-2">
                {project.title}
              </h2>
              <p className="text-gray-300 mb-1">Budget: ${project.budget}</p>
              <p className="text-gray-300 mb-1">
                Client: {project.client?.name || "Unknown"}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
