import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getSearchProduct } from "../redux/ProductSlice";
import Product from "../component/home/Product";
import Loading from "../component/Loading";

const Search = () => {
  const { keyword } = useParams();
  const dispatch = useDispatch();
  const { products, productsStatus } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(getSearchProduct(keyword));
  }, [dispatch, keyword]);

  return (
    <div className="my-10">
      <div className="text-2xl font-bold mb-6 text-gray-800">
        "<span className="text-red-500">{keyword}</span>" için arama sonuçları:
      </div>

      {productsStatus === "LOADING" ? (
        <Loading />
      ) : products?.length > 0 ? (
        <div className="flex flex-wrap">
          {products?.map((product, i) => (
            <Product key={i} product={product} />
          ))}
        </div>
      ) : (
        <div className="my-16 mx-auto max-w-lg text-center border-2 bg-gray-200 border-gray-300 p-8 rounded-2xl">
          <div className="text-xl font-bold text-gray-800">
            Aradığınız kelimeye uygun ürün bulunamadı.
          </div>
        </div>
      )}
    </div>
  );
};

export default Search;
