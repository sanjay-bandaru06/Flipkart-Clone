import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./styles/Carousel.css";

export default function BannerCarousel() {
  return (
    <Swiper
      modules={[Navigation, Autoplay]}
      navigation
      autoplay={{ delay: 3000 }}
      loop
      className="banner-swiper"
    >
      <SwiperSlide>
        <img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/67a2ccf700aeef6a.jpg?q=60" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/cfde6a9e800a107a.png?q=60" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/54fe7fb6e06da4cf.png?q=60" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/fa52321c1a397bd4.png?q=60" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/2ec5357fa1787447.jpg?q=60" />
      </SwiperSlide>
    </Swiper>
  );
}
