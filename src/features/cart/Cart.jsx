import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./cartSlice";

function Cart() {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="section">
      <h2>🛒 Shopping Cart</h2>

      <button
        onClick={() =>
          dispatch(addItem({ id: Date.now(), name: "Product", price: 100 }))
        }
      >
        Add Item
      </button>

      {cart.map(item => (
        <p key={item.id}>
          {item.name} - Qty: {item.quantity}
          <button onClick={() => dispatch(removeItem(item.id))}>
            Remove
          </button>
        </p>
      ))}
    </div>
  );
}

export default Cart;
