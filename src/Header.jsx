import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Header() {

  // Redux se value lana
  const cartCount = useSelector((state) => state.card.items);


  return (
    <div>
      <header>
        <div className="logo">MyStore</div>
        <nav>
          <Link to="/">Home</Link>
          {/* <a href="#">Home</a> */}
          <a href="#">Products</a>
          <a href="#">Contact</a>

          {/* Cart Icon with Redux Count */}
          <Link to="/cartList"><i className="fa fa-shopping-cart">
            <span>{cartCount.length ?cartCount.length:0}</span></i>
          </Link>
            
        </nav>
      </header>
    </div>
  );
}

export default Header;
