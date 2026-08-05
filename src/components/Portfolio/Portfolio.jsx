import React, { useContext } from "react";
import "./Portfolio.css";
import { Swiper, SwiperSlide } from "swiper/react"
import "swiper/css";
import Foodee from "../../img/foodee.png";
import VitTube from "../../img/vidtube.png";
import Gaming from "../../img/gaming.png";
import Cookie from "../../img/cookie.png";
import FoodMenu from "../../img/foodmenu.png";
import Milk from "../../img/milk.png";
import World from "../../img/world.png";
import Amazon from "../../img/amazon2.png";
import PortFolio from "../../img/3dportfolio.png";
import { themeContext } from "../../Context";
const Portfolio = () => {
  const theme = useContext(themeContext);
  const darkMode = theme.state.darkMode;
  return (
    <div className="portfolio" id="portfolio">
      {/* heading */}
      <span style={{color: darkMode?'white': ''}}>Recent Projects</span>
      <span>Portfolio</span>

      {/* slider */}
      <Swiper
        spaceBetween={30}
        slidesPerView={3}
        grabCursor={true}
        className="portfolio-slider"
      >
        <SwiperSlide>
          <img src={Foodee} alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={VitTube} alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Gaming} alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Cookie} alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={FoodMenu} alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Milk} alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={World} alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={Amazon} alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={PortFolio} alt="" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Portfolio;
