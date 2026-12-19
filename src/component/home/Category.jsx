import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCategories } from "../../redux/categorySlice";

const Category = ({ setCategory }) => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state) => state.categories);

  console.log(categories, "categories");

  useEffect(() => {
    dispatch(getCategories());
  }, []);

  return (
    <div className="w-1/6  bg-gray-100 p-5 rounded-l shadow-sm  min-w-70 h-fit">
      <div className=" border-b border-gray-300 px-2 pb-2  text-xl tracking-wider text-gray-950 font-bold ">
        {" "}
        KATEGORİ
      </div>
      {categories?.map((category, i) => (
        <div
          onClick={() => setCategory(category)}
          className=" flex flex-col gap-1 text-xl  cursor-pointer hover:bg-gray-300 p-2 whitespace-nowrap"
          key={i}
        >
          {category}
        </div>
      ))}
    </div>
  );
};

export default Category;
