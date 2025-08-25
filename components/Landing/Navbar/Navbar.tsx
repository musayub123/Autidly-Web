'use client'
import "./Navbar.css"
import { Menu } from "lucide-react"
import { AutidlyRawLogo } from "@/components/Icons/Icon"
import { useRouter } from "next/navigation"
import { useModal } from "@/components/Modal/ModalContext"
import Link from "next/link"

export default function Navbar () {
   const { showModal, close } = useModal();
   const router = useRouter();

   const openMenuModal = () => {
      showModal({
         title: "Navigation",
         content: <>
            <Link href='#how'>
               <div className="link text-xxs pd-1 bold-500">How It Works</div>
            </Link>
            <Link href='#fun-fact'>
               <div className="link text-xxs pd-1 bold-500">Fun Facts</div>
            </Link>
            <Link href='#pricing'>
               <div className="link text-xxs pd-1 bold-500">Pricing</div>
            </Link>
            <Link href='#faqs'>
               <div className="link text-xxs pd-1 bold-500">FAQs</div>
            </Link>
         </>
      })
   }

   return (
      <div className="navbar">
         <div className="navbar-container">

            <div className="branding" onClick={() => router.push('/')}>
               <div className="logo"><AutidlyRawLogo size={35} /></div>
            </div>

            <div className="links">
               <Link href='#how'>
                  <div className="link text-xxs pd-1 bold-500">How It Works</div>
               </Link>
               <Link href='#fun-fact'>
                  <div className="link text-xxs pd-1 bold-500">Fun Facts</div>
               </Link>
               <Link href='#pricing'>
                  <div className="link text-xxs pd-1 bold-500">Pricing</div>
               </Link>
               <Link href='#faqs'>
                  <div className="link text-xxs pd-1 bold-500">FAQs</div>
               </Link>
            </div>

            <div className="menu">
               <div className="menu-btn" onClick={openMenuModal}>
                  <Menu size={30} />
               </div>
            </div>
         </div>
      </div>
   )
}
