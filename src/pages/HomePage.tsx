import Navbar from "../components/Navbar";
import HomeComponent from "../components/HomeComponent";
import ProjectComponent from "../components/ProjectComponent";
import TechStackComponent from "../components/TechStackComponent";
import FooterComponent from "../components/FooterComponent";
import CertComponent from "../components/CertComponent";

const HomePage = () => {
  return (
    <>
      <Navbar />
      <HomeComponent />
      <ProjectComponent />
      <TechStackComponent />
      <CertComponent />
      <FooterComponent />
    </>
  );
};

export default HomePage;
