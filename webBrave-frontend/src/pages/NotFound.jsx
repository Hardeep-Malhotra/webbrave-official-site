import TopUtilityBar from "../components/layout/TopUtilityBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import FloatingActions from "../components/layout/FloatingActions";
import NotFoundContent from "../components/sections/notfound/NotFoundContent";

export default function NotFound() {
  return (
    <>
      <TopUtilityBar />
      <Navbar />
      <main>
        <NotFoundContent />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
