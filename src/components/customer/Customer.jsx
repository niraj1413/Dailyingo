import { useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FaEdit } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";

import Heading from "../heading/Heading";
import { addReview } from "../../Redux/slices/CustomerSlice"

import "swiper/css";
import "swiper/css/navigation";

import Customer1 from "../../assets/customer1.jpg";
import Customer2 from "../../assets/customer2.jpg";
import Customer3 from "../../assets/customer3.jpg";
import Customer4 from "../../assets/customer4.jpg";
import Customer5 from "../../assets/customer5.jpg";

/* Image Map */
const imageMap = {
  customer1: Customer1,
  customer2: Customer2,
  customer3: Customer3,
  customer4: Customer4,
  customer5: Customer5,
};

const Names = [
  "Oliver Smith",
  "Harry Brown",
  "Jack Wilson",
  "James Taylor",
  "George Harris",
  "William Thompson",
  "Thomas Evans",
  "Charlie Johnson",
  "Alfie Walker",
  "Henry Clarke"
];

const Customer = () => {
  const dispatch = useDispatch();
  const reviews = useSelector((state) => state.reviews.reviews);

  const [showForm, setShowForm] = useState(false);
  const [reviewText, setReviewText] = useState("");

  const getRandomName = () => {
  return Names[Math.floor(Math.random() * Names.length)];
};

const imageKeys = Object.keys(imageMap);

const getRandomImage = () => {
  const randomKey =
    imageKeys[Math.floor(Math.random() * imageKeys.length)];
  return randomKey;
};

  const handleAddReview = () => {
    if (!reviewText.trim()) return;

    dispatch(
      addReview({
        id: Date.now(),
        name: getRandomName(),
        profession: "Customer",
        rating: Math.floor(Math.random() * 2) + 4,
        para: reviewText,
        image: getRandomImage(),
      })
    );

    setReviewText("");
    setShowForm(false);
  };

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlight="Customer" heading="Saying" />

        {/* TOP BAR */}
        <div className="flex flex-wrap justify-between items-center gap-5 py-10">
          {/* Write Review */}
          <div
            onClick={() => setShowForm(true)}
            className="flex items-center gap-3 cursor-pointer"
          >
            <span className="flex w-14 h-14 justify-center items-center rounded-full bg-gradient-to-b from-orange-400 to-orange-500 text-white md:text-2xl  text-l">
              <FaEdit />
            </span>
            <h1 className="text-zinc-800 md:text-2xl text-l font-bold">
              Write Review
            </h1>
          </div>

          {/* Navigation */}
          <div className="flex gap-3">
            <button className="customer-prev w-11 h-11 flex justify-center items-center bg-zinc-100 rounded-lg hover:bg-orange-500 hover:text-white transition">
              <IoIosArrowBack />
            </button>
            <button className="customer-next w-11 h-11 flex justify-center items-center bg-zinc-100 rounded-lg hover:bg-orange-500 hover:text-white transition">
              <IoIosArrowForward />
            </button>
          </div>
        </div>

        {/* REVIEW FORM */}
        {showForm && (
          <div className="bg-zinc-100 p-6 rounded-xl max-w-3xl mx-auto mb-8">
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Write your review..."
              className="w-full min-h-[120px] p-4 rounded-lg border resize-none focus:ring-2 focus:ring-orange-400"
            />

            <div className="flex justify-end gap-4 mt-4">
              <button
                onClick={() => {
                  setShowForm(false);
                  setReviewText("");
                }}
                className="px-5 py-2 rounded-lg bg-zinc-300 hover:bg-zinc-400 transition"
              >
                Cancel
              </button>

              <button
                onClick={handleAddReview}
                className="px-6 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition"
              >
                Add Review
              </button>
            </div>
          </div>
        )}

        {/* SWIPER */}
        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: ".customer-prev",
            nextEl: ".customer-next",
          }}
          spaceBetween={30}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {reviews.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="bg-zinc-100 rounded-xl p-8 h-full">
                <div className="flex items-center gap-5">
                  <img
                    src={imageMap[item.image]}
                    alt={item.name}
                    className="w-16 h-16 rounded-full object-cover outline outline-2 outline-orange-500 outline-offset-4"
                  />

                  <div>
                    <h5 className="text-xl font-bold">{item.name}</h5>
                    <p className="text-zinc-600">{item.profession}</p>
                    <span className="text-orange-500">
                      {"★".repeat(item.rating)}
                    </span>
                  </div>
                </div>

                <p className="mt-6 text-zinc-600">{item.para}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Customer;
