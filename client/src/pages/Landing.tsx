import React from "react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import { Link } from "react-router-dom";

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
          Your Personal AI Writing Assistant ✍️
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-8">
          Write better, faster, and smarter with the power of AI.  
          Create content, brainstorm ideas, and polish your writing — all in one place.
        </p>
        <Link to="/register">
          <Button variant="primary" className="text-lg px-6 py-3">
            Get Started
          </Button>
        </Link>
      </main>
    </div>
  );
};

export default Landing;
