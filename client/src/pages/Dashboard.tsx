import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useAuth } from "../hooks/useAuth";
import axios from "axios";

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!message) return;
    setLoading(true);
    try {
      // Get token from localStorage as a fallback
      const token = localStorage.getItem('token') || user?.token;
      
      const res = await axios.post(
        "http://localhost:5000/api/ai/generate",
        { prompt: message },
        { 
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          } 
        }
      );
      setResponse(res.data.response);
    } catch (err: any) {
      console.error("AI generation error:", err.response?.data || err.message);
      setResponse("Error generating AI response. Please check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-col items-center justify-start flex-1 px-4 pt-10 gap-6">
        <h1 className="text-3xl font-bold">Welcome, {user?.email}!</h1>
        
        {/* Debug info - remove in production */}
        <div className="text-sm text-gray-500">
          Token: {user?.token ? "Present" : "Missing"}
        </div>
        
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type something for AI..."
          className="w-full max-w-xl h-40 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          disabled={loading || !user?.token}
        >
          {loading ? "Generating..." : "Submit"}
        </button>
        {response && (
          <div className="w-full max-w-xl p-4 border border-gray-300 rounded-lg bg-gray-50">
            <h2 className="font-semibold mb-2">AI Response:</h2>
            <p>{response}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;