import { Info, Clock } from "lucide-react";

function BookingNotice() {
  return (
    <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
      <div className="flex items-center gap-3">
        <Clock size={22} className="text-blue-600" />

        <h3 className="font-semibold text-[#0B1F33]">
          Important Booking Information
        </h3>
      </div>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        All appointment requests are subject to availability and manual
        confirmation by Dr TG Modimoeng or the clinic.
      </p>

      <div className="mt-4 flex gap-3 rounded-xl border border-blue-200 bg-white p-4">
        <Info size={19} className="mt-0.5 shrink-0 text-blue-600" />

        <p className="text-sm leading-6 text-slate-600">
          Submitting an appointment request does not guarantee an appointment.
          Please wait for confirmation from the clinic before visiting.
        </p>
      </div>
    </div>
  );
}

export default BookingNotice;
