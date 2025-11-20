import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchProduct } from './redux/productSlice';
import { addItem , removeItem} from "./redux/slice";

function Card() {

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchProduct());
    }, []);

    const selector = useSelector((state) => state.products.items);
    const status = useSelector((state) => state.products.status);

    const cartCount = useSelector((state) => state.card.items);
  console.log(cartCount.length);

    if (status === "loading") return <h2>Loading...</h2>;
    if (status === "failed") return <h2>Error loading data</h2>;

    return (
        <div className="cards">
            {selector.length > 0 && selector.map((item) => (
                    <div className="card" key={item.id}>
                        <img src={item.thumbnail} alt="" />
                        <div className="contaaint">
                            <div className="title">{item.title}</div>
                            <div className="price">${item.price}</div>
                            <div className="rating">⭐{item.rating}</div>
                        </div>
                        {
                            cartCount.find(cartItem => cartItem.id === item.id) ?
                            <button style={{backgroundColor: 'gray'}}
                            onClick={()=>dispatch(removeItem(item))}>Remove from cart</button> :
                            <button onClick={()=>dispatch(addItem(item))}>Add to Cart</button>
                        }
                        
                    </div>
                ))
            }
        </div>
    );
}

export default Card;
