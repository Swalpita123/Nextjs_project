// import { submitRSVP } from "@/app/actions/rsvp";
import { submitRSVP } from "@/app/actions";
import React from "react";

const Speakers = () => {
  const points = [
    "A clear view of the leadership & workforce capabilities that will matter most over the next 24–36 months.",
    "Insights from high-scale operating environments including the former CLO of McDonald's on what truly scales and what breaks under pressure.",
    "Signals for where capability gaps may already be forming in your organization.",
    "Peer-validated perspectives from leaders running workforce, talent, and transformation ecosystems at scale.",
    "Actionable insights you can take straight into your next exec meeting.",
  ];

  return (
    <section className="bg-white font-sans text-[#2d2d2d] py-20">
      <div className="mx-auto max-w-8xl px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-16 lg:flex-row lg:items-start">

          {/* ===== Left Content (WIDER) ===== */}
          <div className="flex-[1.3] space-y-10">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#f2a93b]">
              Go behind the curtain with real <br />
              examples and high-scale insights
            </h1>

            <p className="text-lg font-semibold">
              You&apos;ll walk away with:
            </p>

            <ul className="space-y-6">
              {points.map((item, index) => (
                <li key={index} className="flex gap-4">
                  {/* Vertical Accent Bar */}
                  <span className="w-1 shrink-0 bg-[#f2a93b]" />
                  <p className="text-base sm:text-lg leading-relaxed">
                    {item}
                  </p>
                </li>
              ))}
            </ul>

            {/* <div className="space-y-6 pt-4">
              <p className="text-lg">
                You may RSVP by emailing{" "}
                <span className="font-bold">
                  siham.aba@simplilearn.net
                </span>
                <br />
                or by clicking the button below to send your confirmation.
              </p>

              <button
                type="button"
                className="inline-block rounded bg-[#f2a93b] px-10 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[#e0962d]"
              >
                Send RSVP Email
              </button>
            </div> */}
            <div className="space-y-6 pt-4">
  <div className="flex w-full max-w-3xl flex-col gap-4 sm:flex-row">
    
    {/* Email Input */}
    <form
     action={submitRSVP}
     className="relative flex-1">
      <span className="absolute inset-y-0 left-4 flex items-center text-gray-400">
        {/* Email Icon (SVG – no extra library) */}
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
        className="w-full rounded-lg border border-gray-300 py-4 pl-12 pr-4 text-sm focus:border-[#f2a93b] focus:outline-none"
      />
    </form>

    {/* RSVP Button */}
    <button
      type="button"
      className="rounded-lg bg-[#f2a93b] px-10 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#e0962d]"
    >
      RSVP Now
    </button>
  </div>
</div>

          </div>

          {/* ===== Right Visual (BIGGER IMAGE) ===== */}
          {/* <div className="flex-[1] flex items-center justify-center">
            <img
              src="/chess.png"
              alt="Strategy Chess Pieces"
              className="w-full max-w-xl lg:max-w-2xl object-contain size-[80%]"
            />
          </div> */}
<div className="flex-[1] flex items-center justify-center h-[90vh] w-[500px]">
  <img
    src="/chess.png"
    alt="Strategy Chess Pieces"
    className="w-full max-w-6xl lg:max-w-6xl xl:max-w-6xl mr-70 h-full"
    style={{height:"100%", width:"100vw"}}
  />
</div>

        </div>
      </div>
    </section>
  );
};

export default Speakers;
