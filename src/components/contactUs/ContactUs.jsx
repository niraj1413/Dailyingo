import Heading from "../heading/Heading";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactUs = () => {
  return (
    <section className="py-20 bg-zinc-100">
      <div className="max-w-[1400px] mx-auto px-10">
        <Heading highlight="Contact" heading="Us" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 mt-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-zinc-800">
              Get in Touch
            </h2>

            <p className="text-zinc-600 text-lg">
              Have questions, feedback, or need help with your order?
              We’re here to help you every step of the way.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-5">
                <span className="w-14 h-14 flex items-center justify-center
                  rounded-full text-white text-xl
                  bg-gradient-to-b from-orange-400 to-orange-500">
                  <FaPhoneAlt />
                </span>
                <p className="text-lg text-zinc-700">
                  +91 98765 43210
                </p>
              </div>

              <div className="flex items-center gap-5">
                <span className="w-14 h-14 flex items-center justify-center
                  rounded-full text-white text-xl
                  bg-gradient-to-b from-orange-400 to-orange-500">
                  <FaEnvelope />
                </span>
                <p className="text-lg text-zinc-700">
                  support@dailyingo.com
                </p>
              </div>

              <div className="flex items-center gap-5">
                <span className="w-14 h-14 flex items-center justify-center
                  rounded-full text-white text-xl
                  bg-gradient-to-b from-orange-400 to-orange-500">
                  <FaMapMarkerAlt />
                </span>
                <p className="text-lg text-zinc-700">
                  New Delhi, India
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 rounded-xl shadow-md">
            <form className="space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-lg border focus:ring-2 focus:ring-orange-400 outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-lg border focus:ring-2 focus:ring-orange-400 outline-none"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-4 rounded-lg border resize-none focus:ring-2 focus:ring-orange-400 outline-none"
              />

              <button
                type="submit"
                className="w-full py-3 rounded-lg text-white text-lg font-semibold
                bg-gradient-to-b from-orange-400 to-orange-500
                hover:from-orange-500 hover:to-orange-600 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
