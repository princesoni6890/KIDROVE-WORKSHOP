const LearningOutcomes = () => {
  const outcomes = [
    "Introduction to AI Concepts",
    "Build Simple Robotics Projects",
    "Learn Programming Basics",
    "Develop Problem Solving Skills",
    "Create Mini AI Applications",
  ];

  return (
    <section className="p-10 bg-gray-100">
      <h2 className="text-3xl font-bold mb-6">
        Learning Outcomes
      </h2>

      <ul className="space-y-3">
        {outcomes.map((item, index) => (
          <li key={index}>✅ {item}</li>
        ))}
      </ul>
    </section>
  );
};

export default LearningOutcomes;