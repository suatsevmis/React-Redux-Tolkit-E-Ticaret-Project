import React from "react";
import { removeFromCart } from "../../redux/cartSlice";
import { useDispatch } from "react-redux";

const CartComp = ({ cart }) => {
  const dispatch = useDispatch();
  return (
    <div className="my-5 border-2 bg-gray-200 border-gray-300 p-4 rounded-xl shadow-sm flex items-center justify-between">
      <div className="flex items-center gap-6">
        <img
          className="w-37.5 h-37.5 object-contain bg-white p-2 rounded-xl border border-gray-200 shadow-sm"
          src={cart?.image}
          alt=""
        />
        <div>
          <div className="font-black text-lg text-gray-800">{cart?.title}</div>
          <div>{cart?.description}</div>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="font-bold text-2xl bg-gray-200">
          {cart?.price} TL ({cart?.quantity})
        </div>
        <div
          onClick={() => dispatch(removeFromCart(cart?.id))}
          className="rounded-lg hover:bg-red-600 bg-red-500 text-white cursor-pointer text-xl w-37.5 h-16 flex items-center justify-center"
        >
          Ürünü Sil
        </div>
      </div>
    </div>
  );
};

export default CartComp;
