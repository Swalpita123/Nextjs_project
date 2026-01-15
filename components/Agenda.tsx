// export default function Agenda() {
//   return (
//     <section
//       className="relative w-full bg-cover bg-position-[center_40%] h-[70vh]"
//       style={{
//         backgroundImage: "url('/agenda-bg.png')",
//         backgroundBlendMode:"multiply",
//         backgroundColor:"rgba(0,0,0,0.4)"
//       }}
//     >
//       {/* Dark overlay for readability */}
//       <div className="absolute inset-0 bg-black/30" />

// import { submitRSVP } from "@/app/actions/rsvp";

// import { submitRSVP } from "@/app/actions/rsvp";

//       <div className="relative mx-auto max-w-7xl py-16" style={{marginLeft:"3%"}}>
//         <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
//           {/* LEFT */}
//           <div>
//             <p className="mb-4 font-semibold mt-6" style={{color:"white", marginTop:"5%"}}>
//               Space is limited.
//             </p>

//             {/* <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
//               <input
//                 type="email"
//                 placeholder="Enter your work email to confirm your attendance"
//                 className="h-11 w-80 rounded-md bg-white px-4 text-sm text-black outline-none placeholder:text-gray-400"
//               />

//               <button className="h-11 rounded-md bg-[#f5b14c] px-8 text-sm font-semibold text-white hover:bg-[#e6a13f]">
//                 RSVP Now
//               </button>
//             </div> */}
//             <div className="space-y-6 pt-4">
//   <div className="flex flex-col w-full max-w-3xl gap-4 sm:flex-row sm:items-center">
    
//     {/* Email Input */}
//     <div className="relative flex-1 w-[60vw]">
//       <span className="absolute inset-y-0 left-4 flex items-center text-gray-400">
//         {/* Email Icon (SVG – no extra library) */}
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           className="h-5 w-5"
//           fill="none"
//           viewBox="0 0 24 24"
//           stroke="currentColor"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={1.5}
//             d="M21.75 6.75v10.5A2.25 2.25 0 0119.5 19.5h-15A2.25 2.25 0 012.25 17.25V6.75M21.75 6.75A2.25 2.25 0 0019.5 4.5h-15A2.25 2.25 0 002.25 6.75M21.75 6.75l-9.75 6-9.75-6"
//           />
//         </svg>
//       </span>

//       <input
//         type="email"
//         placeholder="Enter your work email to confirm your attendance"
//         className="w-full rounded-lg border border-gray-300 py-4 pl-12 pr-4 text-sm focus:border-[#f2a93b] focus:outline-none bg-white"
//       />
//     </div>

//     {/* RSVP Button */}
//     <button
//       type="button"
//       className="rounded-lg bg-[#f2a93b] px-10 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e0962d]"
//     >
//       RSVP Now
//     </button>
//   </div>
// </div>

//           </div>

//           {/* RIGHT */}
//           <div className="self-start text-left text-white/90">
//           <p className="text-lg font-semibold">simplilearn</p>
//           <p className="mt-1 text-xs">
//             © 2009–2025 · Simplilearn Solutions. All Rights Reserved.
//           </p>
//         </div>
//         </div>
//       </div>
//     </section>
//   );
// }

export default function Agenda() {
  return (
    <section
      className="relative h-[70vh] w-full bg-cover bg-position-[center_40%] h-[70vh]"
      style={{
        backgroundImage: "url('/agenda-bg.png')",
         backgroundBlendMode:"multiply",
   backgroundColor:"rgba(0,0,0,0.4)"
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <div className="relative mx-auto flex h-full max-w-8xl flex-col justify-between px-12 py-18">
        
        {/* TOP LEFT */}
        <div className="max-w-5xl">
          <p className="mb-4 text-3xl font-semibold text-white">
            Space is limited.
          </p>

          {/* RSVP FORM UI */}
          <form
          //  action={submitRSVP}
           className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            
            {/* Input */}
            <div className="relative w-full sm:w-[450px]">
              <span className="absolute inset-y-0 left-4 flex items-center text-gray-400">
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
                placeholder="Enter your work email to confirm your attendance"
                className="h-12 w-full rounded-md bg-white pl-12 pr-4 text-sm text-black outline-none placeholder:text-gray-400 "
              />
            </div>

            {/* Button */}
            <button
              type="button"
              className="h-12 rounded-md bg-[#f5b14c] px-12 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-[#e6a13f]"
            >
              RSVP Now
            </button>
          </form>
        </div>

        {/* BOTTOM RIGHT */}
        <div className="self-start text-left text-white/90 flex gap-190">
          <div className="text-white text-5xl font-normal tracking-wide mb-10">
  simpl
  <sub className="relative top-[0.35em] text-[1em] align-baseline">
    i
  </sub>
  learn
</div>
          <p className="mt-1 text-xl mr-0">
            © 2009–2025 · Simplilearn Solutions. All Rights Reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
