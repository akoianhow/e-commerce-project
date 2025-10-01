import dayjs from "dayjs";
import DeliveryOptions from "./DeliveryOptions";
import { formatMoney } from "../../utils/money";
import CartItemDetails from "./CartItemDetails";
import DeliveryDate from "./DeliveryDate";
export default function OrderSummary({ deliveryOptions, cart, loadCart }) {
  return (
    <>
      <div className="order-summary">
        {deliveryOptions.length > 0 &&
          cart.map((cartItem) => {
            const selectedDeliveryOption = deliveryOptions.find(
              (deliveryOption) => {
                return deliveryOption.id === cartItem.deliveryOptionId;
              }
            );
            return (
              <div key={cartItem.productId} className="cart-item-container">
                <DeliveryDate
                  deliveryDate={selectedDeliveryOption.estimatedDeliveryTimesMs}
                />

                <div className="cart-item-details-grid">
                  <CartItemDetails cartItem={cartItem} />

                  <DeliveryOptions
                    deliveryOptions={deliveryOptions}
                    cartItem={cartItem}
                    loadCart={loadCart}
                  />
                </div>
              </div>
            );
          })}
      </div>
    </>
  );
}
