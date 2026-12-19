import React from "react";
import { useNavigate } from "react-router-dom";

const Product = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`products/${product?.id}`)}
      className="w-95 p-3 m-3 rounded-2xl shadow-md border-gray-100 bg-gray-300  relative flex flex-wrap  cursor-pointer "
    >
      <div className="text-3xl font-bold absolute ronded-md top-0 right-0  bg-gray-800 text-white p-2 m-1 ">
        {product?.price} <span className="text-sm">TL</span>
      </div>
      <img className="w-50 h-50 " src={product?.image} alt="" />
      <div className=" bg-gray-300 font-bold absolute top-16 right-2 w-41 text-right text-sm text-gray-800 line-clamp-3">
        {product?.title}
      </div>
    </div>
  );
};

export default Product;
