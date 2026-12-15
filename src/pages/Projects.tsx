import React from "react";
import Navbar from "../sections/Navbar";
import Footer from "../sections/Footer";
import { LinkPreview } from "../components/ui/link-preview";

//image imports 
import thistleImg from "../assets/projects/thistle.jpg"
import thistleThumb from "../assets/projects/thumbnailthistle.png"

import bigironImg from "../assets/projects/bigiron.jpg"
import bigironThumb from "../assets/projects/thumbnailbigiron.png"

import doctorhooImg from "../assets/projects/doctorhoo.jpg"
import doctorhooThumb from "../assets/projects/thumbnaildoctorhoo.png"

import posturepalImg from "../assets/projects/posturepal.jpg"
import posturepalThumb from "../assets/projects/thumbnailposturepal.png"

import gamePreview from "../assets/projects/gamepreview.jpg"

import terminal from "../assets/projects/terminal.jpg"
import temp from "../assets/projects/horse_loop_punctuation.gif"
import detectiveGame from "../assets/projects/detectivegame.gif"


const projects = [
  {
    index: 1,
    name: "a goodman is dead",
    description: "singleplayer noir murder-mystery narrative game",
    image: detectiveGame,
    image2: detectiveGame,
    tags: ["Godot", "GDScript", "Aseprite", "Writing"],
    devpost: "https://github.com/ayanrasulova/a-goodman-is-dead",
    hasLink: true,
  },
  {
    index: 2,
    name: "thistle (1st place)",
    description: "turning your hand movements into brushstrokes with computer vision (first place overall winner girls who hack 2025)",
    image: thistleImg,
    image2: thistleThumb, 
    tags: ["React", "Python", "Bootstrap", "CSS", "Flask", "Javascript", "Mediapipe", "Node.JS", "OpenCV"],
    devpost: "https://devpost.com/software/thistle-m0so3n",
    hasLink: true,
  },
  {
    index: 3,
    name: "big iron",
    description: "computer-vision powered prosthetic limb (<$40 budget)",
    image: bigironImg,
    image2: bigironThumb,
    tags: ["Python", "YoloV5", "C++", "Arduino", "PyTorch", "Ultralytics"],
    devpost: "https://devpost.com/software/big-iron",
    hasLink: true,
  },
  {
    index: 4,
    name: "doctor hoo (1st place)",
    description: "user-friendly medical chatbot for uva's health department (first place health track hoohacks 2024)",
    image: doctorhooImg,
    image2: doctorhooThumb,
    tags: ["React", "Python", "OpenAI", "SQL", "JavaScript", "Django", "HTML", "CSS", "Vite"],
    devpost: "https://devpost.com/software/doctor-hoo",
    hasLink: true,
  },
  {
    index: 5,
    name: "posturepal",
    description: "the smart, wearable posture assistant that uses imu technology to track and correct posture in real-time.",
    image: posturepalImg,
    image2: posturepalThumb,
    tags: ["React", "Python", "Django", "Flask", "Javascript", "Matplotlib", "HTML", "CSS"],
    devpost: "https://devpost.com/software/posturepal-r42f0l",
    hasLink: true,
  },
  {
    index: 6,
    name: "work in progress game",
    description: "coming soon... currently in development :)",
    image: gamePreview,
    image2: gamePreview,
    tags: ["Godot", "GDScript", "Adobe Photoshop", "Audacity"],
    devpost: "https://github.com/ayanrasulova/pixel-car-game",
    hasLink: false,
  },
  {
    index: 7,
    name: "homelab",
    description: "homelab running ubuntu distro, with file & media storage, self hosting, identity & access management",
    image: terminal,
    image2: terminal,
    tags: ["Linux", "Bash", "Networking", "Docker"],
    devpost: "https://github.com/ayanrasulova/pixel-car-game",
    hasLink: false,
  },
  {
    index: 8,
    name: "coming soon...",
    description: "more projects coming soon...",
    image: temp,
    image2: temp,
    tags: ["more projects soon..."],
    devpost: "",
    hasLink: false,
  },

];


const Projects = () => {
  return (
    <div className = "container mx-auto max-w-7xl">
        <div className = "z-30"><Navbar /> </div>
        <div className = "z-30"><Footer /> </div>

        <section className = "relative flex flex-col bg-black min-h-screen overscroll-none noscroll px-5 sm:px-8 lg:px-16"> 
          <div className="z-10  md:my-auto items-start md:text-left rounded-3xl bg-clip-text  mt-15 md:mt-16 md:mb-1.5 pl-0 ml-0"> 
            <div className = "flex flex-col items-center"> 
              <p className = "mt-6 md:mt-0 lg:mt-0 text-2xl text-white"> &gt; projects </p>
                <p className = "text-center pl-2 pr-2 md:pl-25 md:pr-25 mt-2 mb-5 text-neutral-400"> highlights from hackathons & independent work </p>
                

                <div className = "pb-20 container mx-auto max-w-7xl">

                {/* displaying projects */}
                  <div className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6">

                    {projects.map((project, key) => (
                      <div key={key} 
                      className = "group rounded-xl bg-darkerbackground overflow-hidden"> 
                        
                        {/* project titles */}
                        <div className = "mx-4 my-3 text-white text-xl object-cover transition-transform duration-500 group-hover:scale-101 w-full height-full"> {project.name} </div>
                        
                        {project.hasLink ? (
                          <LinkPreview
                            url={project.devpost}
                            imageSrc={project.image2}
                            isStatic={true}
                            className="block"
                            width={150}
                            height={80}
                          >
                            <div className="h-48 relative overflow-hidden">
                              <img
                                src={project.image}
                                alt={project.name}
                                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-107"
                              />

                              <div className="absolute inset-0 z-10 flex  p-4  text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                                <p className="text-sm">{project.description}</p>
                              </div>

                              <div className="absolute inset-0 bg-black/80 opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
                            </div>
                          </LinkPreview>
                        ) : (
                          <div className="block">
                            <div className="h-48 relative overflow-hidden">
                              <img
                                src={project.image}
                                alt={project.name}
                                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-107"
                              />

                              <div className="absolute inset-0 z-10 flex  p-4  text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                                <p className="text-sm">{project.description}</p>
                              </div>

                              <div className="absolute inset-0 bg-black/80 opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
                            </div>
                          </div>
                        )}

                        {/* tags */}
                          <div className = "p-4"> 
                            <div className = "flex flex-wrap gap-1"> 
                              {project.tags.map((tag) => (
                                <div className = "rounded px-2 py-0.5 border rounded-2xl text-neutral-400 text-xs"> {tag} </div>

                              ))}
                            </div>
                          </div>

                      </div>
                    ))}

                  </div>
                </div>

            </div>
          </div>
        </section>
        
    </div>
  )
}

export default Projects;