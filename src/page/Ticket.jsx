import React from "react";
import Tickets from "./Tickets";

const Ticket = ({ tickets, handleTicketClick }) => {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-semibold text-purple-600">
        Customer Tickets
      </h1>
      <p className="text-gray-500 mt-2">
        Select a ticket to start working on it
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {tickets.map((item) => (
          <Tickets
            key={item.id}
            item={item}
            handleTicketClick={handleTicketClick}
          />
        ))}
      </div>
    </div>
  );
};

export default Ticket;
