const WorkshopStats = () => {
  const stats = [
    {
      number: "500+",
      title: "Students Trained",
      icon: "🎓",
    },
    {
      number: "4 Weeks",
      title: "Duration",
      icon: "📅",
    },
    {
      number: "100%",
      title: "Online",
      icon: "💻",
    },
    {
      number: "8-14",
      title: "Age Group",
      icon: "👦",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Why Join This Workshop?
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-xl rounded-2xl p-6 text-center hover:-translate-y-2 hover:shadow-2xl transition duration-300"
            >
              <div className="text-5xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-3xl font-bold text-blue-600">
                {item.number}
              </h3>

              <p className="text-gray-600 mt-2 font-medium">
                {item.title}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WorkshopStats;