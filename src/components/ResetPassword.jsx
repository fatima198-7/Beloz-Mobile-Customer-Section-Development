import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../utils/axios";

// Password validation
const passwordSchema = Yup.object().shape({
  newPassword: Yup.string().min(6, "Minimum 6 characters").required("Required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("newPassword"), null], "Passwords must match")
    .required("Required"),
});

function ResetPassword() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleReset = async (values, { setSubmitting, setErrors }) => {
    setLoading(true);
    try {
      const chainToken = localStorage.getItem("chainToken");
      if (!chainToken) {
        alert("Session expired, please try again.");
        navigate("/forgot-password");
        return;
      }

      // ✅ PATCH method with newPassword only
      const response = await axiosInstance.patch(
        "/api/auth/reset-password",
        { newPassword: values.newPassword },
        { headers: { chainToken } }
      );

      alert(response.data?.message || "Password reset successful!");
      localStorage.removeItem("chainToken");
      navigate("/login");
    } catch (error) {
      setErrors({
        newPassword: error.response?.data?.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/30 z-50">
      <div className="relative bg-white p-8 rounded-lg shadow-md w-96">
        <h2 className="text-2xl mb-4 text-center font-bold">Reset Password</h2>

        <Formik
          initialValues={{ newPassword: "", confirmPassword: "" }}
          validationSchema={passwordSchema}
          onSubmit={handleReset}
        >
          {({ isSubmitting }) => (
            <Form className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="newPassword"
                  className="block mb-1 text-gray-700"
                >
                  New Password
                </label>
                <Field
                  type="password"
                  name="newPassword"
                  placeholder="Enter new password"
                  className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-sky-200"
                />
                <ErrorMessage
                  name="newPassword"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block mb-1 text-gray-700"
                >
                  Confirm Password
                </label>
                <Field
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm password"
                  className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-sky-200"
                />
                <ErrorMessage
                  name="confirmPassword"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || loading}
                className="bg-sky-500 text-white py-2 rounded hover:bg-sky-600 transition-colors"
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default ResetPassword;
