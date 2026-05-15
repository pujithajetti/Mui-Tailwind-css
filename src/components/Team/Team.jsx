import React from 'react';

const Team = () => {
  return (
    <section className="text-gray-600 body-font bg-white">

      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-col text-center w-full mb-20">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our Team
          </h1>
          <p className="lg:w-2/3 mx-auto text-gray-500 leading-relaxed text-base">
            A passionate team of designers, developers, and engineers working
            together to build impactful digital experiences.
          </p>
        </div>
        <div className="flex flex-wrap -m-2">

          {/* Card */}
          {[
            { name: "Holden Caulfield", role: "UI Designer", img: "assets/p1.jpg" },
            { name: "Henry Letham", role: "CTO", img: "assets/p2.jpg" },
            { name: "Oskar Blinde", role: "Founder", img: "assets/p3.jpg" },
            { name: "John Doe", role: "DevOps", img: "assets/p4.jpg" },
            { name: "Martin Eden", role: "Software Engineer", img: "assets/p5.jpg" },
            { name: "Boris Kitua", role: "UX Researcher", img: "assets/p6.jpg" },
            { name: "Atticus Finch", role: "QA Engineer", img: "assets/p7.jpg" },
            { name: "Alper Kamu", role: "System Engineer", img: "assets/p8.jpg" },
            { name: "Rodrigo Monchi", role: "Product Manager", img: "assets/p9.jpg" },
          ].map((member, index) => (
            <div key={index} className="p-2 lg:w-1/3 md:w-1/2 w-full">

              <div className="h-full flex items-center border border-gray-200 p-4 rounded-xl hover:shadow-lg transition">

                {/* Image */}
                <img
                  alt={member.name}
                  className="w-16 h-16 object-cover rounded-full mr-4"
                  src={member.img}
                />

                {/* Info */}
                <div>
                  <h2 className="text-gray-800 font-semibold">
                    {member.name}
                  </h2>
                  <p className="text-gray-500 text-sm">
                    {member.role}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>
      </div>

    </section>
  );
};

export default Team;