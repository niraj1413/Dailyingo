import Heading from "../heading/Heading";
import { FaHeart, FaLeaf, FaShield } from "react-icons/fa6";
import { PiPlantFill } from "react-icons/pi";
import Basket from "../../assets/basket-full-vegetables.png";

const Values = () => {

const leftValues = VALUES.slice(0, 2).map((item) => (
  <div
    key={item.id}
    className="flex flex-col md:flex-row  items-center gap-6 text-center md:text-right"
  >
    {/* TEXT */}
    <div className="order-2 md:order-1">
      <h3 className="text-2xl md:text-3xl font-bold text-zinc-800">
        {item.title}
      </h3>
      <p className="text-zinc-600 mt-2">
        {item.description}
      </p>
    </div>

    {/* ICON */}
    <span className="order-1 md:order-2 flex justify-center items-center text-3xl text-white 
      bg-gradient-to-b from-orange-400 to-orange-500 
      w-16 h-16 rounded-full shrink-0">
      {item.icon}
    </span>
  </div>
));

const rightValues = VALUES.slice(2).map((item) => (
  <div
    key={item.id}
    className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left"
  >
    {/* ICON */}
    <span className="order-1 flex justify-center items-center text-3xl text-white 
      bg-gradient-to-b from-orange-400 to-orange-500 
      w-16 h-16 rounded-full shrink-0">
      {item.icon}
    </span>

    {/* TEXT */}
    <div className="order-2">
      <h3 className="text-2xl md:text-3xl font-bold text-zinc-800">
        {item.title}
      </h3>
      <p className="text-zinc-600 mt-2">
        {item.description}
      </p>
    </div>
  </div>
));


  return (
    <section className="py-20">
      <div className="px-6 max-w-[1400px] mx-auto">
        <Heading highlight="Our" heading="Values" />

        <div className="flex flex-col md:flex-row items-center md:gap-3 gap-14 mt-16">

          {/* Left */}
          <div className="flex flex-col gap-12 md:min-h-[400px] justify-between">
            {leftValues}
          </div>

          {/* Center Image */}
          <div className="hidden md:flex justify-center">
            <img src={Basket} alt="Basket" className="w-72" />
          </div>

          {/* Right */}
          <div className="flex flex-col gap-12 md:min-h-[400px] justify-between">
            {rightValues}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Values;

const VALUES = [
  {
    id: 1,
    title: "Trust",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: <FaHeart />,
  },
  {
    id: 2,
    title: "Always Fresh",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: <FaLeaf />,
  },
  {
    id: 3,
    title: "Food Safety",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: <FaShield />,
  },
  {
    id: 4,
    title: "100% Organic",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    icon: <PiPlantFill />,
  },
];
