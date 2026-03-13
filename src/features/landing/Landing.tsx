import { useSearchParams } from "react-router-dom";
import Navbar from "../../layout/navbar/Navbar";
import Footer from "../../layout/footer/Footer";
import Hero from "./sections/Hero";
import Features from "./sections/Features";
import DemoPanel from "./sections/DemoPanel";
import Capabilities from "./sections/Capabilities";
import RepositoriesList from "./sections/RepositoriesList";
import DownloadSection from "./sections/DownloadSection";
import FeedbackForm from "./sections/FeedbackForm";

type Tab = "home" | "repositories" | "products" | "feedback";

function Landing() {
  const [searchParams] = useSearchParams();
  const currentTab = (searchParams.get("tab") || "home") as Tab;

  return (
    <>
      <Navbar />

      {/* Tab Content */}
      {currentTab === "home" ? (
        <>
          <Hero />
          <Features />
          <DemoPanel />
          <Capabilities />
          <Footer />
        </>
      ) : currentTab === "repositories" ? (
        <RepositoriesList />
      ) : currentTab === "products" ? (
        <>
          <DownloadSection />
          <Footer />
        </>
      ) : currentTab === "feedback" ? (
        <>
          <FeedbackForm />
          <Footer />
        </>
      ) : null}
    </>
  );
}

export default Landing;