import HeroText from "../components/HeroText";
import HeroButtons from "../components/HeroButtons";

import Background from "../components/Background";
import { motion } from 'framer-motion'


// they ran rafce for this, needs plugin
const Hero = () => {
  return ( 
    // previous className (below): "flex items-start md:items-start min-h-screen overflow-hidden "
    <section className = "relative flex min-h-screen flex-col items-center bg-darkerbackground overscroll-none noscroll px-5 sm:px-10 lg:flex-row lg:items-center lg:justify-start lg:px-15">
    {/* <div h-screen max-h-screen><Spotlight /> </div> */}

    <HeroText />
    {/* <div className = "absolute z-20">
      <HeroButtons />
    </div> */}

    {/* <HeroGrid /> */}
    {/* <div className = "z-0">     
      <BackgroundBeams />
    </div> */}

    </section>
  );
};

export default Hero;