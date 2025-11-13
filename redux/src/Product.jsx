import { useDispatch } from "react-redux";
import Cart from "./Cart";
import { addItem } from "./redux/slice";

const Product = () => {
  const dispatch = useDispatch();
  return (
    <div className="product-card">
      <div className="product-image">
        <img
          src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTk0fMXULgYB6Vaw4xZF_5VtDQc5q03DSXTvBiyWGtMFrP0RduSde0hSqelgOlwZCtcp-2HmsIRNXn36cVMWPK46Ab4wJg0TAOz32VNFMgAu-9chFVrRUjKxg7C&usqp=CAc"
          alt="Product Image"
        />
      </div>
      <div className="product-info">
        <h1>Wireless Headphones</h1>
        <p className="price">$129.99</p>
        <p className="description">
          Wireless communication (or just wireless, when the context allows) is
          the transfer of information (telecommunication) between two or more
          points without the use of an electrical conductor, optical fiber or
          other continuous guided medium for the transfer.
        </p>
        <button onClick={() => dispatch(addItem(1))} className="btn">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Product;
