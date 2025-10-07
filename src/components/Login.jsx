// src/components/Login.jsx
import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";

/*
  - Saves chainToken after login (required for access-code verification).
  - If API returns verifyAccessCode: true -> navigate to /verify-access
  - If verifyAccessCode: false and accessToken returned -> save accessToken and user -> go to upcoming
  - Remember Me => store tokens/user in localStorage. Otherwise use sessionStorage.
*/

const loginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

function Login() {
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (values, { setSubmitting, setErrors }) => {
    try {
      const res = await axios.post("https://api.beloz.net/api/auth/login", {
        email: values.email,
        password: values.password,
        platform: "web",
        fcmToken: { deviceId: "dummy-device-id", token: "dummy-fcm-token" },
      });

      const data = res.data;
      console.log("Login Response:", data);

      // Save chainToken (server returns chainToken when verification flow uses chainToken)
      if (rememberMe) {
        localStorage.setItem("chainToken", data.chainToken || "");
      } else {
        sessionStorage.setItem("chainToken", data.chainToken || "");
      }
      console.log("Saved chainToken:", data.chainToken);

      // If access code verification is required, route to verify-access page
      if (data.verifyAccessCode) {
        navigate("/verify-access", { replace: true });
        return;
      }

      // Otherwise, server may give accessToken directly. Save it and user and navigate.
      if (data.accessToken) {
        // Save accessToken & user according to rememberMe
        if (rememberMe) {
          localStorage.setItem("accessToken", data.accessToken);
          if (data.user)
            localStorage.setItem("user", JSON.stringify(data.user));
        } else {
          sessionStorage.setItem("accessToken", data.accessToken);
          if (data.user)
            sessionStorage.setItem("user", JSON.stringify(data.user));
        }
        navigate("/appointments/upcoming", { replace: true });
      } else {
        // No accessToken and no verifyAccessCode -> handle gracefully
        setErrors({
          api: "Login succeeded but no token returned from server.",
        });
      }
    } catch (err) {
      console.error("Login error:", err.response?.data || err);
      setErrors({ api: err.response?.data?.message || "Login failed" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/30 z-50 font-sans">
      <div className="relative bg-white p-8 rounded-lg shadow-md w-96 max-h-screen overflow-y-auto">
        {/* Cross button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
        >
          ✕
        </button>

        <h2 className="text-2xl mb-2 text-center text-gray-800 font-bold">
          Welcome Back
        </h2>
        <p className="text-sm mb-6 text-center text-gray-500">
          Please enter your details to sign in.
        </p>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={loginSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, errors }) => (
            <Form className="flex flex-col gap-4">
              {errors.api && (
                <div className="text-red-500 text-sm text-center">
                  {errors.api}
                </div>
              )}

              <div>
                <label htmlFor="email" className="block mb-1 text-gray-700">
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

              <div>
                <label htmlFor="password" className="block mb-1 text-gray-700">
                  Password
                </label>
                <Field
                  type="password"
                  name="password"
                  id="password"
                  placeholder="Enter your password"
                  className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-sky-200"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4"
                  />
                  Remember Me
                </label>

                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="text-sky-600 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-sky-500 text-white py-2 rounded hover:bg-sky-600 transition-colors"
              >
                {isSubmitting ? "Logging in..." : "Log In"}
              </button>
            </Form>
          )}
        </Formik>

        <div className="mt-4 text-center text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <button
            className="text-sky-600 hover:underline"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
