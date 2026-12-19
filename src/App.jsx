import { Routes, Route, Link } from "react-router-dom";
import { Header, Footer, ScrollTop } from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Partners from "./pages/Partners";
import Tracks from "./pages/Tracks";
import Committee from "./pages/Committee";
import Programme from "./pages/Programme";
import CallForPapers from "./pages/CallForPapers";
import Registration from "./pages/Registration";
import Venue from "./pages/Venue";
import Contact from "./pages/Contact";
export default function App() {
  return (
    <>
      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main-content").focus();
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-white focus:p-3"
      >
        Skip to content
      </a>
      <ScrollTop />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/tracks" element={<Tracks />} />
          <Route path="/committee" element={<Committee />} />
          <Route path="/programme" element={<Programme />} />
          <Route path="/call-for-papers" element={<CallForPapers />} />
          <Route path="/registration" element={<Registration />} />
          <Route
            path="/submission"
            element={<Registration key="paper" paper />}
          />
          <Route path="/venue" element={<Venue />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <div className="shell py-24">
                <h1 className="heading">Page not found</h1>
                <Link className="btn-dark mt-6" to="/">
                  Back to home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
