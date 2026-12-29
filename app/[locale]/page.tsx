'use client'
import Image from "next/image";
import MobilePreNavbar from "@/app/components/MobilePreNavbar";
import Navbar from "@/app/components/Navbar";
import PreNavbar from "@/app/components/PreNavbar";

export default function Home() {
  return (
    <>
      <div className="relative">
        <PreNavbar />
        <Navbar />

        <div className="h-96 w-full bg-amber-600"></div>
      </div>
    </>
  );
}
