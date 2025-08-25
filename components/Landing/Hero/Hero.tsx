'use client'
import "./Hero.css"
import { LinkedInIcon } from "@/components/Icons/Icon";
import HeroTag from "./HeroTag"
import Link from "next/link";

export default function Hero () {

   return (
      <div className="hero">
         <HeroTag />

         <div className="headline text-xxl bold-600 mb-1 text-center pdx-3">
            Compliance Made Simple for Contractors
         </div>

         <div className="sub-headline text-xs mb-2 text-center pdx-1">
            Track, remind, and stay up to date — without the hassle.
         </div>

         <div className="call-to-action text-xxs dfb align-center justify-center gap-10">
            <Link href={"https://calendly.com/diryeayub/30min"} target="_blank">
               <button className="xxs">Book Us Started</button>
            </Link>
            <Link href={"http://www.linkedin.com/in/Autidly"} target="_blank">
               <button className="xxs outline-black">
                  <LinkedInIcon size={25} />   
                  Message us
               </button>
            </Link>
         </div>

         <div className="screenshot-section">
            <div className="screenshot-container">
               <img
                  src="./assets/demo-screenshot.png"
                  alt="Autidly Dashboard Preview"
                  className="screenshot-image"
               />
               <div className="screenshot-label text-xxxs fit">Live Dashboard Preview</div>
            </div>
         </div>
      </div>
   )
}
