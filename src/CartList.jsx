import { useDispatch, useSelector } from "react-redux";
import { removeItem } from "./redux/slice";
import Header from "./Header";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { clearAllItems} from "./redux/slice";

function CartList() {

    const cartSelector = useSelector((state) => state.card.items);
    const navigate = useNavigate()

    const [quantities, setQuantities] = useState(
        cartSelector.reduce((acc, item) => {
            acc[item.id] = 1;
            return acc;
        }, {})
    );

    const dispatch = useDispatch();

    const handleQuantityChange = (id, value) => {
        const qty = Math.max(1, parseInt(value) || 1);

        setQuantities({
            ...quantities,
            [id]: qty,
        });
    };

    const handlePlaceOrder=() =>{
        localStorage.clear();
        dispatch(clearAllItems())
        alert("Order was Placed");
        navigate("/")
    }

    const totalPrice = cartSelector.reduce((sum, item) => {
        return sum + item.price * (quantities[item.id] || 1);
    }, 0);

    return (
        <>
            <Header />

            <div className="cart-container">
                <div className="cart-header">
                    <h2>Your Cart Items</h2>
                    <span>{cartSelector.length} items</span>
                </div>

                {cartSelector.length > 0 ? (
                    cartSelector.map((item) => (
                        <div className="cart-item" key={item.id}>

                            <div className="item-info">
                                <img src={item.thumbnail} alt="product" />
                                <div className="item-details">
                                    <h4>{item.title}</h4>
                                    <p>{item.brand}</p>
                                </div>
                            </div>

                            <div className="item-actions">
                                <span className="price">
                                    ${item.price * quantities[item.id]}
                                </span>

                            </div>

                            <div className="quantity">
                                <input
                                    type="number"
                                    min="1"
                                    value={quantities[item.id]}
                                    onChange={(e) =>
                                        handleQuantityChange(
                                            item.id,
                                            e.target.value
                                        )
                                    }
                                />
                            </div>

                            <button
                                onClick={() => dispatch(removeItem(item))}
                                className="remove-btn"
                            >
                                Remove
                            </button>

                        </div>
                    ))
                ) : (
                    <p>No items in your cart.</p>
                )}
                
                <div className="cart-total">
                    <h3>Total: ${totalPrice.toFixed(2)}</h3>
                </div>

                <button className="place-order" onClick={handlePlaceOrder}>Place Order</button>
            </div>
        </>
    );
}

export default CartList;
