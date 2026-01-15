// import { submitRSVP } from "@/app/actions/rsvp";

// export default function InfoBar() {
//   return (
//     <section className="bg-white py-20 h-[100vh]">
//       <div className="max-w-5xl mx-auto ">
//         {/* <p className="text-base sm:text-lg leading-7 text-black">
//           You may RSVP by emailing{" "}
//           <a
//             href="mailto:siham.aba@simplilearn.net"
//             className="font-semibold underline"
//           >
//             siham.aba@simplilearn.net
//           </a>{" "}
//           or by clicking the button below to send your confirmation.
//         </p>

        
//         <div className="mt-6 flex justify-center sm:justify-start">
//           <button className="bg-[#F5AB40E5] hover:bg-[#F5AB40] text-white font-semibold px-8 py-3 rounded-md transition-colors">
//             SEND RSVP EMAIL
//           </button>
//         </div>  */}
//         <div className="space-y-6 pb-4">
//           <div className="flex w-full max-w-4xl flex-col gap-6 sm:flex-row">
//             {/* Email Input */}
//             <div className="relative flex-1">
//               <span className="absolute inset-y-0 left-4 flex items-center text-gray-400">
//                 {/* Email Icon (SVG – no extra library) */}
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   className="h-5 w-5"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={1.5}
//                     d="M21.75 6.75v10.5A2.25 2.25 0 0119.5 19.5h-15A2.25 2.25 0 012.25 17.25V6.75M21.75 6.75A2.25 2.25 0 0019.5 4.5h-15A2.25 2.25 0 002.25 6.75M21.75 6.75l-9.75 6-9.75-6"
//                   />
//                 </svg>
//               </span>

//               <input
//                 type="email"
//                 placeholder="Enter your work email to confirm your attendance"
//                 className="w-full rounded-lg border border-gray-300 py-4 pl-12 pr-4 text-sm focus:border-[#f2a93b] focus:outline-none"
//               />
//             </div>

//             {/* RSVP Button */}
//             <button
//               type="button"
//               className="rounded-lg bg-[#f2a93b] px-10 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e0962d]"
//             >
//               RSVP Now
//             </button>
//           </div>
//         </div>

//         {/* Divider spacing */}
//         <div className="mt-8" />

//         {/* Body text */}
//         <p className="text-base sm:text-xl leading-7 text-black">
//           AI is accelerating change across every operational layer. Roles are
//           shifting. Leadership models are collapsing and reforming. Frontline
//           and mid-level managers will soon lead teams of people and intelligent
//           agents.
//         </p>
//         <p className="text-base sm:text-xl leading-7 text-black mt-10 mb-8">
//           But even the most advanced enterprises are asking the same question:
//         </p>

//         {/* Highlight question */}
//         <h2 className="mt-8 text-2xl sm:text-3xl md:text-4xl font-bold text-black text-center leading-snug mt-15 mb-15">
//           Which capabilities will matter{" "}
//           <span className="text-[#F59E0B]">most</span>,<br />
//           and how do we build them at scale?
//         </h2>

//         {/* Closing text */}
//         <p className="mt-6 text-base sm:text-xl leading-7 text-black text-center sm:text-left mt-8">
//           This invite-only roundtable gathers CHROs, CLOs, and enterprise
//           workforce leaders for a candid, senior-level discussion on what’s
//           coming next.
//         </p>
//       </div>
//     </section>
//   );
// }
// import { submitRSVP } from "@/app/actions/rsvp";
// // import Form from "./Form";

// export default function InfoBar() {
//   return (
//     <section className="bg-white py-20">
//       <div className="mx-auto max-w-5xl px-6">

//         {/* ===== RSVP FORM ===== */}
//         <form
//           action={submitRSVP}
//           className="flex w-full max-w-4xl flex-col gap-6 sm:flex-row"
//         >
          
//           <div className="relative flex-1">
//             <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-gray-400">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-5 w-5"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={1.5}
//                   d="M21.75 6.75v10.5A2.25 2.25 0 0119.5 19.5h-15A2.25 2.25 0 012.25 17.25V6.75M21.75 6.75A2.25 2.25 0 0019.5 4.5h-15A2.25 2.25 0 002.25 6.75M21.75 6.75l-9.75 6-9.75-6"
//                 />
//               </svg>
//             </span>

//             <input
//               type="email"
//               name="email"
//               required
//               placeholder="Enter your work email to confirm your attendance"
//               className="w-full rounded-lg border border-gray-300 bg-white py-4 pl-12 pr-4 text-sm text-black focus:border-[#f2a93b] focus:outline-none"
//             />
//           </div>

          
//           <button
//             type="submit"
//             className="rounded-lg bg-[#f2a93b] px-10 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e0962d]"
//           >
//             RSVP Now
//           </button>
//         </form>
// {/* <Form/> */}

//         {/* ===== CONTENT ===== */}
//         <div className="mt-14 space-y-8 text-black">

//           <p className="text-base leading-7 sm:text-xl">
//             AI is accelerating change across every operational layer. Roles are
//             shifting. Leadership models are collapsing and reforming. Frontline
//             and mid-level managers will soon lead teams of people and intelligent
//             agents.
//           </p>

//           <p className="text-base leading-7 sm:text-xl">
//             But even the most advanced enterprises are asking the same question:
//           </p>

