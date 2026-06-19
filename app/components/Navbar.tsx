'use client';
import { assets } from '@/assets/assets'
import Image from 'next/image'
import Hero from '../sections/Hero'
import { useState,useEffect } from "react"
import { Menu, X } from "lucide-react"
import {useTranslations} from 'next-intl';
import {NextIntlClientProvider, useMessages} from 'next-intl';


const Navbar = () => {
    const t = useTranslations('Navigation');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen((open) => !open)
    console.log("clicked")
  }

  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY >= 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);




  return (
    <>
    {t('home')}
      <div className="relative min-h-screen w-full overflow-hidden" >
        <nav className=
        {`fixed   w-full
         bg-black  h-18  flex  justify-between left-0 z-10
         transition-all duration-500
         ${isScrolled ? "md:top-0 md:bg-black" : "md:top-10 md:bg-black/40"} 
         `} >

          <div className="flex pl-4 container mx-auto md:px-20 items-center ">
            <div className="hidden md:flex md:flex-1 space-x-4 text-neutral-50 text-sm font-semibold">
             right
            </div>
            <div className="logo w-80  ">
              <a href="">
                <Image
                  src={assets.logo}
                  width="260"
                  className=""
                  alt="Entasis Engineering Limited"
                  loading="eager"
                />
              </a>
            </div>

            {/* mobile nav */}
            
              <button className="md:hidden pr-4 ml-auto cursor-pointer z-50" onClick={toggleMenu}  >
                <Menu size={36}  />
               </button>

             

            <div className="hidden md:flex md:flex-1  justify-end space-x-4 text-neutral-50 text-sm font-semibold">
              right
            </div>
          </div>
        </nav>

         {/* mobile menu */}
        
              <div className={isMobileMenuOpen?"hidden":"md:hidden absolute top-20"}>
                <div className="container bg-amber-800">
                mobile menu 
              </div>
              </div>
       

<Hero />
      
  
      </div>
    </>
  );
}

export default Navbar