import React, { useEffect, useState } from "react";
import { axiosInstance } from "../../utils/axios";

function AppointmentHistory({ refreshFlag }) {
  const [appointments, setAppointments] = useState([]);

  const fetchHistory = async () => {
    try {
      const res = await axiosInstance.post("/api/call/logged-user-history", {
        callStatus: ["completed", "cancelled", "missed-by-interpreter"], // allowed values
        recordPerPage: 10,
        pageNumber: 1,
        sort: { scheduleDate: -1 },
      });
      setAppointments(res.data.calls || []);
    } catch (err) {
      console.error("Error fetching appointments:", err.response?.data || err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [refreshFlag]);

  const handleDeleteHistory = async (appointmentId) => {
    const id = appointmentId || "";
    if (!id) return;
    if (!window.confirm("Do you want to delete history?")) return;

    try {
      await axiosInstance.delete(`/api/call/${id}`);
      alert("Deleted from history!");
      fetchHistory(); // refresh list after delete
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Failed to delete from history.");
    }
  };

  return (
    <div className="mx-10 my-10">
      <h2 className="text-xl font-bold mb-4">Appointment History</h2>
      {appointments.length === 0 ? (
        <p>No past appointments</p>
      ) : (
        <ul className="space-y-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {appointments.map((item, idx) => (
            <li key={idx} className="border p-4 rounded shadow relative h-auto">
              <p>
                <strong>Language:</strong> {item.call.language}
              </p>
              <p>
                <strong>Duration (hours):</strong>{" "}
                {item.call.scheduledDuration / 3600000}
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(item.call.scheduleDate).toLocaleDateString()}
              </p>
              <p>
                <strong>Time:</strong>{" "}
                {new Date(item.call.scheduleDate).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
              <p>
                <strong>Location:</strong> {item.call.facilityName}
              </p>
              <p>
                <strong>Locality:</strong> {item.call.locality}
              </p>
              <p>
                <strong>Preferred Gender:</strong> {item.call.gender}
              </p>
              <p>
                <strong>Requester:</strong> {item.call.callerName}
              </p>
              <p>
                <strong>Skills:</strong> {item.call.skills}
              </p>
              <p>
                <strong>Reference:</strong> {item.call.requestReference}
              </p>
              <p>
                <strong>Comments:</strong> {item.call.instructions}
              </p>
              <p>
                <strong>Status:</strong> {item.call.callStatus}
              </p>

              <button
                onClick={() =>
                  handleDeleteHistory(
                    item.call._id || item.call.id || item.call.callId
                  )
                }
                className="absolute top-2 right-2 bg-red-500 px-2 py-1 rounded text-white hover:bg-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AppointmentHistory;
