import React, { useState, useRef } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../utils/axios";

// Email validation schema
const emailSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
});

function ForgotPassword() {
  const [step, setStep] = useState("email"); // email | otp
  const [userEmail, setUserEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]); // 4-digit OTP
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  // Step 1: Request OTP
  const handleEmailSubmit = async (values, { setSubmitting, setErrors }) => {
    try {
      const res = await axiosInstance.post(
        "/api/auth/request-forget-password",
        {
          email: values.email,
          platform: "web",
        }
      );

      alert(res.data.message || "OTP sent to your email!");

      // Save chainToken for OTP verification
      if (res.data?.chainToken) {
        localStorage.setItem("chainToken", res.data.chainToken);
      }

      setUserEmail(values.email);
      setStep("otp");
    } catch (err) {
      setErrors({
        email: err.response?.data?.message || "Something went wrong",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // OTP input change
  const handleOtpChange = (e, index) => {
    let value = e.target.value.replace(/\D/, ""); // only digit
    if (value.length > 1) value = value.slice(0, 1);
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) inputRefs.current[index + 1].focus();
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // Step 2: Verify OTP
  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    const otpString = otp.join("");

    if (otpString.length !== 4) {
      alert("Please enter 4-digit OTP");
      return;
    }

    try {
      const chainToken = localStorage.getItem("chainToken");
      if (!chainToken) {
        alert("No chainToken found. Please request OTP again.");
        setStep("email");
        return;
      }

      const res = await axiosInstance.post(
        "/api/auth/otp-verification",
        { otp: Number(otpString) },
        { headers: { chainToken } }
      );

      console.log("✅ OTP Verify Response:", res.data);

      if (res.data?.message?.toLowerCase().includes("verified")) {
        alert("OTP verified successfully!");
        navigate("/reset-password");
      } else {
        alert(res.data?.message || "Invalid OTP");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Invalid OTP");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/30 z-50">
      <div className="relative bg-white p-8 rounded-lg shadow-md w-96">
        {/* Close button */}
        <button
          onClick={() => navigate("/login")}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
        >
          ✕
        </button>

        {/* Step 1: Email */}
        {step === "email" && (
          <>
            <h2 className="text-2xl mb-2 text-center text-gray-800 font-bold">
              Forgot Password
            </h2>
            <p className="text-sm mb-6 text-center text-gray-500">
              Enter your registered email to continue.
            </p>

            <Formik
              initialValues={{ email: "" }}
              validationSchema={emailSchema}
              onSubmit={handleEmailSubmit}
            >
              {({ isSubmitting }) => (
                <Form className="flex flex-col gap-4">
                  <div>
                    <label className="block mb-1 text-gray-700" htmlFor="email">
                      Email
                    </label>
                    <Field
                      type="email"
                      name="email"
                      id="email"
                      placeholder="Enter your email"
                      className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-sky-200"
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-sky-500 text-white py-2 rounded hover:bg-sky-600 transition-colors"
                  >
                    {isSubmitting ? "Sending..." : "Continue"}
                  </button>
                </Form>
              )}
            </Formik>
          </>
        )}

        {/* Step 2: OTP */}
        {step === "otp" && (
          <>
            <h2 className="text-2xl mb-2 text-center text-gray-800 font-bold">
              Enter OTP
            </h2>
            <p className="text-sm mb-6 text-center text-gray-500">
              We sent a 4-digit code to <b>{userEmail}</b>
            </p>

            <form
              onSubmit={handleOtpSubmit}
              className="flex flex-col items-center gap-4"
            >
              <div className="flex gap-2">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength={1}
                    value={digit}
                    ref={(el) => (inputRefs.current[index] = el)}
                    onChange={(e) => handleOtpChange(e, index)}
                    onKeyDown={(e) => handleOtpKeyDown(e, index)}
                    className="w-12 h-12 text-center border rounded focus:outline-none focus:ring focus:ring-sky-200 text-xl"
                  />
                ))}
              </div>

              <button
                type="submit"
                className="bg-sky-500 text-white py-2 px-4 rounded hover:bg-sky-600 transition-colors"
              >
                Verify OTP
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
