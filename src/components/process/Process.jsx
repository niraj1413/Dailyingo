import Heading from "../heading/Heading";
import {
  TbCircleNumber1Filled,
  TbCircleNumber2Filled,
  TbCircleNumber3Filled,
  TbCircleNumber4Filled,
} from "react-icons/tb";
import { PiPlantBold, PiFactoryBold } from "react-icons/pi";
import { SlBadge } from "react-icons/sl";
import { BsTruck } from "react-icons/bs";

const Process = () => {
  const renderSteps = steps.map((step) => (

    <div key={step.id } className={`flex-1 basis-[300px]  ${step.id%2 ===0 ? "md:-mt-100":""}`} >
      <span className="flex text-8xl w-18 h-18  mx-auto rounded-full justify-center items-center  text-zinc-800 outline-[3px] outline-offset-7 outline-zinc-800 outline-dashed ">{step.number}</span>

      <div className="flex  items-center gap-x-5 mt-10">
        <span className=" flex text-3xl justify-center items-center text-3xl bg-gradient-to-b w-15 h-15  rounded-full from-orange-400 to-orange-500 text-white">
          {step.icon}
        </span>

        <div className="flex-1  ">
          <h1 className="text-zinc-800 text-2xl font-bold">{step.title}</h1>
          <p className="text-zinc-600">{step.para}</p>
        </div>
      </div>
    </div>
  ));

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <div className="w-fit mr-auto">
          <Heading highlight="Our" heading="Process" />
        </div>

        <div className="flex  gap-y-17 flex-wrap justify-center items-center md:mt-20  mt-10 md:pt-50 pt-">
          {renderSteps}
        </div>
      </div>
    </section>
  );
};

export default Process;

const steps = [
  {
    id: 1,
    title: "Sourcing",
    number: <TbCircleNumber1Filled />,
    para: "Its a long established fact that a reader",
    icon: <PiPlantBold />,
  },
  {
    id: 2,
    title: "Manufacturing",
    number: <TbCircleNumber2Filled />,
    para: "Its a long established fact that a reader",
    icon: <PiFactoryBold />,
  },
  {
    id: 3,
    title: "Quality Control",
    number: <TbCircleNumber3Filled />,
    para: "Its a long established fact that a reader",
    icon: <SlBadge />,
  },
  {
    id: 4,
    title: "Logistics",
    number: <TbCircleNumber4Filled />,
    para: "Its a long established fact that a reader",
    icon: <BsTruck />,
  },
];
