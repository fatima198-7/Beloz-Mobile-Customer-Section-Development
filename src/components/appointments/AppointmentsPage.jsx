import React, { useState } from "react";
import UpcomingAppointments from "./UpcomingAppointments";
import AppointmentHistory from "./AppointmentHistory";

function AppointmentsPage() {
  const [refreshFlag, setRefreshFlag] = useState(false); // triggers refresh for both lists

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Appointments</h1>

      {/* Upcoming Appointments */}
      <UpcomingAppointments
        refreshFlag={refreshFlag}
        setRefreshFlag={setRefreshFlag}
      />

      {/* Appointment History */}
      <AppointmentHistory refreshFlag={refreshFlag} />
    </div>
  );
}

export default AppointmentsPage;
