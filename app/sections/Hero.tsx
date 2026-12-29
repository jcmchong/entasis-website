import React from 'react'

const Hero = () => {
  return (
    <>
    <div className='md:-top-18 z-10 '>
            <video
              className="h-dvh w-full object-cover animate-clip bg-clip-padding "
              autoPlay
              muted
              loop
            >
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
        </div>
              {/* <!-- Hero Content (Centered) --> */}
        {/* <div className="absolute top-20 z-10 flex flex-col items-center justify-center text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold">
            Welcome to our site
          </h1>
          <p className="mt-4 text-lg md:text-xl">
            Experience the best features with us.
          </p>
        </div> */}
    </>
  );
}

export default Hero