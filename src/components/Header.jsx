import React from "react";
import Logo from "../assets/logo.png";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 py-4 md:py-6">
        {/* Logo menor */}
       <img src={Logo} alt="MinhaLanding" className="logo" />

        {/* Menu */}
         <nav className="flex gap-6 md:gap-20 text-gray-800 font-medium">
          <a href="#inicio" className="hover:text-pink-600 transition-colors duration-200">Início</a>
          <a href="#servicos" className="hover:text-blue-600 transition-colors duration-200">Serviços</a>
          <a href="#contato" className="hover:text-blue-600 transition-colors duration-200">Contato</a>
        </nav>
      </div>
    </header>
  );
}
