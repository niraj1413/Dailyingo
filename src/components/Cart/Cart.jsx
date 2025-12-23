import { IoMdClose } from "react-icons/io";
import { useSelector } from "react-redux";
import CartItems from "../CardItem/CardItem";
import Button from "../button/Button";

const Cart = ({ closeCart }) => {
  const cart = useSelector(state => state.cart.cart);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="fixed right-0 top-22 w-80 h-full bg-white shadow-lg p-4 z-50">
      <div className="flex justify-between items-center">
        <h2 className="font-bold text-xl">My Cart</h2>
        <IoMdClose onClick={closeCart} className="cursor-pointer text-2xl" />
      </div>
      <div className="flex flex-col justify-between">
        <div>
      {cart.length ? (
        cart.map(item => <CartItems key={item.id}  item={item} />)
      ) : (
        <p className="text-center font-bold mt-10">Cart is empty</p>
      )}

      {cart.length > 0 && (
        <div className="mt-4 font-bold text-lg">
          Total: ${total}
        </div>
      )}
      </div>
       <Button content="Checkout" />
      </div>
    </div>
  );
};

export default Cart;
