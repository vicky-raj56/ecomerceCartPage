import React from "react";
import { useSelector } from "react-redux";
import SingleCart from "../components/SingleCart";
import ToatalAmount from "../components/ToatalAmount";

function CartPage() {
  const cartDatata = useSelector((state) => state.cart.items);
  return (
    <div>
      <div className="Carts max-w-7xl  mx-auto py-10">
        {cartDatata.map((item) => (
          <div className="cart" key={item.id}>
            <SingleCart data={item} />
          </div>
        ))}
        <ToatalAmount />
      </div>
    </div>
  );
}

export default CartPage;
