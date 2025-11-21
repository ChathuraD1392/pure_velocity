import { wedo } from "./wedo";
import bgVideo from "../../assets/videos/videoplayback.mp4"; // adjust path
import { useEffect, useRef } from "react";

const Cover = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1; // slow motion (0.5x)
    }
  }, []);
  return (
    <>
      <div className="relative w-full min-h-screen text-white overflow-hidden pt-10 bg-[url('/src/assets/images/model.jpg')] bg-cover bg-center">
        {/* Video Background */}
        {/* <video
          ref={videoRef}
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={bgVideo}
          autoPlay
          muted
          loop
        /> */}

        {/* Overlay */}
        <div
          className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(135deg,#0a0f2d,#007bff)]
                opacity-70"
        ></div>

        {/* Content */}
        <div className="relative z-10 p-6 md:p-12 max-w-6xl mx-auto text-center space-y-6">
          <h3 className="text-3xl md:text-4xl font-semibold">
            Welcome to{" "}
            <span
              className="font-[Belamor] bg-[linear-gradient(90deg,#ffffff,#00ff99,#007bff)] 
                   bg-clip-text text-transparent"
            >
              Pure Velocity
            </span>
          </h3>

          <p className="text-base md:text-lg leading-relaxed">
            Sri Lanka’s first specialist Tesla service, diagnostics, and repair
            ecosystem — powered by cutting-edge tech, global expertise, and a
            team that eats, sleeps, and breathes EVs.
          </p>

          <p className="text-base md:text-lg leading-relaxed">
            From advanced diagnostics to high-voltage repairs, from
            software-level troubleshooting to general maintenance, Pure Velocity
            is where Tesla owners come when they want the job done right the
            first time.
          </p>

          <h4 className="text-2xl md:text-3xl font-semibold mt-8">
            We’re not just a workshop
          </h4>

          <p className="text-base md:text-lg leading-relaxed">
            We are Sri Lanka’s Tesla movement — built by enthusiasts, backed by
            international EV experts, and trusted by owners across the country.
          </p>

          <h5 className="text-xl md:text-2xl font-semibold mt-8">
            What We Do?
          </h5>

          <ul className="list-disc list-inside text-left max-w-2xl mx-auto space-y-2">
            {wedo.map((item, index) => (
              <li key={index} className="text-base md:text-lg">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Cover;
