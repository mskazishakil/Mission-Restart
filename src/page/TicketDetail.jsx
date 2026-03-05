import React from "react";

const TicketDetail = ({ ticket, allTickets }) => {
  const inProgressTickets = allTickets.filter(t => t.status === "In-Progress");
  const resolvedTickets = allTickets.filter(t => t.status === "Closed");

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      {/* Success message for selected ticket */}
      <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
        <p className="text-green-700 font-medium">
          Ticket "{ticket.title}" completed successfully!
        </p>
      </div>

      {/* Selected ticket details */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">{ticket.title}</h2>
        <p className="text-gray-600 mb-4">{ticket.description}</p>
        <div className="text-sm text-gray-500">
          <span className="font-semibold">Customer:</span> {ticket.customer} · {ticket.createdAt}
        </div>
      </div>

      {/* Task Status (In-Progress) */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4">
          Task Status ({inProgressTickets.length})
        </h3>
        <div className="space-y-4">
          {inProgressTickets.map(t => (
            <div key={t.id} className="bg-gray-50 p-4 rounded-lg border">
              <p className="font-medium">{t.title}</p>
              <p className="text-sm text-gray-600">
                {t.customer} · {t.createdAt}
              </p>
              <div className="mt-2">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-purple-600 h-2 rounded-full"
                    style={{ width: "65%" }} // static as in screenshot
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">Progress 65%</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resolved (Closed) */}
      {resolvedTickets.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Resolved ({resolvedTickets.length})
          </h3>
          <div className="space-y-4">
            {resolvedTickets.map(t => (
              <div key={t.id} className="bg-gray-50 p-4 rounded-lg border">
                <p className="font-medium">{t.title}</p>
                <p className="text-sm text-gray-600">
                  {t.customer} · Completed
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketDetail;