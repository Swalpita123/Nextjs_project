import Image from "next/image";
import { IoLocationOutline } from "react-icons/io5";
import { IoMdCalendar } from "react-icons/io";

export default function Hero() {
  return (
    <section
      className="relative w-full bg-black h-[90vh] bg-center bg-cover"
      style={{
        backgroundImage: "url('/hero page.jpg')", // put image in /public
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-[#020617]/80" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 md:px-12 pt-20 pb-24">
        {/* Logo */}
        {/* <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-200">
            Simplilearn
          </h1>
        </div> */}
        <div className="text-white text-5xl font-normal tracking-wide mb-10">
  simpl
  <sub className="relative top-[0.35em] text-[1em] align-baseline">
    i
  </sub>
  learn
</div>


        {/* Pills */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span className="bg-[#22D3EE] text-black text-lg font-bold px-4 py-3 rounded-[10px]">
            Invite-Only
          </span>

          <span className="text-[#22D3EE] text-lg font-medium">
            An Executive Roundtable • Lunch
          </span>
        </div>

        {/* Title */}
        <h2 className="max-w-3xl text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug sm:leading-tight md:leading-snug font-semibold text-[#F59E0B]">
          The Skills That Matter Next:
          <br />
          Preparing Your Workforce
          <br />
          & Leaders for the AI Era
        </h2>

        {/* Meta info */}
        <div className="mt-7 flex flex-col sm:flex-column sm:items-start sm:gap-6 text-white text-sm sm:text-base">
          <div className="flex items-center gap-2 mb-2 sm:mb-0">
            <IoMdCalendar className="size-7"/>
            <span className="text-lg">February 20, 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <IoLocationOutline className="size-7"/>
            <span className="text-lg">Chamberlain’s Steak & Fish House, Dallas</span>
          </div>
        </div>
      </div>
    </section>
  );
}
