"use client"

import Slider from "react-infinite-logo-slider"

const LogoSlider = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-background via-background/80 to-muted/40 text-center">
      <div className="container mx-auto px-6">
        {/* Section title */}
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Ils nous font confiance 
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-10">
          De nombreuses entreprises et partenaires collaborent avec <span className="">Call Gae</span> pour offrir un service client exceptionnel et une prospection efficace.
        </p>

        {/* Logo Slider */}
        <div className="py-6">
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
          <img src="https://img.freepik.com/vecteurs-libre/vecteur-degrade-logo-colore-oiseau_343694-1365.jpg?semt=ais_hybrid&w=740&q=80" alt="Logo 2" className="w-36" />
        </Slider.Slide>

        <Slider.Slide>
          <img src="https://img.freepik.com/vecteurs-premium/tracteur-industrie-agricole-agricole-industrie-agricole-conception-logo-vectoriel-libre_1028816-418.jpg" alt="Logo 3" className="w-36" />
        </Slider.Slide>

        <Slider.Slide>
          <img src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/agriculture-logo-design-template-7ec6b05615bf6da4c81fd7670b7b8dc0_screen.jpg?ts=1707480433" alt="Logo 4" className="w-36" />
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
      </div>
    </section>
  )
}

export default LogoSlider
