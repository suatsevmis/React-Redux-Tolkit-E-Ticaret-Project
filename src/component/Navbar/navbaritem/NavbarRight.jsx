import React, { useEffect, useState } from "react";
import { BiSearchAlt2 } from "react-icons/bi";
import { FaRegHeart } from "react-icons/fa6";
import { SlBasket } from "react-icons/sl";
import { useDispatch, useSelector } from "react-redux";
import { getCartTotal } from "../../../redux/cartSlice";
import { useNavigate } from "react-router-dom";

const NavbarRight = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { itemCount, carts } = useSelector((state) => state.carts);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    dispatch(getCartTotal());
  }, [dispatch, carts]);

  const searchFunc = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`search/${keyword}`);
      setKeyword("");
    }
  };

  return (
    <div className="flex items-center gap-6">
      <form
        onSubmit={searchFunc}
        className="flex items-center border p-3 rounded-full bg-gray-200"
      >
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="bg-gray-200 outline-none"
          type="text"
          placeholder="Arama Yapınız..."
        />
      </form>
      <BiSearchAlt2 onClick={searchFunc} className="cursor-pointer" size={28} />
      <div onClick={() => navigate("cart")} className="relative">
        <div className="absolute -top-3 -right-3  bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center ">
          {" "}
          {itemCount}{" "}
        </div>
        <SlBasket size={28} />
      </div>
    </div>
  );
};

export default NavbarRight;
