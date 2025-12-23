import { useDispatch } from "react-redux";
import {
  incrementQty,
  decrementQty,
  removeFromCart,
} from "../../Redux/slices/cartSlice";

const CartItems = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className=" flex flex-col justify-between border p-2 mt-3 rounded">
      
      <h3 className="font-bold">{item.title}</h3>
      <p>${item.price}</p>
     
     
      <div className="flex gap-3 items-center mt-2">
        <button
          disabled={item.qty === 1}
          onClick={() => dispatch(decrementQty({ id: item.id }))}
        >-</button>

        <span>{item.qty}</span>

        <button onClick={() => dispatch(incrementQty({ id: item.id }))}>+</button>

        <button
          onClick={() => dispatch(removeFromCart({ id: item.id }))}
          className="text-red-500"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItems;
