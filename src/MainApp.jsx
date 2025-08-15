import './App.css'
import { useRef, useEffect, useState } from 'react'
import Typewrite from 'typewriter-effect'
import { ToastContainer, toast } from "react-toastify";
import copy from 'copy-to-clipboard';

import "react-toastify/dist/ReactToastify.css";
import my_image from './assets/me.jpg'
import lang1 from './assets/1.svg'
import lang2 from './assets/2.svg'
import lang3 from './assets/3.svg'
import lang4 from './assets/4.svg'
import lang5 from './assets/5.svg'
import lang6 from './assets/6.svg'
import lang7 from './assets/7.svg'
import lang8 from './assets/8.svg'
import lang9 from './assets/9.svg'
import proj1 from './assets/proj1.png'
import proj2 from './assets/proj2.png'
import proj3 from './assets/proj3.png'
import proj4 from './assets/proj4.png'
import web from './assets/web.svg'
import linkedin from './assets/linkedin.svg'
import xcom from './assets/x.svg'
import fb from './assets/fb.svg'
import git from './assets/git.svg'
import edu from './assets/education.svg'
import interest from './assets/interest.svg'
import dls from './assets/dls.svg'
import usc from './assets/usc.svg'
import phone from './assets/phone.svg'
import email from './assets/email.svg'

const languages = [

{ src: lang1, name: "C Programming" },
{ src: lang2, name: "HTML" },
{ src: lang3, name: "CSS" },
{ src: lang4, name: "JavaScript" },
{ src: lang5, name: "ReactJS" },
{ src: lang6, name: "PHP" },
{ src: lang7, name: "MySQL" },
{ src: lang8, name: "Tailwind" },
{ src: lang9, name: "Bootstrap" }

]

const projects = [

{ name: "Stan tripleS", src: proj1, web: "https://shironium09.github.io/stantripleS/tripleS.html", git: "https://github.com/Shironium09/stantripleS.git", type: 1, description: "My first personal project that is based on my favorite kpop group. It mostly features HTML and CSS with little to no JavaScript due to the lack of knowledge and capabilities at that time."},
{ name: "Pokedex (JS Fetch)", src: proj2, web: "https://shironium09.github.io/Pokedex-API-Project/", git: "https://github.com/Shironium09/Pokedex-API-Project.git", type: 1, description: "A very small project that showcases my CSS skills and JavaScript. This was not only a very small project but served as a practice for Web Development 1 class all about API fetching and CSS styling."},
{ name: "Stan tripleS V.2", src: proj3, web: "https://stantriple-sv2.vercel.app/", git: "https://github.com/Shironium09/stantripleSv2.git", type: 1, description: "The second iteration of my very first perosnal project. It features a more reposnsive design as well as integrating a lot of JavaScript elements that help elevate the user interface by making it more simple and interactive."},
{ name: "Cebu Plant Depot", src: proj4 ,web: "https://cebuplantdepot.dcism.org/Cebu_Plant_Depot/", git: "https://github.com/24102070/Cebu_Plant_Depot.git", type: 2, description: "A POS and Inventory System that is made to help in the automation of the business process of Cebu Plant Depot. This is made with Vanilla HTML and JavaScript alongside Bootstrap for the CSS. It also contains backend implementation with PHP and MySQL."}

]

