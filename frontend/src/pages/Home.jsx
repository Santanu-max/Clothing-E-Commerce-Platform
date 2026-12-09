
import React from "react";
import HeroSlider from "../components/HeroSlider.jsx";
import Product from "./Product.jsx";
import OurPolicy from "../components/OurPolicy.jsx";
import NewLetterBox from "../components/NewLetterBox.jsx";
import Footer from "../components/Footer.jsx";
import Ai from "../components/Ai.jsx";

function Home() {
  return (
    <div className="relative z-0 min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-[#0a121a] via-[#0d1b24] to-[#0a1520] pt-[70px] pb-[62px] md:pb-0">

      {/* Hero Slider */}
      <div className="relative z-0 w-full">
        <HeroSlider />
      </div>

      {/* Homepage Sections */}
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-4 pt-8 sm:gap-16 sm:px-6 sm:pt-10 lg:gap-20 lg:px-8">

        {/* Products */}
        <section>
          <Product />
        </section>

        {/* Our Policy */}
        <section>
          <OurPolicy />
        </section>

        {/* Newsletter */}
        <section>
          <NewLetterBox />
        </section>

      </main>

      {/* Footer */}
      <Footer />

      {/* AI Assistant */}
      <Ai />

    </div>
  );
}

export default Home;
