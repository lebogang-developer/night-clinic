import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  // Mail,
  MessageCircle,
  User,
  Phone,
  ClipboardList,
} from "lucide-react";

const WHATSAPP_NUMBER = "27813617889";
// const CLINIC_EMAIL = "modimoengt007@gmail.com";

const BookingSuccess = ({ formData, onBack }) => {
  const appointmentDate = formData.date
    ? new Date(`${formData.date}T00:00:00`).toLocaleDateString("en-ZA", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Not provided";

  const appointmentTime = formData.time || "Not provided";

  const message = `
Hello Dr TG Modimoeng,

I would like to request an appointment at Dr TG Modimoeng Night Clinic.

PATIENT DETAILS
Name: ${formData.fullName}
Phone: ${formData.phone}
Email: ${formData.email}

APPOINTMENT DETAILS
Service: ${formData.service}
Preferred Date: ${appointmentDate}
Preferred Time: ${appointmentTime}

Additional Message:
${formData.message?.trim() || "None"}

Please contact me to confirm the appointment.

Thank you.
  `.trim();

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message,
  )}`;

  // const emailSubject = encodeURIComponent(
  //   "Appointment Request - Dr TG Modimoeng Night Clinic",
  // );

  // const emailBody = encodeURIComponent(message);

  // const emailLink = `mailto:${CLINIC_EMAIL}?subject=${emailSubject}&body=${emailBody}`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      {/* Success heading */}
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-9 w-9 text-green-600" />
        </div>

        <h2 className="text-2xl font-bold text-slate-900">
          Your Request Is Ready!
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-600">
          Your appointment details are ready. Send via WhatsApp to
          send your request to the clinic.
        </p>
      </div>

      {/* Appointment summary */}
      <div className="mb-8 rounded-xl bg-slate-50 p-5">
        <h3 className="mb-4 font-semibold text-slate-900">
          Appointment Summary
        </h3>

        <div className="space-y-4 text-sm">
          <div className="flex items-start gap-3">
            <User className="mt-0.5 h-5 w-5 text-blue-600" />
            <div>
              <p className="text-slate-500">Patient</p>
              <p className="font-medium text-slate-900">{formData.fullName}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-5 w-5 text-blue-600" />
            <div>
              <p className="text-slate-500">Contact Number</p>
              <p className="font-medium text-slate-900">{formData.phone}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ClipboardList className="mt-0.5 h-5 w-5 text-blue-600" />
            <div>
              <p className="text-slate-500">Service</p>
              <p className="font-medium text-slate-900">{formData.service}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CalendarDays className="mt-0.5 h-5 w-5 text-blue-600" />
            <div>
              <p className="text-slate-500">Preferred Date</p>
              <p className="font-medium text-slate-900">{appointmentDate}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 text-blue-600" />
            <div>
              <p className="text-slate-500">Preferred Time</p>
              <p className="font-medium text-slate-900">{appointmentTime}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Send request options */}
      <div className="space-y-3">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-green-600 px-5 py-4 font-semibold text-white transition hover:bg-green-700"
        >
          <MessageCircle className="h-5 w-5" />
          Send via WhatsApp
        </a>

        {/* <a
          href={emailLink}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-blue-600 bg-white px-5 py-4 font-semibold text-blue-700 transition hover:bg-blue-50"
        >
          <Mail className="h-5 w-5" />
          Send via Email
        </a> */}
      </div>

      {/* Important notice */}
      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm leading-6 text-amber-900">
          <strong>Important:</strong> Selecting WhatsApp or email opens a
          pre-filled message. You must press Send in that application to submit
          your request. Your appointment is not confirmed until the clinic
          contacts you.
        </p>
      </div>

      {/* Back button */}
      <button
        type="button"
        onClick={onBack}
        className="mt-6 flex w-full items-center justify-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Go Back
      </button>
    </div>
  );
};

export default BookingSuccess;
