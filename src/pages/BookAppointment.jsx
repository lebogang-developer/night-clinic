import { useState, useCallback } from "react";

import {
  CalendarDays,
  ClipboardList,
  CheckCircle2,
  MessageCircle,
  Mail,
} from "lucide-react";

import BookingForm from "../components/booking/BookingForm";
import BookingNotice from "../components/booking/BookingNotice";
import BookingSuccess from "../components/booking/BookingSuccess";
import BookingPageLoader from "../components/booking/BookingPageLoader";

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

function BookAppointment() {
  const [formData, setFormData] = useState(initialForm);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleLoaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleReset = () => {
    setFormData(initialForm);
    setShowSuccess(false);
  };

  return (
    <>
      {/* Full-page entrance loader */}
      {isLoading && <BookingPageLoader onComplete={handleLoaderComplete} />}

      {/* Booking page */}
      <main
        className={`min-h-screen bg-slate-50 pt-32 pb-16 md:pt-36 md:pb-20 transition-opacity duration-500 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Page Heading */}
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-4 inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              <CalendarDays size={16} className="mr-2" />
              Appointment Booking
            </span>

            <h1 className="text-3xl font-bold tracking-tight text-[#0B1F33] sm:text-4xl lg:text-5xl">
              Book an Appointment
            </h1>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Request an appointment with Dr TG Modimoeng. Complete the form
              below and our clinic will contact you to confirm your appointment.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {showSuccess ? (
                <BookingSuccess
                  formData={formData}
                  onBack={() => setShowSuccess(false)}
                  onReset={handleReset}
                />
              ) : (
                <BookingForm
                  formData={formData}
                  setFormData={setFormData}
                  onReview={() => setShowSuccess(true)}
                />
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="rounded-2xl bg-[#0B1F33] p-6 text-white shadow-lg">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20">
                  <ClipboardList size={25} className="text-blue-300" />
                </div>

                <h2 className="text-xl font-bold">Booking Information</h2>

                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Requesting an appointment is simple. Submit your preferred
                  date and time, and our clinic will contact you to confirm
                  availability.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex gap-3">
                    <CheckCircle2
                      className="shrink-0 text-blue-400"
                      size={20}
                    />
                    <p className="text-sm text-slate-300">
                      Complete the appointment request form.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <CheckCircle2
                      className="shrink-0 text-blue-400"
                      size={20}
                    />
                    <p className="text-sm text-slate-300">
                      Send your request via WhatsApp or email.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <CheckCircle2
                      className="shrink-0 text-blue-400"
                      size={20}
                    />
                    <p className="text-sm text-slate-300">
                      Wait for confirmation from the clinic.
                    </p>
                  </div>
                </div>
              </div>

              <BookingNotice />

              {/* Contact Information */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-bold text-[#0B1F33]">
                  Need Assistance?
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Contact the clinic directly if you need help with your
                  appointment request.
                </p>

                <a
                  href="https://wa.me/27813617889"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center gap-3 text-sm font-medium text-slate-700 transition hover:text-green-600"
                >
                  <MessageCircle size={19} className="text-green-600" />
                  081 361 7889
                </a>

                <a
                  href="mailto:modimoengt007@gmail.com"
                  className="mt-4 flex items-center gap-3 break-all text-sm font-medium text-slate-700 transition hover:text-blue-600"
                >
                  <Mail size={19} className="shrink-0 text-blue-600" />
                  modimoengt007@gmail.com
                </a>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}

export default BookAppointment;
