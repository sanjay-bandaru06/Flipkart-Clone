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
        <img src="https://rukminim2.flixcart.com/fk-p-flap/960/160/image/fa52321c1a397bd4.png?q=60" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="https://rukminim2.flixcart.com/fk-p-flap/2020/340/image/1338bd4fc60390d8.jpg?q=60" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="https://rukminim2.flixcart.com/fk-p-flap/2020/340/image/36a32883667b013d.png?q=60" />
      </SwiperSlide>
    </Swiper>
  );
}
