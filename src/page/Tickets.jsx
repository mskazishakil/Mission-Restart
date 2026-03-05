import React from "react";

const Tickets = ({ item, handleTicketClick }) => {
  const { title, description, customer, priority, status, createdAt } = item;

  return (
    <div
      onClick={() => handleTicketClick(item)}   // ✅ pass full ticket
      className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition cursor-pointer"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">{title}</h2>
        <span
          className={`text-xs px-3 py-1 rounded-full ${
            status === "Open"
              ? "bg-green-100 text-green-600"
              : status === "Closed"
              ? "bg-gray-200 text-gray-600"
              : "bg-yellow-100 text-yellow-600"
          }`}
        >
          {status}
        </span>
      </div>

      <p className="text-sm text-gray-500 mt-2">{description}</p>

      <p
        className={`text-xs font-semibold mt-3 ${
          priority === "High"
            ? "text-red-500"
            : priority === "Medium"
            ? "text-yellow-500"
            : "text-green-500"
        }`}
      >
        {priority} Priority
      </p>

      <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
        <span>{customer}</span>
        <span>{createdAt}</span>
      </div>
    </div>
  );
};

export default Tickets;