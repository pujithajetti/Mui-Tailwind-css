import React from 'react';

const technologies = [
  {
    name: "Salesforce",
    logo: "https://cdn-icons-png.flaticon.com/512/5968/5968914.png"
  },
  {
    name: "Cisco",
    logo: "https://cdn-icons-png.flaticon.com/128/882/882832.png"
  },
  {
    name: "Microsoft Azure",
    logo: "https://cdn-icons-png.flaticon.com/512/873/873107.png"
  },
  {
    name: "AWS",
    logo: "https://a0.awsstatic.com/libra-css/images/logos/aws_logo_smile_1200x630.png"
  },
  {
    name: "Google Cloud",
    logo: "https://cdn-icons-png.flaticon.com/512/300/300221.png"
  },
  {
    name:"vidia",
    logo: "https://cdn-icons-png.flaticon.com/128/16183/16183638.png"
  },
  {
    name: "IBM",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg"
  },
  {
    name: "Nokia",
    logo:"https://cdn-icons-png.flaticon.com/128/882/882740.png"
  }
];

const Technology = () => {
  return (
    <div className="bg-[#0A1F44] py-16 flex justify-center items-center">
      <div className="w-full max-w-6xl flex flex-col items-center">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-12 text-center">
          Technology Towers
        </h1>
        <div className="flex flex-wrap justify-center gap-6">

          {technologies.map((tech, index) => (
            <div
              key={index}
              className="
                bg-white
                w-[180px]
                h-[180px]
                rounded-2xl
                shadow-lg
                flex
                flex-col
                justify-center
                items-center
                gap-4
                hover:scale-105
                duration-300
              "
            >
              <img
                src={tech.logo}
                alt={tech.name}
                className="w-16 h-16 object-contain"
              />

              <h1 className="text-sm md:text-base font-semibold text-center text-[#0A1F44]">
                {tech.name}
              </h1>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default Technology;