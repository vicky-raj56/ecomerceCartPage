import React from "react";
import { useDispatch, useSelector } from "react-redux";
import SingleCart from "../components/SingleCart";
import ToatalAmount from "../components/ToatalAmount";
import { allClearCart } from "../app/CartSlice/cartSlice";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const cartDatata = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleClickToClearAllCarts() {
    dispatch(allClearCart());
    navigate("/");
  }
  return (
    <div>
      {/* <h1>Clearall</h1> */}
      <div className="Carts max-w-7xl   mx-auto py-10">
        <h1
          className="text-end ml-65 px-3 p-2 bg-blue-500 text-lg font-semibold inline-block rounded-lg cursor-pointer hover:bg-blue-400"
          onClick={handleClickToClearAllCarts}
        >
          ClearAll
        </h1>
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
