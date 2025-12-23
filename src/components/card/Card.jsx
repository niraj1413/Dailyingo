import { FaHeart, FaPlus } from "react-icons/fa";
import Button from "../button/Button";
import { useDispatch } from "react-redux";
import { addToCart } from "../../Redux/slices/cartSlice";

const Card = ({ id, image, title, price }) => {
  const dispatch = useDispatch();

  return (
    <div className="bg-white shadow-md rounded-xl p-4">
      {/* Icons */}
      <div className="flex justify-between">
        <FaHeart className="text-2xl cursor-pointer text-zinc-400" />

        <FaPlus
          onClick={() =>
            dispatch(addToCart({ id, image, title, price }))
              
          }
          className="bg-orange-500 p-2 text-white text-2xl cursor-pointer"
        />
      </div>

      <div className="flex justify-center mt-4">
        <img src={image} alt={title} className="h-32 object-contain" />
      </div>

      <div className="text-center mt-4">
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="text-orange-500 text-2xl font-bold mt-2">
          ${price.toFixed(2)}
        </p>
        <Button content="Shop Now" />
      </div>
    </div>
  );
};

export default Card; // ✅ MUST be present
