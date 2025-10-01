import { Link } from "react-router";
import CheckoutIconLock from "./../../../public/images/icons/checkout-lock-icon.png";
import MobileLogo from "./../../../public/images/mobile-logo.png";
import Logo from "./../../../public/images/logo.png";

export default function CheckoutHeader({ cart }) {
  let totalQty = 0;

  cart.forEach((cartItem) => {
    totalQty += cartItem.quantity;
  });
  return (
    <>
      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <Link to="/">
              <img className="logo" src={Logo} />
              <img className="mobile-logo" src={MobileLogo} />
            </Link>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (
            <Link className="return-to-home-link" to="/">
              {totalQty} items
            </Link>
            )
          </div>

          <div className="checkout-header-right-section">
            <img src={CheckoutIconLock} />
          </div>
        </div>
      </div>
    </>
  );
}
