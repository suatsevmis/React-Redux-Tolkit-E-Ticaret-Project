import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { getCartTotal } from "../redux/cartSlice";
import CartComp from "../component/cart/CartComp";

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { carts, totalAmount, itemCount } = useSelector((state) => state.carts);

  console.log(carts, totalAmount, itemCount, "carts");
  useEffect(() => {
    dispatch(getCartTotal());
  }, [dispatch]);

  return (
    <div>
      {carts?.length > 0 ? (
        <div>
          {carts?.map((cart, i) => (
            <CartComp key={i} cart={cart} />
          ))}
          <div className="w-fit ml-auto my-6 flex items-center gap-4 border-2 bg-gray-200 border-gray-300 px-6 py-4 rounded-xl shadow-sm text-xl font-bold text-gray-800">
            Toplam Tutar :{" "}
            <span className="font-black text-3xl text-green-600">
              {totalAmount?.toFixed(2)} TL
            </span>
          </div>
        </div>
      ) : (
        <div className="my-16 mx-auto max-w-lg flex flex-col items-center justify-center text-center border-2 bg-gray-200 border-gray-300 p-10 rounded-2xl shadow-sm">
          <div className="text-3xl font-black text-gray-800 mb-3">
            Sepetiniz Şu An Boş
          </div>
          <p className="text-gray-600 text-base mb-6">
            Sepetinizde henüz ürün bulunmuyor. Fırsatları keşfetmek ve
            alışverişe başlamak için ana sayfaya dönebilirsiniz.
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-red-500 hover:bg-red-600 text-white font-bold text-lg px-8 py-3.5 rounded-xl cursor-pointer transition-all shadow-sm"
          >
            Alışverişe Başla
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
