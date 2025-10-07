import React, { useEffect, useState } from "react";
import { axiosInstance } from "../../utils/axios";
import ScheduleAppointment from "./ScheduleAppointment";

function UpcomingAppointments({ refreshFlag, setRefreshFlag }) {
  const [appointments, setAppointments] = useState([]);
  const [editingAppointment, setEditingAppointment] = useState(null);

  const fetchAppointments = async () => {
    try {
      const res = await axiosInstance.post("/api/call/logged-user-history", {
        callStatus: ["created", "accepted"], // upcoming
        recordPerPage: 10,
        pageNumber: 1,
        sort: { scheduleDate: -1 },
      });
      setAppointments(res.data.calls || []);
    } catch (err) {
      console.error("Fetch failed:", err);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [refreshFlag]);

  const handleCancel = async (appointment) => {
    const appointmentId =
      appointment._id || appointment.id || appointment.callId;
    if (!appointmentId) {
      alert("Appointment ID not found!");
      return;
    }

    if (!window.confirm("Do you want to cancel appointment?")) return;

    try {
      await axiosInstance.patch(
        `/api/call/cancel-schedule-call/${appointmentId}`,
        {
          reason: "Cancelled by user",
          callStatus: "cancelled",
        }
      );
      alert("Appointment cancelled!");
      setRefreshFlag((prev) => !prev); // refresh both upcoming & history
    } catch (err) {
      console.error("Cancel failed:", err.response?.data || err);
      alert("Failed to cancel appointment.");
    }
  };

  return (
    <div className="m-10">
      <h2 className="text-3xl font-bold mb-4 text-[#588CD8]">
        Upcoming Appointments
      </h2>
      {appointments.length === 0 ? (
        <p>No upcoming appointments</p>
      ) : (
        <ul className="space-y-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {appointments.map((item, idx) => (
            <li
              key={idx}
              className="border p-4 rounded shadow relative hover:bg-gray-50 h-full grid grid-cols-1 gap-2"
            >
              <div>
                <strong>Language:</strong>
                <p>{item.call.language}</p>
              </div>
              <div>
                <strong>Duration (hours):</strong>
                <p>{item.call.scheduledDuration / 3600000}</p>
              </div>
              <div>
                <strong>Date:</strong>
                <p>{new Date(item.call.scheduleDate).toLocaleDateString()}</p>
              </div>
              <div>
                <strong>Time:</strong>
                <p>
                  {new Date(item.call.scheduleDate).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              <div>
                <strong>Location:</strong>
                <p>{item.call.facilityName}</p>
              </div>
              <div>
                <strong>Locality:</strong>
                <p>{item.call.locality}</p>
              </div>
              <div>
                <strong>Preferred Gender:</strong>
                <p>{item.call.gender}</p>
              </div>
              <div>
                <strong>Requester:</strong>
                <p>{item.call.callerName}</p>
              </div>
              <div>
                <strong>Skills:</strong>
                <p>{item.call.skills}</p>
              </div>
              <div>
                <strong>Reference:</strong>
                <p>{item.call.requestReference}</p>
              </div>
              <div>
                <strong>Comments:</strong>
                <p>{item.call.instructions}</p>
              </div>

              <div className="absolute top-2 right-2 flex gap-2">
                <button
                  onClick={() => setEditingAppointment(item.call)}
                  className="px-2 py-1 rounded text-white hover:bg-yellow-500"
                >
                  📝
                </button>
                <button
                  onClick={() => handleCancel(item.call)}
                  className="px-2 py-1 rounded text-black hover:text-white hover:bg-red-600"
                >
                  ✘
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editingAppointment && (
        <ScheduleAppointment
          appointment={editingAppointment}
          onClose={() => {
            setEditingAppointment(null);
            setRefreshFlag((prev) => !prev); // refresh after edit
          }}
        />
      )}
    </div>
  );
}

export default UpcomingAppointments;
