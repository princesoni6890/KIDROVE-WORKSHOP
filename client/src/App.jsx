import Hero from "./components/Hero";
import WorkshopStats from "./components/WorkshopStats";
import WorkshopDetails from "./components/WorkshopDetails";
import LearningOutcomes from "./components/LearningOutcomes";
import FAQ from "./components/FAQ";
import RegistrationForm from "./components/RegistrationForm";

function App() {
  return (
    <div className="min-h-screen bg-">
      <Hero />
      <WorkshopStats />
      <WorkshopDetails />
      <LearningOutcomes />
      <FAQ />
      <RegistrationForm />
    </div>
  );
}

export default App;