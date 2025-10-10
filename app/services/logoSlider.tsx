"use client"

import Slider from "react-infinite-logo-slider"

const LogoSlider = () => {
  return (
    <div className="py-10 bg-background">
      <Slider
        width="200px"
        duration={40}
        toRight={false} // change to true if you want reverse direction
        pauseOnHover={true}
        blurBorders={false}
        blurBorderColor={"#fff"}
      >
        {/* === Logos here === */}
        <Slider.Slide>
          <img src="/gae-logo.png" alt="Logo 1" className="w-36" />
        </Slider.Slide>

        <Slider.Slide>
          <img src="/gae-logo.png" alt="Logo 2" className="w-36" />
        </Slider.Slide>

        <Slider.Slide>
          <img src="/gae-logo.png" alt="Logo 3" className="w-36" />
        </Slider.Slide>

        <Slider.Slide>
          <img src="/gae-logo.png" alt="Logo 4" className="w-36" />
        </Slider.Slide>

        <Slider.Slide>
          <img src="/gae-logoSvg.svg" alt="Logo 5" className="w-36" />
        </Slider.Slide>

        {/* You can even add text or React elements */}
        {/* <Slider.Slide>
          <div className="text-lg font-semibold text-primary">+ Plus de partenaires</div>
        </Slider.Slide> */}
      </Slider>
    </div>
  )
}

export default LogoSlider
