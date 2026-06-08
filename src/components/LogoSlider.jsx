import React from "react";
import "./components.css";

export const LogoSlider = ({
  logos,
  speed = 35,
  direction = "left",
  className = "",
  pauseOnHover = false,
}) => {
  // Duplicate the logos to create a seamless loop
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className={`logo-slider w-full overflow-hidden ${className}`}>
      <div
        className="logo-slider__container relative w-full"
        data-direction={direction}
        data-pause-on-hover={pauseOnHover}
        style={{
          "--speed": `${speed}s`,
        }}
      >
        <div className="logo-slider__track">
          {duplicatedLogos.map((logo, index) => (
            <div key={index} className="logo-slider__item">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

LogoSlider.displayName = "LogoSlider";
export default LogoSlider;
