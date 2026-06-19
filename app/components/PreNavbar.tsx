import React from 'react'
import { useState,useEffect } from "react";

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
        <div>
          <ul className="flex pl-4 gap-4 text-xs font-semibold">
            <li>
              <a href="/en" title="English">
                EN
              </a>
            </li>
            <li>
              <a href="/es" title="繁體中文">
                繁體中文
              </a>
            </li>
            <li>
              <a href="/cn" title="简体中文">
                简体中文
              </a>
            </li>
          </ul>
        </div>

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