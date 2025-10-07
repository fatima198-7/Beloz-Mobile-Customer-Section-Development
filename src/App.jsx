import React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Main from "./components/main";

// Auth Components
import Login from "./components/LogIn";
import SignupForm from "./components/SignupForm";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import AccessCode from "./components/AccessCode";

// Appointment Components
import ScheduleAppointment from "./components/appointments/ScheduleAppointment";
import UpcomingAppointments from "./components/appointments/UpcomingAppointments";
import AppointmentHistory from "./components/appointments/AppointmentHistory";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-access" element={<AccessCode />} />
        <Route
          path="/appointments/schedule"
          element={<ScheduleAppointment />}
        />
        <Route
          path="/appointments/upcoming"
          element={<UpcomingAppointments />}
        />
        <Route path="/appointments/history" element={<AppointmentHistory />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