function Nav(){

const [popUp, setpopUp] = useState(false);

  return(
  <>
    <div className="mt-5 top-0 left-0 right-0 bg-opacity-90 z-40 transition-all duration-300">
      <div className="flex justify-center py-4">
        <div className="inline-flex space-x-8">
          <div><a className="optionButton navitem text-2xl" href="#home">Home</a></div>
          <div><a className="optionButton navitem text-2xl" href="#experience">Experience</a></div>
          <div><a className="optionButton navitem text-2xl" href="#projects">Projects</a></div>
          <div><a className="optionButton navitem text-2xl" href="#more">More</a></div>
          <div><a className="optionButton navitem text-2xl" onClick={() => setpopUp(true)}>Contact</a></div>
        </div>
      </div>
    </div>
  {popUp&&
  <div className="fixed inset-0 flex justify-center items-center z-50">
      <div 
        className="absolute inset-0 backdrop-blur-xl"
        onClick={() => setpopUp(false)}
      ></div>

    <div className="relative z-50 transition-all duration-500 ease-in-out animate-fadeIn animante-fadeOut">
      <div className="card w-200 h-100 rounded-2xl border-3">
        <div className="flex">
          <div className="p-10 w-170">
            <h1 className="text-5xl font-bold">Dustin Jesse Balansag</h1>
            <h1 className="text-2xl">BS Computer Science</h1>
            <h1 className="text-2xl">University of San Carlos</h1>
              <div className="mt-25 space-y-3">
                <div className="flex space-x-3">
                  <div><img src={phone} className="w-8"/></div>
                  <div><h2 className="number text-1xl cursor-pointer hover:text-blue-400 transition-colors" onClick={() => {
                    copy('09632120444');
                  }}>(+63) 963 212 0444</h2></div>
                </div>
              <div className="flex space-x-3">
                <div><img src={email} className="w-8"/></div>
                <div><h2 className="text-1xl"><a href="https://mail.google.com/mail/?view=cm&fs=1&to=dustinj.bal09@gmail.com&su=CONTACTED_FROM_PORTFOLIO" target="_blank">dustinj.bal09@gmail.com</a></h2></div>
              </div>
              <div className="flex space-x-3">
                <div><img src={edu} className="w-8"/></div>
                <div><h2 className="text-1xl"><a href="https://mail.google.com/mail/?view=cm&fs=1&to=24101770@usc.edu.ph&su=CONTACTED_FROM_PORTFOLIO" target="_blank">24101770@usc.edu.ph</a></h2></div>
              </div>
            </div>
          </div>
          <div className="bg-white w-1 h-99"></div>
          <div className="text-right p-5">
            <button className="optionButton transition-all" onClick={() => setpopUp(false)}><h1 className="text-white text-4xl">✖</h1></button>
              <div className="card1 border-3 w-40 h-40 rounded-full mt-10"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
  }
  </>
  );
}

function Welcome(){
return(
<>
<div className="mt-35 mb-20 flex justify-center" id="home">
  <div className="inline-flex items-center space-x-15 shadow">
    <div>
      <img src={my_image} alt="me" className="rounded-full w-60"></img>
    </div>
    <div className="content-center">
      <h1 className="text-8xl font-bold">HELLO, WELCOME!</h1>
      <h2 className="text-3xl text-white"><Typewrite options={{strings: ['I am Dustin Jesse Balansag!', 'A Computer Science Student!'], autoStart: true, loop: true, delay: 30, deleteSpeed: 30}}/></h2>
    </div>
  </div>
</div>
</>
);
}

function Languages(){

const carouselRef = useRef(null);
const [current, setCurrent] = useState(0);

useEffect(() => {

if(!carouselRef.current) return;

const items = carouselRef.current.querySelectorAll('.carousel-element');

for (let i = 0; i < items.length; i++){

  const item = items[i];

if (i === current){
  item.style.left = '50%';
  item.style.transform = 'translateX(-50%) scale(1)';
  item.style.filter = 'none';
  item.style.zIndex = '2';
  item.style.opacity = '1';
  item.style.transition = 'all 0.3s ease';
} 
else{
  const offset = (i - current) * 300;
  item.style.left = '50%';
  item.style.transform = `translateX(calc(${offset}px - 50%)) scale(0.9)`;
  item.style.filter = 'blur(5px)';
  item.style.zIndex = '1';
  item.style.opacity = '0.8';
  item.style.boxShadow = 'none';
  item.style.transition = 'all 0.3s ease';
}
}}, [current]);

return(
<>
<div className="mt-80 text-center" id="experience">
  <div>
    <h1 className="text-6xl font-bold">LANGUAGES AND FRAMEWORKS</h1>
    <h2 className="text-2xl mt-5">Progamming Languages and Frameworks I Have Used and Currently Learning</h2>
  </div>
  <div ref={carouselRef} className="carousel-container relative mt-15 mb-10 overflow-x-hidden h-[380px] items-center flex">
  {languages.map((lang, index) => (
    <div key={index} className="carousel-element bg-white p-10 absolute rounded-2xl transition-all duration-300 w-[280px]">
      <img src={lang.src} id={lang.name} className="w-full h-auto" />
      <h1 className="text-black text-2xl mt-5">{lang.name}</h1>
    </div>
  ))}
</div>
  <div className="flex justify-center space-x-3">
    <div><button id="prev" className="text-6xl transition-all" onClick = {() => {
      if(current > 0){
        setCurrent(current - 1)
      }
      else{
        setCurrent(languages.length - 1);
      }
    }}>←</button></div>
    <div><button className="text-6xl mt-1">•</button></div>
    <div><button id="next" className="text-6xl transition-all" onClick = {() => {
      if(current < languages.length-1){
        setCurrent(current + 1)
      }
      else{
        setCurrent(0);
      }
    }}>→</button></div>
  </div>
</div>
</>
);
}

