import { useState } from 'react';
import './App.css'
import Wolf from './Components/Wolf'
import { Canvas } from '@react-three/fiber'


const PROJECTS = [
  { year: "2020 — Ongoing", title: "Tomorrowland", img: "/background-1.png", bgColor: "#030E27" },
  { year: "2018 — Today", title: "Navy Pier", img: "/background-2.png", bgColor: "#020D26" },
  { year: "2015 — Today", title: "MSI Chicago", img: "/background-3.png", bgColor: "#021032" },
  { year: "2016", title: "This Was Louise's Phone", img: "/background-4.png", bgColor: "#06182C" },
  { year: "2012 — Today", title: "KIKK Festival 2018", img: "/background-5.png", bgColor: "#03137D" },
  { year: "2017", title: "The Kennedy Center", img: "/background-6.png", bgColor: "#0E2936" },
  { year: "2016 — Ongoing", title: "Royal Opera Of Wallonia", img: "/background-7.png", bgColor: "#680202" },
];

function App() {
  const [bgImage, setBgImage] = useState(null);
  const [bgColor, setBgColor] = useState("#15161B");
  const [activeProject, setActiveProject] = useState(null);
  return (
    <main className="min-h-screen"
      style={{ backgroundColor: bgColor }}>
      <Canvas id='main-canvas'>
        <Wolf activeProject={activeProject} />
      </Canvas>

      {bgImage && (
        <img
          key={bgImage} // This MUST change for every project to restart the animation
          src={bgImage}
          alt="Background"
          className="fixed inset-0 z-0 h-full w-full object-cover pointer-events-none animate-[zoom-fade_0.8s_ease-out_forwards]"
        />
      )}

      <section id='section-1' className='pb-20 relative overflow-hidden min-h-screen mb-30'>

        <div className="absolute md:top-0 -left-48 md:left-7 
                  w-[80vw] md:w-[40rem] h-[1px] 
                  bg-red-500/70 
                  rotate-45 origin-left 
                  translate-y-64 md:translate-y-84 
                  -z-10 pointer-events-none">
        </div>

        <div className="absolute top-0 
                -right-64 lg:right-30
                w-[20vw] max-w-[10rem] h-[1px] 
                bg-red-500/70 
                -rotate-45 origin-right 
                translate-y-32 md:translate-y-48 
                -z-10 pointer-events-none 
                transition-all duration-75">
        </div>

        {/* NAV */}
        <nav className='flex items-center justify-between px-6 md:px-10 py-5 mt-4'>
          <div className="nav-elem">
            <svg xmlns="http://www.w3.org/2000/svg" fill='white' viewBox="0 0 401.23099 116.838" className='w-[7rem]'>

              <text
                x="0"
                y="46"
                font-family="Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
                font-weight="700"
                font-size="64px"
                letter-spacing="-1.5"
              >
                WOLFSTUDIO
              </text>

              <path d="M30.4351,61.1758h-10.4155L0,116.838H10.3479L30.4351,61.1758Z"></path>

              <g transform="translate(0, 5)">
                <path d="M97.9212,84.4793c0-13.21301-7.2132-23.3924-25.54961-23.3924h-19.6172v46.7851h19.6172c18.3364,0,25.54961-10.1797,25.54961-23.3927Zm-13.3478,0c0,9.2356-5.1908,12.6737-12.404,12.6737h-6.6739v-25.3474h6.6739c7.2132,0,12.404,3.4381,12.404,12.6737Z"></path>
                <path d="M100.972,107.872h37.078v-10.6516h-24.33701v-8.0222h21.37v-10.112h-21.37v-7.348h23.73v-10.6513h-36.47099v46.7851Z"></path>
                <path d="M181.211,77.3335c0-11.7973-7.55-16.2466-19.28-16.2466h-20.29199v46.7851h12.741v-14.2919h7.55099c11.73,0,19.28-4.4493,19.28-16.2466Zm-13.213,0c0,4.5841-2.157,6.47169-7.34801,6.47169h-6.26999v-12.9434h6.26999c5.19101,0,7.34801,1.8876,7.34801,6.4717Z"></path>
                <path d="M182.601,72.0079h14.76401v35.86411h12.741v-35.86411h14.763v-10.921h-42.26801v10.921Z"></path>
                <path d="M219.575,101.66c0,4.23399,3.427,7.661,7.661,7.661,4.233,0,7.694-3.427,7.694-7.661,0-4.23331-3.461-7.69421-7.694-7.69421-4.23399,0-7.661,3.4609-7.661,7.69421Zm1.478,0c0-3.4941,2.755-6.35011,6.183-6.35011,3.427,0,6.216,2.856,6.216,6.35011,0,3.495-2.789,6.31699-6.216,6.31699-3.42799,0-6.183-2.822-6.183-6.31699Zm2.58701,3.797h2.42v-2.621h1.377l1.44501,2.621h2.621l-1.74701-3.091c.806-.336,1.41101-1.243,1.41101-2.251,0-1.781-1.14201-2.6211-3.091-2.6211h-4.436v7.9631Zm5.07401-5.309c0,.639-.403,.908-1.17601,.908h-1.478v-1.6804h1.478c.77301,0,1.17601,.2016,1.17601,.7724Z"></path>
              </g>



            </svg>
          </div>
          <div className="hidden md:flex items-center nav-elem">
            <i className="ri-arrow-right-s-line text-orange-500"></i>
            <a className='text-[0.85rem] font-normal ml-2' href="#">Our Showreel</a>
          </div>
          <div className="nav-elem">
            <i className="ri-menu-3-line text-2xl font-normal"></i>
          </div>
        </nav>

        {/* MIDDLE CONTENT */}
        {/* Changed flex-col for mobile, flex-row for desktop */}
        <div className="middle flex flex-col md:flex-row md:gap-[5rem] px-6 md:px-0">
          <div className="left w-full md:w-[50%] flex items-center justify-start md:justify-end py-10 md:py-[7rem]">
            {/* text-[4.5rem] on mobile prevents overlap, text-[7.5rem] on desktop */}
            <h1 className="font-editorial text-[4.5rem] md:text-[7.5rem] font-bold leading-[0.85] tracking-tighter text-left md:text-right opacity-90">
              We <br />Make <br />Good <br />Shit
            </h1>
          </div>
          <div className="right w-full md:w-[50%]"></div>
        </div>

        {/* BOTTOM CONTENT */}
        <div className="bottom flex flex-col md:flex-row md:gap-[6rem] px-6 md:px-0">
          <div className="left hidden md:block md:w-[50%]"></div>

          <div className="right w-full md:w-[50%]">
            <div className='max-w-[370px]'>
              <p className='text-xl md:text-2xl font-light opacity-90'>
                Wolfstudio is a multidisciplinary creative studio at the intersection of art, design and technology.
              </p>
              <p className='text-sm md:text-base opacity-50 mt-4 font-light'>
                Our goal is to deliver amazing experiences that make people talk, and build strategic value for brands, tech, entertainment, arts & culture.
              </p>

              {/* Links wrap on mobile */}
              <div className="flex flex-wrap gap-2 mt-8 md:mt-12 font-light opacity-90">
                {["Facebook", "Instagram", "Dribbble", "Twitter", "Newsletter"].map((link, i) => (
                  <a key={i} href="#" className="text-xs hover:opacity-50 transition-opacity after:content-['/'] after:ml-2 last:after:content-none">{link}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id='section-2'>
        <div className="flex flex-col px-10">

          {PROJECTS.map((project, index) => (
            <div
              key={index}
              onMouseEnter={() => {
                setBgImage(PROJECTS[index].img)
                setBgColor(PROJECTS[index].bgColor)
                setActiveProject({ ...project, index })
              }
              }
              onMouseLeave={() => {
                setBgImage(null)
                setBgColor("#15161B")
                setActiveProject(null)
              }}
              className="title py-10 flex items-start gap-10 tracking-[0.2em] opacity-30 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <span className="w-24 md:w-32 shrink-0 whitespace-nowrap pt-[0.8rem] text-[10px] text-right uppercase">
                {project.year}
              </span>
              <span className="font-thin text-7xl">
                {project.title}
              </span>
            </div>
          ))}
        </div>


      </section>

      <section id='section-3'></section>

      <section id='section-4'></section>

    </main>

  )
}

export default App
