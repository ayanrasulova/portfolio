import React from "react";
import {TypewriterEffect} from "./TypewriterEffect";
// import { motion } from "motion/react";
import { motion } from "framer-motion";
import { InteractiveHoverButton } from "./ui/interactive-hover-button";
import FuzzyText from "./ui/fuzzytext";


  const wordsLine1 = [
    { text: "computer", className: "text-white" },
    { text: "science", className: "text-white" },
    { text: "@" },
    { text: "university", className: "text-white" },
    { text: "of", className: "text-white"},
    { text: "virginia", className: "text-white" },
  ];
  const wordsLine2 = [
    { text: "devops" },
    { text: "associate" },
    { text: "@" },
    { text: "fannie", className: "text-white"},
    { text: "mae,", className: "text-white" },
    { text: "&" },
    { text: "prev" },
    { text: "fullstack" },
    { text: "dev" },
    { text: "@", className: "text-white" },
    { text: "thecourseforum", className: "text-white" },
  ];
  const project = [
    { text: "see"},
    { text: "my"},
    { text: "projects"},
  ]

  const mobileLine2 = [
    { text: "devops" },
    { text: "associate" },
    { text: "@" },
    { text: "fannie", className: "text-white"},
    { text: "mae,", className: "text-white" },
  ]
  
  const mobileLine3 = [
    { text: "prev" },
    { text: "fullstack" },
    { text: "dev" },
    { text: "@"},
    { text: "thecourseforum", className: "text-white" },
  ]
  
  
const HeroText = () => {
    return ( // added pt-30 for space from top, going to try to change the font size             
        <div className="z-10 mx-auto mt-15 w-[23rem] max-w-full rounded-3xl bg-clip-text text-center md:mt-32 lg:mx-0 lg:mt-0 lg:w-[42rem] lg:text-left">


            {/* desktop */}
            <div className = "hidden flex-col items-start justify-center lg:flex">
  
                {/* <FuzzyText 
                    baseIntensity={0.06}
                    enableHover={false}
                    >
                    hi, i'm ayan
                </FuzzyText> */}
                <h1 className="text-left text-5xl font-bold tracking-tight text-white">
                    ion
                </h1>

                <div className = "flex flex-col items-start"> 
                    
                     <div className = "mt-5">
                         <TypewriterEffect words={wordsLine1} className=" text-neutral-400" continue/>
                    </div>

                    <div>
                         <TypewriterEffect words={wordsLine2} className=" text-neutral-400" delay = {2.7}/>
                    </div>

                    <div className = "mt-6 text-sm"> 
                        {/* <button className = "text-sm  hover:bg-neutral-300 hover:text-navbar text-neutral-300 rounded shadow p-1.5 mt-4"> see my projects </button> */}
                        <a href="/projects"><InteractiveHoverButton>see my projects</InteractiveHoverButton></a>
                    </div>                    
                </div>
            </div>


            {/* mobile */}
            <div className ="padded-box mt-5 flex flex-col items-center space-y-0.3 text-center lg:hidden">
                <h1 className="mt-50 text-5xl font-bold tracking-tight text-white">
                    ion
                </h1>

                <div className = "flex flex-col items-center pt-3"> 

                    <div className = "mt-2 text-sm">
                         <TypewriterEffect words={wordsLine1} className=" text-neutral-400" continue/>
                    </div>

                    <div className = "pt-1.5 text-sm">
                         <TypewriterEffect words={mobileLine2} className=" text-neutral-400" delay = {2.7} continue/>
                    </div>

                    <div className = "text-sm">
                         <TypewriterEffect words={mobileLine3} className=" text-neutral-400" delay = {5.4}/>
                    </div>

                    <div className = "absolute mt-15 pt-9 text-sm">
                        <a href = "/projects"> <InteractiveHoverButton>see my projects</InteractiveHoverButton> </a> 
                    </div>   

                </div>
            </div>
        </div>
    )
}

export default HeroText