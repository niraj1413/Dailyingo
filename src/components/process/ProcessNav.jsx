import Heading from "../heading/Heading";
import { FaSeedling, FaTruck, FaStore, FaSmile } from "react-icons/fa";

const PROCESS_STEPS = [
  {
    id: 1,
    title: "Sourcing Fresh Produce",
    description:
      "We partner with local farmers and trusted suppliers to source fresh, organic, and high-quality products.",
    icon: <FaSeedling />,
  },
  {
    id: 2,
    title: "Quality Inspection",
    description:
      "Every product goes through strict quality and safety checks to ensure freshness and hygiene.",
    icon: <FaStore />,
  },
  {
    id: 3,
    title: "Careful Packaging",
    description:
      "Products are carefully packed using eco-friendly materials to maintain freshness during transit.",
    icon: <FaTruck />,
  },
  {
    id: 4,
    title: "Fast Delivery",
    description:
      "Our delivery partners ensure your groceries reach you quickly and safely at your doorstep.",
    icon: <FaSmile />,
  },
];

const ProcessNav = () => {
  return (
    <section className="py-20">
      <div className="max-w-[1400px] mx-auto px-10">
        <Heading highlight="Our" heading="Process" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-16">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.id}
              className="bg-zinc-100 p-8 rounded-xl text-center hover:shadow-lg transition"
            >
              <div
                className="w-16 h-16 mx-auto mb-6 flex items-center justify-center
                text-3xl text-white rounded-full
                bg-gradient-to-b from-orange-400 to-orange-500"
              >
                {step.icon}
              </div>

              <h3 className="text-2xl font-bold text-zinc-800">
                {step.title}
              </h3>

              <p className="text-zinc-600 mt-4">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessNav;
