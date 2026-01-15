// import { submitRSVP } from "@/app/actions/rsvp";

import { submitRSVP } from "@/app/actions";

export default function Form() {
  return (
    <form
      action={submitRSVP}
      className="flex w-full max-w-3xl flex-col gap-4 sm:flex-row"
    >
      {/* Email Input */}
      <div className="relative flex-1">
        <input
          type="email"
          name="email"
          required
          placeholder="Enter your work email to confirm your attendance"
          className="w-full rounded-lg border border-gray-300 py-4 pl-4 pr-4 text-sm text-black focus:border-[#f2a93b] focus:outline-none"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="rounded-lg bg-[#f2a93b] px-10 py-4 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#e0962d]"
      >
        RSVP Now
      </button>
    </form>
  );
}
// Form.tsx
// import { submitRSVP } from "@/app/actions/rsvp";

// export default function Form() {
//   return (
//     <form
//       action={submitRSVP} // Server Action
//       className="flex w-full max-w-3xl flex-col gap-4 sm:flex-row"
//     >
//       <input
//         type="email"
//         name="email"
//         required
//         placeholder="Enter your work email"
//         className="w-full rounded-lg border border-gray-300 py-4 px-4"
//       />
//       <button
//         type="submit"
//         className="rounded-lg bg-[#f2a93b] px-10 py-4 text-sm font-bold text-white"
//       >
//         RSVP Now
//       </button>
//     </form>
//   );
// }
// import { submitRSVP } from "@/app/actions/rsvp";

// export default function Form() {
//   return (
//     <form
//       action={submitRSVP} // Server Action
//       className="flex w-full max-w-3xl flex-col gap-4 sm:flex-row"
//     >
//       <input
//         type="email"
//         name="email"
//         required
//         placeholder="Enter your work email"
//         className="w-full rounded-lg border border-gray-300 py-4 px-4"
//       />
//       <button
//         type="submit"
//         className="rounded-lg bg-[#f2a93b] px-10 py-4 text-white font-bold"
//       >
//         RSVP Now
//       </button>
//     </form>
//   );
// }
