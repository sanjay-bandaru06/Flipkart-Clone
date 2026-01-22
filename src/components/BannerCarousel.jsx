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
        <img src="https://via.placeholder.com/1200x300?text=Samsung+Galaxy+S25+" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="https://via.placeholder.com/1200x300?text=Big+Deals" />
      </SwiperSlide>

      <SwiperSlide>
        <img src="https://via.placeholder.com/1200x300?text=Top+Offers" />
      </SwiperSlide>
    </Swiper>
  );
}
