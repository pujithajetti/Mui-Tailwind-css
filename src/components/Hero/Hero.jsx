import React from 'react';
import NavBar from '../navbar/NavBar';
import Button from '@mui/material/Button';

const Hero = () => {
  return (
    <div
      className="h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: "url('/assets/hero-image.jpg')",
      }}
    >

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10">
        <NavBar />
      </div>

      <div className="relative z-0 flex items-center justify-center h-full px-4 ">

        <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl shadow-2xl text-center p-8 md:p-10 w-full max-w-xl">

          <h1
            className="
              text-3xl
              md:text-4xl
              font-bold
              text-white
              leading-tight
              mb-4
              whitespace-pre-line
            "
          >
            Empowering Businesses
            <br />
            With Smart Technology
          </h1>

          <p
            className="
              text-gray-300
              text-sm
              md:text-lg
              mb-8
              max-w-2xl
              mx-auto
            "
          >
            Aventrix delivers innovative digital solutions, cloud services,
            AI integration, and scalable software experiences for modern enterprises.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">

            <Button
              variant="contained"
              sx={{
                backgroundColor: "#0A1F44",
                padding: "10px 24px",
                borderRadius: "10px",
                textTransform: "capitalize",
                fontWeight: "bold",

                '&:hover': {
                  backgroundColor: '#0A1F44',
                },
              }}
            >
              Explore Services
            </Button>

            <Button
              variant="contained"
              sx={{
                backgroundColor: "#0A1F44",
                color: "white",
                borderColor: "white",
                padding: "10px 24px",
                borderRadius: "10px",
                textTransform: "capitalize",
                fontWeight: "bold",

                '&:hover': {
                  borderColor: '#0A1F44',
                },
              }}
            >
              Contact Aventrix
            </Button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Hero;