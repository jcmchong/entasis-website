import React from 'react'
import { useState,useEffect } from "react"
import LocaleSwitcher from './LocaleSwitcher'


const PreNavbar = () => {

   const [isScrolled, setIsScrolled] = useState(false);
  
    
    useEffect(() => {
      const handleScroll = () => {
        setIsScrolled(window.scrollY >= 40);
      };
  
      window.addEventListener("scroll", handleScroll);
  
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);
  
  return (
    <>
      <div className={`hidden bg-linear-to-r bg-neutral-800  top-0 py-3 text-xs justify-between text-gray-500
      transition-all duration-500
         ${isScrolled ? "md:hidden " : "md:flex md:fix "}
        
        `}>
        {/*  Pre-navbar Left*/} 
          <LocaleSwitcher />
        

        {/*  Pre-navbar Right*/}
        <div className="right">
         
          <ul className="flex pr-4 gap-4 text-xs font-semibold">
            <li>
              <a className="login" href="#">
                LOGIN
              </a>
            </li>

            <li>
              <a href="/en/designers" title="Designers">
                DESIGNERS
              </a>
            </li>

            <li>
              <a className="login" href="#">
                DOWNLOAD AREA
              </a>
            </li>

            <li>
              <a href="/en/catalogues" title="Catalogues">
                CATALOGUES
              </a>
            </li>
            <li>
              <a href="/en/contact-us" title="Contact us">
                CONTACT US
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default PreNavbar