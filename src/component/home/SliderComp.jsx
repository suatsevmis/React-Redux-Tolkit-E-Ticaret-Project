import React from "react";
import * as SliderModule from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Slider =
  SliderModule.default?.default || SliderModule.default || SliderModule;

const SliderComp = () => {
  const settings = {
    //dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div>
      <Slider {...settings}>
        <div className=" flex! flex-col md:flex-row items-center justify-center bg-gray-50 px-6">
          <div className="">
            <div className="text-6xl font-bold"> Saf Konfor. Net Duruş.</div>
            <div className="tex-lg my-">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos
              tenetur voluptates, ab sed nam sapiente. Repudiandae quae quaerat
              dolorum ad quos accusamus. Voluptate itaque beatae exercitationem
              quae neque quas hic?
            </div>
            <div className=" border rounded-full cursor-pointer text-2xl w-75 h-16 flex items-center justify-center bg-gray-200">
              İncele
            </div>
          </div>
          <img
            className="w-112.5 h-112.5 object-contain mix-blend-multiply brightness-110 contrast-110"
            src="https://img.sportinn.com.tr/nike-air-force-1-07-kadin-sneaker-ayakkabi-dd8959-001-178544-46-B.png"
            alt=""
          />
        </div>
        <div className=" flex! flex-col md:flex-row items-center justify-center bg-gray-100 px-6">
          <div className="">
            <div className="text-6xl font-bold">
              {" "}
              İkonik Tasarım. Maksimum Rahatlık.
            </div>
            <div className="text-lg my-5">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos
              tenetur voluptates, ab sed nam sapiente. Repudiandae quae quaerat
              dolorum ad quos accusamus. Voluptate itaque beatae exercitationem
              quae neque quas hic?
            </div>
            <div className=" border rounded-full cursor-pointer text-2xl w-75 h-16 flex items-center justify-center bg-gray-100">
              İncele
            </div>
          </div>
          <img
            className="w-112.5 h-112.5 object-contain mix-blend-multiply brightness-110 contrast-110"
            src="https://img.sportinn.com.tr/nike-air-force-1-07-kadin-sneaker-ayakkabi-dd8959-100-83767-46-B.jpg"
            alt=""
          />
        </div>
      </Slider>
    </div>
  );
};

export default SliderComp;
