import { useSelector } from "react-redux";

const Cart = () => {
  const selector = useSelector((state) => state.cart.value);
  console.log("selector", selector);

  return (
    <div className="cart">
      <img
        src="https://img.icons8.com/material-outlined/24/ffffff/shopping-cart.png"
        className="image"
      />
      <span className="cart-count">{selector}</span>
    </div>
  );
};

export default Cart;
