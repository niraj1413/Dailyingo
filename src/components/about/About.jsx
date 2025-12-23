import Heading from "../heading/Heading";

const About = () => {
  return (
    <section className="py-20 bg-zinc-100">
      <div className="max-w-[1400px] mx-auto px-10">
        <Heading highlight="About" heading="Us" />

        <div className="mt-10 max-w-4xl mx-auto text-center">
          <p className="text-zinc-700 text-lg leading-relaxed">
            At <span className="font-bold text-black">Dail<span className="font-bold text-orange-600">Y</span>ingo</span>,
            we believe that healthy living begins with fresh and honest food.
            Our mission is to deliver farm-fresh fruits, vegetables, dairy,
            meat, and seafood directly to your doorstep — responsibly sourced
            and carefully handled.
          </p>

          <p className="text-zinc-700 text-lg leading-relaxed mt-6">
            We partner with trusted local farmers and suppliers to ensure every
            product meets the highest standards of quality, freshness, and food
            safety. From crisp vegetables and juicy fruits to wholesome dairy
            and premium cuts of meat, we bring you food you can trust.
          </p>

          <p className="text-zinc-700 text-lg leading-relaxed mt-6">
            At Dailyingo, we don’t just sell groceries — we deliver
            <span className="font-semibold"> trust, convenience,</span> and
            <span className="font-semibold"> well-being</span> to your everyday
            life.
          </p>
        </div>

        {/* Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-16 ">
          {[
            "Fresh & Organic",
            "Locally Sourced",
            "Quality Assured",
            "Fast Delivery",
          ].map((item) => (
            <div
              key={item}
              className="bg-orange-400 rounded-xl shadow-md py-6 px-4 text-center font-semibold text-white"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
