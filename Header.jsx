import { useState } from "react";

export default function Header({ setPage }) {
  const [open, setOpen] = useState(false);

  const menus = [
    { name: "Home", page: "home" },
    { name: "About", page: "about" },
    { name: "Services", page: "services" },
    { name: "Projects", page: "projects" },
    { name: "Contact", page: "contact" },
  ];

  const handleClick = (page) => {
    setPage(page);
    setOpen(false); // close menu on click
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LOGO */}
        <h1
          onClick={() => handleClick("home")}
          className="text-xl font-bold text-green-400 cursor-pointer"
        >
          Sisay.T
        </h1>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex gap-8">
          {menus.map((menu) => (
            <button
              key={menu.page}
              onClick={() => handleClick(menu.page)}
              className="text-gray-300 hover:text-green-400 transition"
            >
              {menu.name}
            </button>
          ))}
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-3xl text-white"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300
        ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <nav className="flex flex-col bg-black/80 backdrop-blur-md px-6 py-4 gap-4">
          {menus.map((menu) => (
            <button
              key={menu.page}
              onClick={() => handleClick(menu.page)}
              className="text-left text-lg text-gray-300 hover:text-green-400 transition"
            >
              {menu.name}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
