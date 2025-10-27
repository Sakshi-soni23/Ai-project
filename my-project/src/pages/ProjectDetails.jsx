import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../api";

export default function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState({});
  const [bids, setBids] = useState([]);
  const [amount, setAmount] = useState("");

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const res = await API.get("/projects");
        const proj = res.data.find((p) => p._id === id);
        setProject(proj);
      } catch (err) {
        console.log(err.response ? err.response.data : err);
      }
    };

    const fetchBids = async () => {
      try {
        const res = await API.get(`/bids/${id}`);
        setBids(res.data);
      } catch (err) {
        console.log(err.response ? err.response.data : err);
      }
    };

    fetchProject();
    fetchBids();
  }, [id]);

  const placeBid = async () => {
    try {
      await API.post("/bids", {
        project: id,
        freelancer: "64f8a1c2d1e3b5b7e1f67890", // real freelancer ObjectId from users collection
        amount,
      });
      alert("Bid placed successfully");
      setAmount("");
      // Refresh bids
      const res = await API.get(`/bids/${id}`);
      setBids(res.data);
    } catch (err) {
      console.log(err.response ? err.response.data : err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="bg-gray-800 shadow-xl rounded-xl p-6 max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-2 text-white">{project.title}</h1>
        <p className="text-gray-300 mb-2">{project.description}</p>
        <p className="text-gray-300 mb-4">Budget: ${project.budget}</p>

        <input
          type="number"
          placeholder="Your Bid Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="bg-gray-700 text-white border border-gray-600 rounded-lg p-2 mb-2 w-full focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <button
          onClick={placeBid}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-300"
        >
          Place Bid
        </button>

        <h2 className="text-xl font-semibold mt-6 mb-2 text-white">Bids</h2>
        {bids.map((bid) => (
          <div key={bid._id} className="border-b border-gray-600 py-2">
            <p className="text-gray-300">
              {bid.freelancer?.name || "Unknown"}: ${bid.amount}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
