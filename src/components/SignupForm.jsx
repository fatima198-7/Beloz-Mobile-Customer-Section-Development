import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { axiosInstance } from "../utils/axios";
import { useNavigate } from "react-router-dom";

// Validation Schema
const signupSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  state: Yup.string().required("State is required"),
  city: Yup.string().required("City is required"),
  phone: Yup.string()
    .matches(
      /^\+\d{9,15}$/,
      "Phone number must start with + and be 10-15 digits"
    )
    .required("Phone number is required"),
  enterprise: Yup.string().required("Enterprise is required"),
  faculty: Yup.string().required("Faculty is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is required"),
});

function SignupForm() {
  const navigate = useNavigate();

  const handleSubmit = async (values, { setSubmitting, setErrors }) => {
    try {
      const [firstName, ...rest] = values.name.split(" ");
      const lastName = rest.join(" ") || "";

      const payload = {
        firstName,
        lastName,
        email: values.email,
        state: values.state,
        city: values.city,
        phone: [values.phone],
        enterprise: values.enterprise,
        facility: [values.faculty],
        password: values.password,
        role: "mobile-customer",
        csrManager: true,
        allowedForCalls: true,
        gender: "male",
        language: ["english"],
        extension: 0,
        interpretingSkills: [],
        sessionSkills: [],
        languageGroup: [],
      };

      const response = await axiosInstance.post("/api/auth/signup", payload);
      const userName = response.data.user?.name || values.name;
      localStorage.setItem("token", response.data.chainToken);
      localStorage.setItem("userName", userName);

      alert(response.data.message || "Signup successful");
      navigate("/login");
    } catch (error) {
      setErrors({ api: error.response?.data?.message || "Signup failed" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/30 z-50 font-sans">
      <div className="relative bg-white p-8 rounded-lg shadow-md w-96 max-h-screen overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
        >
          ✕
        </button>

        <h2 className="text-2xl mb-2 text-center text-gray-800 font-bold">
          Create Account
        </h2>
        <p className="text-sm mb-6 text-center text-gray-500">
          Get started in just a few simple steps.
        </p>

        {/* Formik */}
        <Formik
          initialValues={{
            name: "",
            email: "",
            state: "",
            city: "",
            phone: "",
            enterprise: "",
            faculty: "",
            password: "",
            confirmPassword: "",
          }}
          validationSchema={signupSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, errors }) => (
            <Form className="grid grid-cols-2 gap-4">
              {/* API Error */}
              {errors.api && (
                <div className="col-span-2 text-red-500 text-sm text-center mb-2">
                  {errors.api}
                </div>
              )}

              {/* Name */}
              <div className="col-span-2">
                <label className="block mb-1 text-gray-700">Name</label>
                <Field
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  className="w-full border rounded px-3 py-2"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block mb-1 text-gray-700">Email</label>
                <Field
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  className="w-full border rounded px-3 py-2"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* State */}
              <div>
                <label className="block mb-1 text-gray-700">State</label>
                <Field
                  type="text"
                  name="state"
                  placeholder="Enter state"
                  className="w-full border rounded px-3 py-2"
                />
                <ErrorMessage
                  name="state"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* City */}
              <div>
                <label className="block mb-1 text-gray-700">City</label>
                <Field
                  type="text"
                  name="city"
                  placeholder="Enter city"
                  className="w-full border rounded px-3 py-2"
                />
                <ErrorMessage
                  name="city"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block mb-1 text-gray-700">Phone</label>
                <Field
                  type="text"
                  name="phone"
                  placeholder="Enter phone number"
                  className="w-full border rounded px-3 py-2"
                />
                <ErrorMessage
                  name="phone"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Enterprise */}
              <div>
                <label className="block mb-1 text-gray-700">Enterprise</label>
                <Field
                  type="text"
                  name="enterprise"
                  placeholder="Enter enterprise"
                  className="w-full border rounded px-3 py-2"
                />
                <ErrorMessage
                  name="enterprise"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Faculty */}
              <div>
                <label className="block mb-1 text-gray-700">Faculty</label>
                <Field
                  as="select"
                  name="faculty"
                  className="w-full border rounded px-3 py-2"
                >
                  <option value="">Select faculty</option>
                  <option value="science">Science</option>
                  <option value="arts">Arts</option>
                  <option value="commerce">Commerce</option>
                </Field>
                <ErrorMessage
                  name="faculty"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block mb-1 text-gray-700">Password</label>
                <Field
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  className="w-full border rounded px-3 py-2"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block mb-1 text-gray-700">
                  Confirm Password
                </label>
                <Field
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm password"
                  className="w-full border rounded px-3 py-2"
                />
                <ErrorMessage
                  name="confirmPassword"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Submit Button */}
              <div className="col-span-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-sky-500 text-white py-2 rounded hover:bg-sky-600 transition-colors"
                >
                  {isSubmitting ? "Signing up..." : "Sign Up"}
                </button>
              </div>
            </Form>
          )}
        </Formik>

        <div className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <button
            className="text-sky-600 hover:underline"
            onClick={() => navigate("/login")}
          >
            Log In
          </button>
        </div>
      </div>
    </div>
  );
}

export default SignupForm;
