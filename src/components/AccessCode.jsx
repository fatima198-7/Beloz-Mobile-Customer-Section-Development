import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../utils/axios";

function AccessCode({ userEmailProp }) {
  const [code, setCode] = useState(["", "", "", "", "", ""]); // 6-digit code
  const [error, setError] = useState("");
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  // Store userEmail if passed from props or login
  useEffect(() => {
    if (userEmailProp) {
      localStorage.setItem("userEmail", userEmailProp);
    }
  }, [userEmailProp]);

  const handleChange = (value, index) => {
    if (/^\d?$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);
      if (value && index < 5) inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = async () => {
    const accessCode = code.join("");
    if (accessCode.length !== 6) {
      setError("Please enter a 6-digit code");
      return;
    }

    try {
      const chainToken =
        localStorage.getItem("chainToken") ||
        sessionStorage.getItem("chainToken");

      if (!chainToken) {
        setError("No chainToken found. Please login again.");
        return;
      }

      const res = await axiosInstance.post(
        "/api/auth/access-code-verification",
        {
          accessCode: parseInt(accessCode, 10),
          fcmToken: { deviceId: "dummy-device-id", token: "dummy-fcm-token" },
        },
        { headers: { chainToken } }
      );

      // Save accessToken & user data
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/appointments/upcoming", { replace: true });
    } catch (err) {
      console.error("Error verifying code:", err);
      setError(
        err.response?.data?.message || "Invalid code, please try again."
      );
    }
  };

  const handleForgotAccessCode = async () => {
    try {
      const email = localStorage.getItem("userEmail");

      if (!email) {
        alert("No email found. Please login first.");
        return;
      }

      const res = await axiosInstance.patch("/api/auth/forget-access-code", {
        email,
      });

      alert(res.data.message || "Access code sent!");

      if (res.data?.chainToken) {
        localStorage.setItem("chainToken", res.data.chainToken);
      }

      // Optional: auto-fill returned access code if API provides
      if (res.data?.accessCode) {
        const newCode = res.data.accessCode
          .toString()
          .padStart(6, "0")
          .split("");
        setCode(newCode);

        setTimeout(handleSubmit, 500);
      }
    } catch (err) {
      console.error("Error retrieving access code:", err);
      alert(err.response?.data?.message || "Failed to retrieve access code");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/30 z-50">
      <div className="relative bg-white p-8 rounded-lg shadow-md w-96 text-center">
        <button
          onClick={() => navigate("/login")}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold mb-2">Enter Access Code</h2>
        <p className="text-gray-500 mb-4">
          Please enter the 6-digit access code assigned to you
        </p>

        <div className="flex justify-center gap-3 mb-4">
          {code.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputRefs.current[i] = el)}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target.value, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className="w-12 h-12 text-center border rounded-lg text-xl focus:ring-2 focus:ring-sky-400"
            />
          ))}
        </div>

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <button
          onClick={handleSubmit}
          className="bg-sky-500 text-white w-full py-2 rounded hover:bg-sky-600"
        >
          Continue
        </button>

        <button
          onClick={handleForgotAccessCode}
          className="mt-3 text-sm text-sky-600 hover:underline"
        >
          Forget Access Code?
        </button>
      </div>
    </div>
  );
}

export default AccessCode;
