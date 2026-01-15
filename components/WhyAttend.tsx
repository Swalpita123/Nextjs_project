import Image from "next/image";

export default function WhyAttend() {
  return (
    <section className="w-full bg-linear-to-b from-[#1f4fff] to-[#0b2fa8] py-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <h2 className="mb-10 text-4xl font-semibold text-[#ffb347]">
          Featured Speakers
        </h2>

        {/* Speakers */}
        <div className="space-y-12 ">
          {/* Speaker 1 */}

          <div className="flex flex-col sm:flex-row sm:items-start gap-6">
            {/* Speaker Image */}
            <div className="flex-shrink-0 w-full sm:w-48 md:w-56 lg:w-64">
              <Image
                src="/speakers/rob-lauber.jpg"
                width={300}
                height={300}
                alt="Rob Lauber"
                className="mx-auto rounded-lg object-cover w-48 h-48"
              />
            </div>

            {/* Speaker Info */}
            <div className="flex-1">
              <h3 className="text-xl sm:text-2xl font-semibold text-[#3fffd8]">
                Rob Lauber
              </h3>
              <p className="mt-2 text-base sm:text-lg leading-relaxed text-white/90">
                Rob Lauber is a global workforce and capability-building leader
                with over 25 years of experience helping organizations prepare
                leaders and frontline teams for change. Most recently, he served
                as SVP and Chief Learning Officer at McDonald’s, leading
                learning and development across 37,000+ restaurants worldwide.
                His perspective is especially relevant as organizations rethink
                leadership and capability models in the age of AI.
              </p>
            </div>
          </div>

          {/* Speaker 2 */}
          <div className="flex flex-col sm:flex-row sm:items-start gap-6">
            {/* Speaker Image */}
            <div className="flex-shrink-0 w-full sm:w-48 md:w-56 lg:w-64 mx-auto">
              <Image
                src="/speakers/krishna-kumar.png"
                width={300}
                height={300}
                alt="Krishna Kumar"
                className="mx-auto rounded-lg object-cover w-48 h-48"
              />
            </div>

            {/* Speaker Info */}
            <div className="flex-1">
              <h3 className="text-xl sm:text-2xl font-semibold text-[#3fffd8]">
                Krishna Kumar
              </h3>
              <p className="mt-2 text-base sm:text-lg leading-relaxed text-white/90">
                Krishna Kumar is the Founder and CEO of Simplilearn, working
                closely with enterprises navigating workforce transformation
                driven by AI and digital change. At the center of the learning
                and skills ecosystem, he brings a unique perspective on how
                roles, leadership expectations, and capabilities are evolving
                across industries. Through direct engagement with enterprise
                leaders and education partners, he sees what scales, and what
                doesn’t, in building workforce readiness for the AI era,
                offering a cross-enterprise view of the priorities shaping
                workforce strategy today.
              </p>
            </div>
          </div>

          {/* Speaker 3 */}
          <div className="flex flex-col sm:flex-row sm:items-start gap-6">
            {/* Speaker Image */}
            <div className="flex-shrink-0 w-full sm:w-48 md:w-56 lg:w-64 mx-auto">
              <Image
                src="/speakers/sudipto-mitra.jpg"
                width={300}
                height={300}
                alt="Sudipto Mitra"
                className="mx-auto rounded-lg object-cover w-48 h-48"
              />
            </div>

            {/* Speaker Info */}
            <div className="flex-1">
              <h3 className="text-xl sm:text-2xl font-semibold text-[#3fffd8]">
                Sudipto Mitra
              </h3>
              <p className="mt-2 text-base sm:text-lg leading-relaxed text-white/90">
                Sudipto Mitra is a senior transformational and growth leader
                with over 20 years of experience helping enterprises navigate
                large-scale change across technology, operations, and talent. As
                Chief Revenue Officer at Simplilearn, he works with executive
                teams to address workforce capability gaps as AI reshapes roles
                and operating models. He previously held leadership roles at
                Accenture, IBM Consulting, and WorkFusion.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Highlight Box */}
        <div
          className="mt-16 rounded-lg p-6 text-white bg-cover bg-center h-[20vh] pl-14 pr-14"
          style={{
            backgroundImage: "url('/background.png')", // put image in /public
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <h4 className="mb-2 text-2xl font-bold text-[#3fffd8]">
            Additional Expert Perspectives
          </h4>
          <p className="text-lg leading-relaxed text-white/90">
            Invited experts from leading consulting and enterprise learning
            organizations will contribute short perspectives, offering insight
            into how large organizations are evolving skills and leadership
            models in the AI era.
          </p>
        </div>
      </div>
    </section>
  );
}
