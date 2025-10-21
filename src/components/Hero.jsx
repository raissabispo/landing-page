import React, { useState, useEffect } from "react";

export default function Hero() {
  const [language, setLanguage] = useState("pt");

  useEffect(() => {
    const scriptId = "google-translate-script";

    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src =
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      document.body.appendChild(script);
    }

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "pt",
          includedLanguages: "pt,en",
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };
  }, []);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    const select = document.querySelector(".goog-te-combo");
    if (select) {
      select.value = lang;
      select.dispatchEvent(new Event("change"));
    }
  };

  return (
    <section
      id="inicio"
      className="relative flex flex-col items-center justify-center text-center py-20 px-4"
    >
      {/* 🔤 Seletor personalizado PT / EN */}
      <div
        className="absolute top-6 right-6 flex items-center gap-3 text-lg font-semibold select-none"
        style={{
          fontFamily: "Poppins, sans-serif",
          color: "#1e3a8a",
        }}
      >
        <button
          onClick={() => handleLanguageChange("pt")}
          className={`transition-all duration-200 ${
            language === "pt"
              ? "text-blue-700 scale-110"
              : "text-gray-400 hover:text-blue-600"
          }`}
          style={{ border: "none", background: "transparent", cursor: "pointer" }}
        >
          PT
        </button>
        <span className="text-gray-400">/</span>
        <button
          onClick={() => handleLanguageChange("en")}
          className={`transition-all duration-200 ${
            language === "en"
              ? "text-blue-700 scale-110"
              : "text-gray-400 hover:text-blue-600"
          }`}
          style={{ border: "none", background: "transparent", cursor: "pointer" }}
        >
          EN
        </button>
      </div>

      {/* Elemento do Google escondido */}
      <div id="google_translate_element" className="hidden"></div>

      {/* Conteúdo principal */}
      <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-700">
        Conecte-se com o futuro
      </h2>
      <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-8">
        Crie sua presença digital com uma página moderna, rápida e totalmente responsiva.
      </p>
      <button className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition shadow-lg">
        Começar agora
      </button>
    </section>
  );
}