//           {/* Highlight Question */}
//           <h2 className="mx-auto max-w-3xl text-center text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">
//             Which capabilities will matter{" "}
//             <span className="text-[#F59E0B]">most</span>,<br />
//             and how do we build them at scale?
//           </h2>

//           <p className="mx-auto max-w-4xl text-center text-base leading-7 sm:text-xl sm:text-left">
//             This invite-only roundtable gathers CHROs, CLOs, and enterprise
//             workforce leaders for a candid, senior-level discussion on what’s
//             coming next.
//           </p>

//         </div>
//       </div>
//     </section>
//   );
// }
// import Form from "./Form";

// export default function InfoBar() {
//   return (
//     <section className="bg-white py-20">
//       <div className="mx-auto max-w-5xl px-6">
//         {/* Server Action Form */}
//         <Form />

//         {/* Content */}
//         <div className="mt-14 space-y-8 text-black">
//           <p className="text-base leading-7 sm:text-xl">
//             AI is accelerating change across every operational layer. Roles are
//             shifting. Leadership models are collapsing and reforming. Frontline
//             and mid-level managers will soon lead teams of people and intelligent
//             agents.
//           </p>

//           <p className="text-base leading-7 sm:text-xl">
//             But even the most advanced enterprises are asking the same question:
//           </p>

//           <h2 className="mx-auto max-w-3xl text-center text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">
//             Which capabilities will matter{" "}
//             <span className="text-[#F59E0B]">most</span>,<br />
//             and how do we build them at scale?
//           </h2>

//           <p className="mx-auto max-w-4xl text-center text-base leading-7 sm:text-xl sm:text-left">
//             This invite-only roundtable gathers CHROs, CLOs, and enterprise
//             workforce leaders for a candid, senior-level discussion on what’s
//             coming next.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";

import { useState } from "react";

export default function InfoBar() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");

    const res = await fetch("/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    setLoading(false);

    if (res.ok) {
      setSuccess(true);
      e.currentTarget.reset();
    }
  }

  return (

    <section className="bg-white py-20">
     <div className="mx-auto max-w-5xl px-6">

       {/* ===== RSVP FORM ===== */}
{/* //         <form
//           action={submitRSVP}
//           className="flex w-full max-w-4xl flex-col gap-6 sm:flex-row"
//         >
          
//           <div className="relative flex-1">
//             <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-gray-400">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-5 w-5"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={1.5}
//                   d="M21.75 6.75v10.5A2.25 2.25 0 0119.5 19.5h-15A2.25 2.25 0 012.25 17.25V6.75M21.75 6.75A2.25 2.25 0 0019.5 4.5h-15A2.25 2.25 0 002.25 6.75M21.75 6.75l-9.75 6-9.75-6"
//                 />
//               </svg>
//             </span>

//             <input
//               type="email"
//               name="email"
//               required
//               placeholder="Enter your work email to confirm your attendance"
//               className="w-full rounded-lg border border-gray-300 bg-white py-4 pl-12 pr-4 text-sm text-black focus:border-[#f2a93b] focus:outline-none"
//             />
//           </div>

          
//           <button
//             type="submit"
//             className="rounded-lg bg-[#f2a93b] px-10 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e0962d]"
//           >
//             RSVP Now
//           </button>
//         </form> */}
<form onSubmit={handleSubmit} className="flex w-full max-w-4xl flex-col gap-6 sm:flex-row">
   <div className="relative flex-1">
           <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-gray-400">
             <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21.75 6.75v10.5A2.25 2.25 0 0119.5 19.5h-15A2.25 2.25 0 012.25 17.25V6.75M21.75 6.75A2.25 2.25 0 0019.5 4.5h-15A2.25 2.25 0 002.25 6.75M21.75 6.75l-9.75 6-9.75-6"
                />
              </svg>
            </span>

            <input
              type="email"
              name="email"
              required
              placeholder="Enter your work email to confirm your attendance"
              className="w-full rounded-lg border border-gray-300 bg-white py-4 pl-12 pr-4 text-sm text-black focus:border-[#f2a93b] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-[#f2a93b] px-10 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e0962d]"
          >
             {loading ? "Submitting..." : "RSVP Now"}
          </button>
     
     
      {success && <p>✅ RSVP submitted</p>}
    </form>
     {/* <Form/> */}

       {/* ===== CONTENT ===== */}
       <div className="mt-14 space-y-8 text-black">

           <p className="text-base leading-7 sm:text-xl">
            AI is accelerating change across every operational layer. Roles are
            shifting. Leadership models are collapsing and reforming. Frontline
            and mid-level managers will soon lead teams of people and intelligent
            agents.
           </p>

         <p className="text-base leading-7 sm:text-xl">
             But even the most advanced enterprises are asking the same question:
           </p>

         {/* Highlight Question */}
        <h2 className="mx-auto max-w-3xl text-center text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">
             Which capabilities will matter{" "}
             <span className="text-[#F59E0B]">most</span>,<br />
            and how do we build them at scale?
         </h2>

         <p className="mx-auto max-w-4xl text-center text-base leading-7 sm:text-xl sm:text-left">
               This invite-only roundtable gathers CHROs, CLOs, and enterprise
             workforce leaders for a candid, senior-level discussion on what’s
             coming next.
          </p>

       </div>
      </div>
    </section>

    
  );
}
