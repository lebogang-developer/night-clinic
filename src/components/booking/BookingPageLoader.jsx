import { useEffect } from "react";
import { Stethoscope } from "lucide-react";

const BookingPageLoader = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 700);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-200">
        <Stethoscope className="h-8 w-8 text-white" />
      </div>

      <h2 className="mt-5 text-xl font-bold text-slate-900">Dr TG Modimoeng</h2>

      <p className="mt-1 text-sm text-slate-500">Night Clinic</p>

      <div className="mt-7 h-1 w-32 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-blue-600" />
      </div>

      <p className="mt-3 text-xs text-slate-400">
        Preparing your appointment page...
      </p>
    </div>
  );
};

export default BookingPageLoader;
