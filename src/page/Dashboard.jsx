import React, { useState } from "react";
import Banner from "./Banner";
import Ticket from "./Ticket";
import TicketDetail from "./TicketDetail";   // you'll create this

const Dashboard = () => {
  const [inProgressCount, setInProgressCount] = useState(0);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const handleTicketClick = (ticket) => {
    // Optional: count only In-Progress clicks
    if (ticket.status === "In-Progress") {
      setInProgressCount(prev => prev + 1);
    }
    setSelectedTicket(ticket);
  };

  return (
    <div className="flex">
      {/* Left column – ticket list */}
      <div className="w-1/2">
        <Banner count={inProgressCount} />
        <Ticket handleTicketClick={handleTicketClick} />
      </div>

      {/* Right column – ticket details */}
      <div className="w-1/2 p-4">
        {selectedTicket ? (
          <TicketDetail ticket={selectedTicket} />
        ) : (
          <p className="text-gray-500">Select a ticket to view details</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;