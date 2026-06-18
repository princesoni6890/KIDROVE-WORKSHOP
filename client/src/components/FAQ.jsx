const FAQ = () => {
  const faqs = [
    {
      question: "Is coding experience required?",
      answer: "No, beginners are welcome."
    },
    {
      question: "Will recordings be available?",
      answer: "Yes, all sessions will be recorded."
    },
    {
      question: "What software is needed?",
      answer: "A computer, browser and internet connection."
    }
  ];

  return (
    <section className="p-10">
      <h2 className="text-3xl font-bold mb-6">FAQs</h2>

      {faqs.map((faq, index) => (
        <div key={index} className="border rounded-lg p-4 mb-4">
          <h3 className="font-bold">{faq.question}</h3>
          <p>{faq.answer}</p>
        </div>
      ))}
    </section>
  );
};

export default FAQ;