function Projects(){

return(
<>
<div>
  <div className="text-center mt-30" id="projects">
    <h1 className="text-6xl font-bold">PROJECTS</h1>
    <h2 className="text-2xl mt-5">Projects I Have Done, Both Personal and For School</h2>
  </div>
  <div className="p-20">
  {projects.map((proj, index) => (
    <div>
    <div className="mt-20 flex space-x-8">
      <div className="">
        <a href={proj.web} target="_blank"><img src={proj.src} alt={proj.name} className="w-250 rounded-xl border-4"></img></a>
    </div>
    <div className="space-y-3 content-center w-245">
      <div className="inline-flex items-center space-x-3">
        <div><h1 className="text-5xl font-bold">{proj.name}</h1></div>
        <div className={`${proj.type == 1 ? 'bg-blue-500 ' : 'bg-green-500'} p-1 w-20 h-8 text-center rounded-full content-center`}><h3 className="text-black font-bold">{proj.type == 1 ? 'Personal' : 'School'}</h3></div>
      </div>
        <div className="flex space-x-3">
          <a href={proj.web} target='_blank'><img src={web} className="w-8"></img></a>
          <a href={proj.git} target='_blank'><img src={git} className="w-8"></img></a>
        </div>
      <div><h2>{proj.description}</h2></div>
    </div>
    </div>
    <div className="flex justify-center">
    {index < projects.length - 1 && <div className="bg-white h-[0.1px] w-200 mt-20 rounded-full"></div>}
    </div>
    </div>
  ))}
  </div>
</div>
</>
);

}

function More(){

const [option, setOption] = useState(1);

return(
<>
<div className="mt-50" id="more">
  <div className="text-center">
    <h1 className="text-6xl font-bold">MORE ABOUT ME</h1>
    <h2 className="text-2xl mt-5">Some More Details on My Background</h2>
  </div>
  <div className="flex justify-center">
    <div className="bg-white h-[0.1px] w-250 mt-20 rounded-full"></div>
  </div>
  <div className="flex space-x-5 justify-center mt-20">
    <div className="w-100 flex justify-center"><button className="optionButton font-bold text-3xl transition-all" onClick={() => setOption(1)}>Education</button></div>
    <div className="w-100 flex justify-center"><button className="optionButton font-bold text-3xl transition-all" onClick={() => setOption(2)}>Interests</button></div>
    <div className="w-100 flex justify-center"><button className="optionButton font-bold text-3xl transition-all" onClick={() => setOption(3)}>Socials</button></div>
  </div>
  <div>
    <div className="mt-20 text-center">
      <Options key={option} x={option}/>
    </div>
  </div>
</div>
</>
);

}

