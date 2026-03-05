import React, { useState, useEffect } from "react";
import Swal from 'sweetalert2';
import toast from 'react-hot-toast';
import Banner from "../page/Banner";
import Ticket from "../page/Ticket";
import TicketDetail from "../page/TicketDetail";

const Home = () => {
  const [inProgress, setInProgress] = useState(0);
  const [resolved, setResolved] = useState(0);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    fetch("/data.json")
      .then(res => res.json())
      .then(data => setTickets(data));
  }, []);

  const handleTicketClick = (ticket) => {
    Swal.fire({
      title: 'Are you sure?',
      text: `Do you want to process ticket "${ticket.title}"?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, proceed!'
    }).then((result) => {
      if (result.isConfirmed) {
        if (ticket.status === "Open" || ticket.status === "In-Progress") {
          setInProgress(prev => prev + 1);
          Swal.fire('Added!', `"${ticket.title}" is now in progress.`, 'success');
          toast.success(`🔄 "${ticket.title}" added to In Progress`);
        }
        if (ticket.status === "Closed") {
          setResolved(prev => prev + 1);
          Swal.fire('Resolved!', `"${ticket.title}" has been marked as resolved.`, 'success');
          toast.success(`✅ "${ticket.title}" resolved!`);
        }
        setSelectedTicket(ticket);
      }
    });
  };

  return (
    <div className="flex flex-col md:flex-row"> {/* 👈 stack on mobile, row on desktop */}
      {/* Left column */}
      <div className="w-full md:w-1/2 md:pr-4"> {/* full width on mobile, half on desktop with padding */}
        <Banner inProgress={inProgress} resolved={resolved} />
        <Ticket tickets={tickets} handleTicketClick={handleTicketClick} />
      </div>

      {/* Right column */}
      <div className="w-full md:w-1/2 md:pl-4 mt-6 md:mt-0"> {/* margin top on mobile, none on desktop */}
        {selectedTicket ? (
          <TicketDetail ticket={selectedTicket} allTickets={tickets} />
        ) : (
          <p className="text-gray-500 text-center md:text-left">Select a ticket to view details</p>
        )}
      </div>
    </div>
  );
};

export default Home;