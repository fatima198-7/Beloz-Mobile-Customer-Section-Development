import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../../utils/axios";

// Validation schema (duration in hours)
const appointmentSchema = Yup.object().shape({
  language: Yup.string().required("Language is required"),
  duration: Yup.number()
    .min(2, "Scheduled Duration must be at least 2 hours") // ✅ min 2 hours
    .required("Duration is required"),
  date: Yup.string().required("Date is required"),
  time: Yup.string().required("Time is required"),
  location: Yup.string().required("Location is required"),
  gender: Yup.string().required("Preferred gender is required"),
  requester: Yup.string().required("Requester name is required"),
  skills: Yup.string().required("Skills are required"),
  reference: Yup.string(),
  comments: Yup.string(),
});

function ScheduleAppointment() {
  const navigate = useNavigate();

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      const isoDate = new Date(`${values.date}T${values.time}`).toISOString();

      const payload = {
        callSource: "mobile",
        language: values.language,
        session: "audio",
        gender: values.gender,
        skills: values.skills,
        emergency: false,
        enterprise: "Test Enterprise",
        uniqueId: Date.now().toString(),
        contactPerson: values.requester,
        accessCode: 123456,
        facilityName: values.location,
        callerName: values.requester,
        patientFirstName: "N/A",
        patientLastName: "N/A",
        patientMRN: "N/A",
        provider: "N/A",
        department: "N/A",
        scheduledDuration: values.duration * 60 * 60 * 1000, // convert hours → ms
        scheduleDate: isoDate,
        locality: values.location,
        location: { type: "Point", coordinates: [0, 0] },
        instructions: values.comments,
        requestReference: values.reference,
      };

      const response = await axiosInstance.post("/api/call/create", payload);
      console.log("Scheduled Response:", response.data);

      alert("Appointment scheduled successfully!");
      resetForm();
      navigate("/appointments/upcoming");
    } catch (error) {
      console.error(
        "Error scheduling appointment:",
        error.response?.data || error
      );
      alert(
        "Failed to schedule appointment. Please check language and duration."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
      <div className="bg-white p-6 rounded-lg w-full max-w-2xl max-h-screen overflow-y-auto relative">
        {/* Close button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
        >
          ✕
        </button>

        <h2 className="text-2xl mb-2 font-bold text-center">
          Schedule Appointment
        </h2>

        <Formik
          initialValues={{
            language: "",
            duration: 2, // default 2 hours
            date: "",
            time: "",
            location: "",
            gender: "",
            requester: "",
            skills: "",
            reference: "",
            comments: "",
          }}
          validationSchema={appointmentSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Language */}
              <div>
                <label>Language</label>
                <Field
                  as="select"
                  name="language"
                  className="w-full border px-2 py-1 rounded"
                >
                  <option value="">Select Language</option>
                  <option value="Amharic">Amharic</option>
                  <option value="Swahili">Swahili</option>
                  <option value="Kinyarwanda">Kinyarwanda</option>
                  <option value="Somali">Somali</option>
                  <option value="Arabic">Arabic</option>
                  <option value="Lingala">Lingala</option>
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                  <option value="Urdu">Urdu</option>
                </Field>
                <ErrorMessage
                  name="language"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Duration in hours */}
              <div>
                <label>Duration (hours)</label>
                <Field
                  name="duration"
                  type="number"
                  className="w-full border px-2 py-1 rounded"
                  placeholder="Enter duration in hours"
                  min={2}
                />
                <ErrorMessage
                  name="duration"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Date */}
              <div>
                <label>Date</label>
                <Field
                  name="date"
                  type="date"
                  className="w-full border px-2 py-1 rounded"
                />
                <ErrorMessage
                  name="date"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Time */}
              <div>
                <label>Time</label>
                <Field
                  name="time"
                  type="time"
                  className="w-full border px-2 py-1 rounded"
                />
                <ErrorMessage
                  name="time"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Location */}
              <div>
                <label>Location</label>
                <Field
                  name="location"
                  type="text"
                  className="w-full border px-2 py-1 rounded"
                  placeholder="UTAH City Center"
                />
                <ErrorMessage
                  name="location"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Preferred Gender */}
              <div>
                <label>Preferred Gender</label>
                <Field
                  as="select"
                  name="gender"
                  className="w-full border px-2 py-1 rounded"
                >
                  <option value="">Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="any">Any</option>
                </Field>
                <ErrorMessage
                  name="gender"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Requester */}
              <div>
                <label>Requester</label>
                <Field
                  name="requester"
                  type="text"
                  className="w-full border px-2 py-1 rounded"
                  placeholder="Faddy"
                />
                <ErrorMessage
                  name="requester"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Skills */}
              <div>
                <label>Skills</label>
                <Field
                  name="skills"
                  type="text"
                  className="w-full border px-2 py-1 rounded"
                />
                <ErrorMessage
                  name="skills"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Reference */}
              <div>
                <label>Reference</label>
                <Field
                  name="reference"
                  type="text"
                  className="w-full border px-2 py-1 rounded"
                  placeholder="Reference"
                />
              </div>

              {/* Comments */}
              <div className="sm:col-span-2">
                <label>Comments</label>
                <Field
                  as="textarea"
                  name="comments"
                  className="w-full border px-2 py-1 rounded"
                  placeholder="Write any instruction related to the appointment"
                />
              </div>

              {/* Buttons */}
              <div className="sm:col-span-2 flex gap-4 mt-4">
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="bg-gray-200 w-1/2 py-2 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-sky-500 text-white w-1/2 py-2 rounded"
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default ScheduleAppointment;
