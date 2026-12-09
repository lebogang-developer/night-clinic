import { useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, User, Info } from "lucide-react";

const services = [
  "Chronic Illnesses",
  "Acute Illnesses",
  "Mother & Child Healthcare",
  "Health Screening",
  "STI Screening & Treatment",
  "Contraceptives",
  "Specialist Referrals",
  "Other Health Allied Referrals",
  "Pain Management Injections",
  "Medical Forms",
  "Other",
];

function BookingForm({ formData, setFormData, onReview }) {
  const [reviewing, setReviewing] = useState(false);

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-ZA", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "";

    const [hours, minutes] = time.split(":");
    const date = new Date();

    date.setHours(Number(hours), Number(minutes));

    return date.toLocaleTimeString("en-ZA", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setReviewing(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      {!reviewing ? (
        <>
          {/* Progress */}
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
              1
            </div>

            <div className="h-1 flex-1 rounded-full bg-slate-200">
              <div className="h-full w-1/2 rounded-full bg-blue-600" />
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-500">
              2
            </div>

            <span className="text-sm text-slate-500">Review</span>
          </div>

          <h2 className="text-2xl font-bold text-[#0B1F33]">
            Appointment Details
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Please provide your information and preferred appointment date.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            {/* Personal Information */}
            <div>
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-[#0B1F33]">
                <User size={19} className="text-blue-600" />
                Personal Information
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Cellphone / WhatsApp *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 081 234 5678"
                    autoComplete="tel"
                    required
                    pattern="[0-9+\s()-]{9,20}"
                    title="Please enter a valid phone number."
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100" />

            {/* Appointment Information */}
            <div>
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-[#0B1F33]">
                <CalendarDays size={19} className="text-blue-600" />
                Preferred Appointment
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Select a Service *
                  </label>

                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">Choose a service</option>

                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Preferred Date *
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={minDate}
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Preferred Time *
                  </label>

                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            {/* Additional Message */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Additional Message (Optional)
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                maxLength={500}
                placeholder="Any additional information for the clinic..."
                className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <p className="mt-2 text-xs text-slate-400">
                Please do not include sensitive medical information.
              </p>
            </div>

            <BookingInlineNotice />

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              Review Appointment
              <ArrowRight size={19} />
            </button>
          </form>
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={() => setReviewing(false)}
            className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Edit Details
          </button>

          <h2 className="text-2xl font-bold text-[#0B1F33]">
            Review Your Request
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Please check that your information is correct.
          </p>

          <div className="mt-8 space-y-6">
            <div className="rounded-xl bg-slate-50 p-5">
              <h3 className="mb-4 font-semibold text-[#0B1F33]">
                Patient Information
              </h3>

              <div className="space-y-3 text-sm">
                <p>
                  <span className="text-slate-500">Name:</span>{" "}
                  <strong>{formData.fullName}</strong>
                </p>
                <p>
                  <span className="text-slate-500">Phone:</span>{" "}
                  <strong>{formData.phone}</strong>
                </p>
                <p>
                  <span className="text-slate-500">Email:</span>{" "}
                  <strong>{formData.email}</strong>
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <h3 className="mb-4 font-semibold text-[#0B1F33]">
                Appointment Information
              </h3>

              <div className="space-y-3 text-sm">
                <p>
                  <span className="text-slate-500">Service:</span>{" "}
                  <strong>{formData.service}</strong>
                </p>
                <p>
                  <span className="text-slate-500">Date:</span>{" "}
                  <strong>{formatDate(formData.date)}</strong>
                </p>
                <p>
                  <span className="text-slate-500">Time:</span>{" "}
                  <strong>{formatTime(formData.time)}</strong>
                </p>
                <p>
                  <span className="text-slate-500">Message:</span>{" "}
                  <strong>{formData.message || "None"}</strong>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onReview}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              Continue to Send Request
              <ArrowRight size={19} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function BookingInlineNotice() {
  return (
    <div className="flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
      <Info size={20} className="mt-0.5 shrink-0 text-blue-600" />

      <p className="text-sm leading-6 text-blue-900">
        Your selected date and time are preferences, not a confirmed booking.
        The clinic will contact you to confirm availability.
      </p>
    </div>
  );
}

export default BookingForm;
