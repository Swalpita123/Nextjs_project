// import { Clock, Users, Bot, ShieldCheck, Brain, Rocket } from "lucide-react";
// import { title } from "process";
// import { FaClockRotateLeft } from "react-icons/fa6";
// import { MdOutlineRocketLaunch } from "react-icons/md";

// export default function Audience() {
//   return (
//     <section className="bg-[#EEF4FF] py-18">
//       <div className="max-w-350 mx-auto px-6 h-[80vh]">
//         {/* Heading */}
//         <h2 className="text-[30px] font-bold text-[#F5A623]">
//           What We’ll Explore
//         </h2>

//         <p className="mt-2 text-[16px] text-[#222]">
//           The critical shifts every enterprise must plan for:
//         </p>

//         {/* Cards Grid */}
//         <div className="mt-10 grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {/* Card 1 */}
//           <div className="rounded-xl border border-gray-200 bg-white p-6 h-[28vh]">
//             {/* Icon + Title */}
//             <div className="flex items-center gap-3">
//               {<FaClockRotateLeft className="w-10 h-10 text-[#1C4EF1]" />}
//               <h3 className="text-2xl font-semibold text-black">
//                 Skills Decay
//               </h3>
//             </div>

//             {/* Description */}
//             <p className="mt-4 ml-2 text-lg mr-8 text-gray-600 leading-6">
//               every 2–3 years faster for technical skills
//             </p>
//           </div>

//           {/* Card 2 */}
//           <div className="rounded-xl border border-gray-200 bg-white p-6 h-[28vh]">
//             {/* Icon + Title */}
//             <div className="flex items-center gap-3">
//               {<Users className="w-10 h-10 text-[#1C4EF1]" />}
//               <h3 className="text-2xl font-semibold text-black">
//                 Manager Role Shift
//               </h3>
//             </div>

//             {/* Description */}
//             <p className="mt-4 ml-2 text-lg mr-8 text-gray-600 leading-6">
//               orchestrating people + AI agents
//             </p>
//           </div>

//           {/* Card 3 */}
//          <div className="rounded-xl border border-gray-200 bg-white p-6 h-[28vh]">
//             {/* Icon + Title */}
//             <div className="flex items-center gap-3">
//               {<Bot className="w-10 h-10 text-[#1C4EF1]" />}
//               <h3 className="text-2xl font-semibold text-black">
//                 Leaders + AI Co-Pilots
//               </h3>
//             </div>

//             {/* Description */}
//             <p className="mt-4 ml-2 text-lg mr-8 text-gray-600 leading-6">
//               requires sensemaking and systems thinking
//             </p>
//           </div>

//           {/* Card 4 */}
//            <div className="rounded-xl border border-gray-200 bg-white p-6 h-[28vh]">
//             {/* Icon + Title */}
//             <div className="flex items-center gap-3">
//               {<ShieldCheck className="w-10 h-10 text-[#1C4EF1]" />}
//               <h3 className="text-2xl font-semibold text-black">
//                 Frontline Capability
//               </h3>
//             </div>

//             {/* Description */}
//             <p className="mt-4 ml-2 text-lg mr-8 text-gray-600 leading-6">
//               now depends on digital fluency
//             </p>
//           </div>

//           {/* Card 5 */}

//           <div className="rounded-xl border border-gray-200 bg-white p-6 h-[28vh]">
//             {/* Icon + Title */}
//             <div className="flex items-center gap-3">
//               {<Brain className="w-10 h-10 text-[#1C4EF1]" />}
//               <h3 className="text-2xl font-semibold text-black">
//                 Core Human Capabilities
//               </h3>
//             </div>

//             {/* Description */}
//             <p className="mt-4 ml-2 text-lg mr-8 text-gray-600 leading-6">
//               analytical reasoning and scenario planning
//             </p>
//           </div>

//           {/* Card 6 */}
//           <div className="rounded-xl border border-gray-200 bg-white p-6 h-[28vh]">
//             {/* Icon + Title */}
//             <div className="flex items-center gap-3">
//               {<MdOutlineRocketLaunch className="w-10 h-10 text-[#1C4EF1]" />}
//               <h2 className="text-2xl font-semibold text-black">
//                 Winning Organizations
//               </h2>
//             </div>

//             {/* Description */}
//             <p className="mt-4 ml-2 text-lg mr-8 text-gray-600 leading-6">
//               predict skills ahead of demand
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// /* Reusable Card Component */
// function Card({
//   icon,
//   title,
//   description,
// }: {
//   icon: React.ReactNode;
//   title: string;
//   description: string;
// }) {
//   return (
//     <div className="bg-white rounded-xl p-6 shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
//       <div className="mb-4">{icon}</div>
//       <h3 className="text-[18px] font-semibold text-black">{title}</h3>
//       <p className="mt-2 text-[14px] text-[#444] leading-5.5">{description}</p>
//     </div>
//   );
// }
// /* Rectangle 4 */
import { Clock, Users, Bot, ShieldCheck, Brain } from "lucide-react";
import { FaClockRotateLeft } from "react-icons/fa6";
import { MdOutlineRocketLaunch } from "react-icons/md";

export default function Audience() {
  const cards = [
    {
      icon: <FaClockRotateLeft className="w-10 h-10 text-[#1C4EF1]" />,
      title: "Skills Decay",
      description: "every 2–3 years faster for technical skills",
    },
    {
      icon: <Users className="w-10 h-10 text-[#1C4EF1]" />,
      title: "Manager Role Shift",
      description: "orchestrating people + AI agents",
    },
    {
      icon: <Bot className="w-10 h-10 text-[#1C4EF1]" />,
      title: "Leaders + AI Co-Pilots",
      description: "requires sensemaking and systems thinking",
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-[#1C4EF1]" />,
      title: "Frontline Capability",
      description: "now depends on digital fluency",
    },
    {
      icon: <Brain className="w-10 h-10 text-[#1C4EF1]" />,
      title: "Core Human Capabilities",
      description: "analytical reasoning and scenario planning",
    },
    {
      icon: <MdOutlineRocketLaunch className="w-10 h-10 text-[#1C4EF1]" />,
      title: "Winning Organizations",
      description: "predict skills ahead of demand",
    },
  ];

  return (
    <section className="bg-[#EEF4FF] py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#F5A623]">
          What We’ll Explore
        </h2>
        <p className="mt-2 text-base md:text-lg text-[#222]">
          The critical shifts every enterprise must plan for:
        </p>

        {/* Cards Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <Card
              key={idx}
              icon={card.icon}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* Reusable Card Component */
function Card({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md flex flex-col h-full">
      {/* Icon + Title Row */}
      <div className="flex items-center gap-3">
        {icon}
        <h3 className="text-xl font-semibold text-black">{title}</h3>
      </div>

      {/* Description */}
      <p className="mt-4 text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}
