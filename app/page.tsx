import Image from "next/image";
import Link from "next/link";
import Logo from "/public/logo.png";
import Me from "/public/jo.png";
import At from "/public/at.png";
import Git from "/public/git.png";
import LK from "/public/In.png";
import ITB from "/public/Logo ITB.png";
import Sep from "/public/separator.png";
import Design from "/public/design.png";
import Tool from "/public/tool.png";
import Maintance from "/public/maintance.png";
import Html from "/public/html.svg";
import Css from "/public/css.svg";
import tailwind from "/public/tailwind.svg";
import Sass from "/public/sass.svg";
import nodeJs from "/public/nodeJs.png";
import Js from "/public/js.svg";
import React from "/public/react.svg";
import GitHub from "/public/git.svg";
import Figma from "/public/figma.svg";
import Ts from "/public/ts.png";
import PostgreSQL from "/public/postgreSQL.png";
import English from "/public/english.svg";
import Russian from "/public/russian.png";
import C from "/public/c++.svg";

export default function Home() {
  return (
    <div>
      <section className="flex items-center">
        <div className="bg-[#D7D7D7] w-full h-screen flex justify-center flex-col items-center">
          <div className="">
            <h1 className="text-[30px] font-bold">Hi, i am</h1>
            <h1 className="text-[60px] mt-5 font-bold">Saliev Abdulloh</h1>
            <h1 className="text-[30px] mb-10 text-[#909090] font-bold">
              Front-end Developer
            </h1>
            <div className="flex items-center gap-8">
              <div className="shadow-[0px_5px_10px_-6px] p-3 rounded-sm bg-[#C4C4C4]">
                <Image src={At} alt="at logo" />
              </div>
              <div className="shadow-[0px_5px_10px_-6px] p-3 rounded-sm bg-[#C4C4C4]">
                <Image src={Git} alt="github logo" />
              </div>
              <div className="shadow-[0px_5px_10px_-6px] p-3 rounded-sm bg-[#C4C4C4]">
                <Image src={LK} alt="LinkedIn logo" />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-black flex items-end w-full h-screen">
          <Image
            src={Me}
            alt="This is joe biden image"
            width={550}
            height={550}
          />
        </div>
      </section>
      <section className="bg-[#1D1D1D] px-20 py-7 relative text-[white]">
        <div className="absolute right-0 top-0 bottom-0">
          <Image src={ITB} alt="This is Logo of ITB" />
        </div>
        <div className="flex md:w-210 flex-col gap-5 items-start">
          <h1 className="text-[29px] font-bold ">IT BERRIES</h1>
          <h3>
            Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem
            varius finibus. Sed ornare sit amet lorem sed viverra. In vel urna
            quis libero viverra facilisis ut ac est. Morbi commodo, eros in
            dignissim tempus, lacus odio rutrum augue, in semper sem magna quis
            tellus. Etiam enim erat, suscipit eu semper a, dictum sit amet elit.
            Nunc egestas nisi eget enim gravida facilisis. Pellentesque laoreet
            varius turpis vel pharetra. Ut ante justo, consequat vitae elementum
            tempor, accumsan nec eros.
          </h3>
          <button className="border-x-2 border-y-2 border-x-white border-y-transparent hover:border-y-white font-semibold px-6 py-2 cursor-pointer transition-all duration-300">
            READ MORE
          </button>
        </div>
      </section>
      <section className="bg-[#D3D3D3] flex items-center flex-col px-20 py-7 relative">
        <div className="z-10 px-20 py-7">
          <div className="flex items-center flex-col gap-10">
            <button className="border-6 cursor-pointer px-15 font-bold text-2xl py-5">
              A B O U T &nbsp;&nbsp; M E
            </button>
            <h3 className="text-center">
              Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem
              varius finibus. Sed ornare sit amet lorem <br /> sed viverra. In
              vel urna quis libero viverra facilisis ut ac est.
            </h3>
            <button className="border-x-2 border-y-2 border-x-black border-y-transparent hover:border-y-black font-semibold px-6 py-2 cursor-pointer transition-all duration-300">
              Explore
            </button>
            <Image src={Sep} alt="This is seperator lines" />
          </div>
        </div>
        <div className="z-10 my-10 items-center flex-col px-20 py-7">
          <div className="flex items-center gap-10">
            <div>
              <div className="flex items-center">
                <Image src={Design} alt="this is an image of a pens" />
                <h2 className="text-[18px] font-bold">D E S I G N</h2>
              </div>
              <h3 className="text-center md:w-120">
                I can design the site based on your needs and suggestions. I can
                also design the site from scratch and consult you during the
                job.
              </h3>
            </div>
            <div>
              <div className="flex items-center">
                <Image src={Tool} alt="this is an image of a pens" />
                <h2 className="text-[18px] font-bold">D E S I G N</h2>
              </div>
              <h3 className="text-center md:w-120">
                I can design the site based on your needs and suggestions. I can
                also design the site from scratch and consult you during the
                job.
              </h3>
            </div>
          </div>
          <div className="my-10">
            <div className="flex items-center">
              <Image src={Maintance} alt="this is an image of a pens" />
              <h2 className="text-[18px] font-bold">M A I N T A N C E</h2>
            </div>
            <h3 className="text-center md:w-120">
              I can design the site based on your needs and suggestions. I can
              also design the site from scratch and consult you during the job.
            </h3>
          </div>
        </div>
        <div className="">
          <div className="flex items-center flex-col gap-10">
            <button className="border-6 cursor-pointer px-15 font-bold text-2xl py-5">
              A B O U T &nbsp;&nbsp; M E
            </button>
            <h3 className="text-center">
              Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem
              varius finibus. Sed ornare sit amet lorem <br /> sed viverra. In
              vel urna quis libero viverra facilisis ut ac est.
            </h3>
            <Image src={Sep} alt="This is seperator lines" />
            <button className="border-6 mt-10 cursor-pointer px-15 font-bold text-2xl py-5">
              S K I L L S
            </button>
          </div>
          <div className="mt-10">
            <h2 className="font-bold text-[23px]">USING NOW:</h2>
            <div className="grid-cols-4 my-5 grid gap-4">
              <div className="flex items-center flex-col gap-4">
                <Image
                  className="w-25 h-25"
                  src={Html}
                  alt="this is html logo"
                />
                <h3>HTML</h3>
              </div>
              <div className="flex items-center flex-col gap-4">
                <Image className="w-25 h-25" src={Css} alt="this is css logo" />
                <h3>CSS</h3>
              </div>
              <div className="flex items-center flex-col gap-4">
                <Image
                  className="w-25 h-25"
                  src={Sass}
                  alt="this is sass logo"
                />
                <h3>SASS</h3>
              </div>
              <div className="flex items-center flex-col gap-4">
                <Image className="w-25 h-25" src={Js} alt="this is Js logo" />
                <h3>JAVASCRIPT</h3>
              </div>
              <div className="flex items-center flex-col gap-4">
                <Image
                  className="w-25 h-25"
                  src={Ts}
                  alt="this is typescript logo"
                />
                <h3>TYPESCRIPT</h3>
              </div>
              <div className="flex items-center flex-col gap-4">
                <Image
                  className="w-25 h-25"
                  src={React}
                  alt="this is React logo"
                />
                <h3>REACT</h3>
              </div>
              <div className="flex items-center flex-col gap-4">
                <Image
                  className="w-25 h-25"
                  src={GitHub}
                  alt="this is Git logo"
                />
                <h3>GIT</h3>
              </div>
              <div className="flex items-center flex-col gap-4">
                <Image
                  className="w-25 h-25"
                  src={Figma}
                  alt="this is Figma logo"
                />
                <h3>FIGMA</h3>
              </div>
            </div>
            <h2 className="font-bold mt-10 text-[23px]">LEARNING:</h2>
            <div className="grid-cols-4 my-5 grid gap-4">
              <div className="flex items-center flex-col gap-4">
                <Image
                  className="w-25 h-25"
                  src={nodeJs}
                  alt="this is node Js logo"
                />
                <h3>Node js</h3>
              </div>
              <div className="flex items-center flex-col gap-4">
                <Image className="w-25 h-25" src={Css} alt="this is css logo" />
                <h3>CSS</h3>
              </div>
              <div className="flex items-center flex-col gap-4">
                <Image
                  className="w-25 h-25"
                  src={Sass}
                  alt="this is sass logo"
                />
                <h3>SASS</h3>
              </div>
              <div className="flex items-center flex-col gap-4">
                <Image
                  className="w-25 h-25"
                  src={PostgreSQL}
                  alt="this is Js postgreSQL"
                />
                <h3>PostgreSQL</h3>
              </div>
            </div>
            <h2 className="font-bold mt-10 text-[23px]">OTHER SKILLS:</h2>
            <div className="grid-cols-4 my-5 grid gap-4">
              <div className="flex items-center flex-col gap-4">
                <Image
                  className="w-25 h-25"
                  src={English}
                  alt="this is English language logo"
                />
                <h3>English</h3>
              </div>
              <div className="flex items-center flex-col gap-4">
                <Image
                  className="w-25 h-25"
                  src={Russian}
                  alt="this is Russian language logo"
                />
                <h3>Russian</h3>
              </div>
              <div className="flex items-center flex-col gap-4">
                <Image
                  className="w-25 h-25"
                  src={Sass}
                  alt="this is sass logo"
                />
                <h3>SASS</h3>
              </div>
              <div className="flex items-center flex-col gap-4">
                <Image
                  className="w-25 h-25"
                  src={C}
                  alt="this is C++ language"
                />
                <h3>C++</h3>



              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#D3D3D3] gap-5 text-center flex items-center flex-col px-20 py-7 relative">
        <button className="border-6 cursor-pointer px-15 font-bold text-2xl py-5">
          A B O U T &nbsp;&nbsp; M E
        </button>
        <h3>
          Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem
          varius finibus. Sed ornare sit amet lorem <br /> sed viverra. In vel
          urna quis libero viverra facilisis ut ac est.
        </h3>
        <Image src={Sep} alt="This is seperator lines" />
        <div className="flex mt-25 items-center flex-col gap-[30px]">
          <input
            type="text"
            className="border-l-3 w-120 border-b-3 border-black px-4 py-3"
            placeholder="ENTER YOUR NAME"
          />
          <input
            type="text"
            className="border-l-3 w-120 border-b-3 border-black px-4 py-3"
            placeholder="ENTER YOUR EMAIL"
          />
          <input
            type="text"
            className="border-l-3 w-120 border-b-3 border-black px-4 py-3"
            placeholder="PHONE NUMBER"
          />
          <textarea
            placeholder="Enter your message"
            className="border-l-3 w-120 border-b-3 border-black px-4 pb-25 p-3"
          ></textarea>
          <button
            type="submit"
            className="border-3 border-x-black cursor-pointer border-y-transparent px-10 py-3 transition-colors duration-300 ease-in-out hover:border-y-black"
          >
            Submit
          </button>
        </div>
      </section>
    </div>
  );
}


