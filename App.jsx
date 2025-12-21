import { useState } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Services from "./components/services";
import Projects from "./components/Projects";
import Portfolio from "./components/Portfolio";
import Blog from "./components/Blog";
import Contact from "./components/Contact";

export default function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    switch (page) {
      case "home":
        return <Home setPage={setPage} />;
      case "about":
        return <About />;
      case "services":
        return <Services />;
      case "projects":
        return <Projects />;
      case "portfolio":
        return <Portfolio />;
      case "blog":
        return <Blog />;
      case "contact":
        return <Contact />;
      default:
        return <Home setPage={setPage} />;
    }
  };

  return (
    <div className="dark bg-gray-900 text-gray-100 min-h-screen">
      <Header setPage={setPage} />

      {/* PAGE CONTENT */}
      <main className="pt-20">
        {renderPage()}
      </main>
    </div>
  );
}
