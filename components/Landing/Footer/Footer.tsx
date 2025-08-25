"use client"
import "./Footer.css"
import Link from "next/link";
import { CustomIcon } from "@/components/Icons/Icon";

export default function Footer() {
   return (
      <footer className="footer">
         <div className="footer-container">
            <CustomIcon url="assets/logo/logo.png" size={100} />
            <br />
            <div className="footer-nav">
               <Link href="/privacy">Privacy Policy</Link>
               <Link href="/terms">Terms of Service</Link>
            </div>
            <div className="text-xxs grey-4 pd-1">&copy; {new Date().getFullYear()} Autidly. All rights reserved.</div>
         </div>
      </footer>
   );
}