function Options({x}){

const [school, setSchool] = useState(1);

switch(x){

case 1:
return<>
<div className="flex justify-center transition-all duration-500 ease-in-out animate-fadeIn">
  <div className="text-center">
    <div className="flex justify-center">
      <img src={edu} className="w-40"/>
    </div>
    <div>
      <h1 className="text-4xl font-bold mt-5">MY EDUCATIONAL BACKGROUND</h1>
      <div className="flex w-300 h-150 justify-center mt-10">
        <div className="w-490 space-y-5 content-center">
          <div><button onClick={() => setSchool(1)} className="optionButton transition-all text-2xl">Senior High School</button></div>
          <div><button onClick={() => setSchool(2)} className="optionButton transition-all text-2xl">College</button></div>
        </div>
        <div className="flex items-center">
          <div className="bg-white w-1 h-50"></div>
        </div>
        <div className="p-7 w-1300">
          <School x={school}/>
        </div>
      </div>
    </div>
  </div>
</div>
</>;

case 2:
return<>
<div className="flex justify-center transition-all duration-500 ease-in-out animate-fadeIn">
  <div className="text-center">
    <div className="flex justify-center">
      <img src={interest} className="w-40"/>
    </div>
    <div>
      <h1 className="text-4xl font-bold mt-5">MY INTEREST</h1>
    </div>
    <div>
      <div className="w-230 h-100 mt-9">
        <h3 className="text-2xl text-justify">I consider myself as an explorer when it comes to my interest. I have a lot of interest that is one of the factors to my current and chosen course. One of these, which is the biggest influence, is gaming. I play a variety of games, Visual Novels, First Person Shooters, RPGs, Survival Games, and many more. I like to immerse myself if a variety of games and genres. I also like watching shows such as animes, K-dramas at times, and western shows and movies. I am also a big music fan, I listen to music almost every chance I get, which inlcudes western songs, Japanese songs, and currently, Kpop, most especially tripleS. Lastly, I love sports. I play badminton whenever I have the chance, but before, I also play other sports such as Basketball, Volleyball, and Soccer at times. For sports I like to watch but don't partake in, I am a Formula 1 fan.</h3>
      </div>
    </div>
  </div>
</div>
</>;

case 3:
return<>
<div className="transition-all duration-500 ease-in-out animate-fadeIn">
  <div>
      <h1 className="text-4xl font-bold mt-5">RELEVANT SOCIALS</h1>
  </div>
  <div>
    <div className="flex space-x-20 justify-center mt-20 h-30">
      <div><a href="https://www.linkedin.com/in/dustin-jesse-balansag-05507b378/" target="_blank"><img src={linkedin} className="optionButton transition-all w-15"/></a></div>
      <div><a href="https://github.com/Shironium09" target="_blank"><img src={git} className="optionButton transition-all w-15"/></a></div>
      <div><a href="https://x.com/OvassiveOSU" target="_blank"><img src={xcom} className="optionButton transition-all w-15"/></a></div>
      <div><a href="https://www.facebook.com/dustinjesse.balansag.5" target="_blank"><img src={fb} className="optionButton transition-all w-15"/></a></div>
    </div>
  </div>
</div>
</>;

}

}

function School({x}){

switch(x){

case 1:
return <>
<div>
  <div className="">
    <div className="flex justify-center"><img src={dls} className=" p-3 rounded-full w-50"></img></div>
    <div className="p-2"><h3 className="text-2xl text-left">In my Senior High School, I studied in De La Salle Andres Soriano Memorial College under the Science, Technology, Engineering, and Mathematics strand. During this time, I was part of 3 organizations, firstly is the Knights of the Altar where I was the president of the club. I was also a member of the Rover Scouts in our school. Lastly is the Campus Press where I was the Sports Writer, specifically Filipino, wherein I also competed for the Division's Schools Press Conference.</h3></div>
  </div>
</div>
</>;

case 2:
return <>
<div>
  <div className="">
    <div className="flex justify-center"><img src={usc} className=" p-3 rounded-full w-50"></img></div>
    <div className="p-2"><h3 className="text-2xl text-left">I am currently studying at the University of San Carlos taking Bachelor of Science in Computer Science. I am an upcoming 2nd year in this school. In my first year, I have achieved the Dean's Lister award for the First Semester as well as in the Second Semester. I am part of the Google Development Group on Campus as part of the Social Media team, advertising the group.</h3></div>
  </div>
</div>
</>;

}

}

export {Nav, Welcome, Languages, Projects, More};
