export default function RSVPForm() {
  return (
    <section className="w-full bg-gradient-to-r from-[#12f0f5] to-[#00e6e6] py-20">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section Title */}
        <h2 className="mb-12 text-3xl sm:text-4xl font-bold text-[#1d4df4] text-center sm:text-left">
          Event Agenda
        </h2>

        {/* Agenda Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="rounded-lg bg-white p-6 sm:p-8 shadow-lg flex flex-col h-full">
            <h3 className="mb-4 text-2xl sm:text-2xl font-bold text-[#1d4df4]">
              Welcome & Opening
            </h3>

            <p className="mb-2 text-lg font-semibold text-black mt-15">
              Sudipto Mitra, CRO Simplilearn
            </p>

            <p className="text-base sm:text-lg leading-relaxed text-black mt-2 sm:mt-4">
              Why capability-building is now a board-level issue and what’s
              changing in the workforce landscape.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-lg bg-white p-6 sm:p-8 shadow-lg flex flex-col h-full">
            <h3 className="mb-4 text-2xl sm:text-2xl font-bold text-[#1d4df4]">
              Keynote:
              <br />
              What Enterprise Leaders
              <br />
              Are Seeing on the Ground
            </h3>

            <p className="mb-2 text-lg font-semibold text-black">
              Rob Lauber, Former CLO McDonald’s
            </p>

            <p className="text-base sm:text-lg leading-relaxed text-black mt-2 sm:mt-4">
              A grounded view of how AI and AI agents are reshaping work,
              workflows, and leadership across industries.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-lg bg-white p-6 sm:p-8 shadow-lg flex flex-col h-full">
            <h3 className="mb-4 text-2xl sm:text-2xl font-bold text-[#1d4df4]">
              Lunch & Executive
              <br />
              Conversation
            </h3>

            <p className="mb-2 text-lg font-semibold text-black mt-7">
              Industry Experts Invited
            </p>

            <p className="text-base sm:text-lg leading-relaxed text-black mt-2 sm:mt-4">
              What large enterprise talent ecosystems are learning about
              capability-building at scale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
