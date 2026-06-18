const Hero = () => {
  return (
    <section className="bg-white min-h-[80vh] flex items-center justify-center">
      <div className="text-center px-6 max-w-4xl">

        <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
          Summer 2026 Workshop
        </span>

        <h1 className="mt-6 text-6xl md:text-7xl font-extrabold leading-tight">
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent">
            AI & Robotics
          </span>
          <br />
          <span className="text-gray-800">
            Summer Workshop
          </span>
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Learn Artificial Intelligence, Robotics and Programming through
          exciting hands-on projects, games and real-world applications.
        </p>

        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-blue-700 transition duration-300">
            Enroll Now
          </button>

          <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition duration-300">
            Learn More
          </button>
        </div>

        <div className="mt-10 flex justify-center gap-8 flex-wrap text-gray-700 font-medium">
          <span>👦 Age 8–14 Years</span>
          <span>📅 4 Weeks</span>
          <span>💻 Online</span>
        </div>

      </div>
    </section>
  );
};

export default Hero;