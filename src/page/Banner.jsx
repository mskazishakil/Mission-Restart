import React from "react";

const Banner = ({ inProgress, resolved }) => {
  return (
    <div className="max-w-6xl mx-auto my-16 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* In Progress */}
      <div className="relative overflow-hidden rounded-2xl p-8 text-white bg-gradient-to-r from-purple-500 to-purple-400 hover:scale-105 transition">
        <h3 className="text-lg font-semibold">In Progress</h3>
        <h1 className="text-5xl font-bold mt-3">{inProgress}</h1>
        <p className="mt-2 text-purple-100">Active tickets</p>
      </div>

      {/* Resolved */}
      <div className="relative overflow-hidden rounded-2xl p-8 text-white bg-gradient-to-r from-green-600 to-green-500 hover:scale-105 transition">
        <h3 className="text-lg font-semibold">Resolved</h3>
        <h1 className="text-5xl font-bold mt-3">{resolved}</h1>
        <p className="mt-2 text-green-100">Completed tickets</p>
      </div>
    </div>
  );
};

export default Banner;