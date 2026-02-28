import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Navbar() {
  const cartSelector = useSelector((state) => {
    return state.cart.items;
  });
  const itemLength = cartSelector.length ? cartSelector.length : 0;

  // console.log("selector", cartSelector);

  return (
    <div className=" bg-gray-500 shadow-xl text-white sticky top-0 z-100">
      <nav className="flex items-center justify-between px-15 py-7  ">
        <h1 className="text-2xl font-bold ">
          <Link
            to={"/"}
            className="w-12 inline-block h-12 rounded-full overflow-hidden"
          >
            <img
              src="/7941375.jpg"
              alt=""
              className="w-full rounded-full h-full"
            />
          </Link>
        </h1>
        <ul className="flex items-center gap-10 text-2xl font-bold cursor-pointer">
          <li>
            {" "}
            <Link to={"/"}>Home</Link>{" "}
          </li>
          <li>Men's</li>
          <li>Men's</li>
          <li>Women's</li>
          <li>Kid's</li>
          <Link to={"/cart"}>
            <div className=" relative">
              <li>🛒 </li>
              <span className="bg-red-400 rounded-full flex items-center justify-center w-4 h-4 text-bold absolute top-0 right-0 text-xs pb-0.5">
                {itemLength}
              </span>
            </div>
          </Link>
          <li>Login</li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
