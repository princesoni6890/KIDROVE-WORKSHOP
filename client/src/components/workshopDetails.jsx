const WorkshopDetails = () => {
  const details = [
    {
      title: "Age Group",
      value: "8–14 Years",
      icon: "👦",
    },
    {
      title: "Duration",
      value: "4 Weeks",
      icon: "📅",
    },
    {
      title: "Mode",
      value: "Online",
      icon: "💻",
    },
    {
      title: "Fee",
      value: "₹2,999",
      icon: "💰",
    },
    {
      title: "Start Date",
      value: "15 July 2026",
      icon: "🚀",
    },
  ];

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Workshop Details
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {details.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-xl p-6 hover:-translate-y-2 hover:shadow-2xl transition duration-300"
            >
              <div className="text-4xl mb-4">{item.icon}</div>

              <h3 className="text-xl font-semibold text-gray-700">
                {item.title}
              </h3>

              <p className="text-2xl font-bold text-blue-600 mt-2">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkshopDetails;