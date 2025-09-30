import dayjs from "dayjs";
export default function DeliveryDate({ deliveryDate }) {
  return (
    <>
      <div className="delivery-date">
        Delivery date: {dayjs(deliveryDate).format("dddd, MMMM D")}
      </div>
    </>
  );
}
