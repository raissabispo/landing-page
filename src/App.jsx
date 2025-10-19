import Button from "./components/Button";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import "./index.css";


export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-800 flex flex-col">
      {/* Cabeçalho */}
      <Header />

      {/* Seção principal */}
      <Hero />

      {/* Seção de serviços */}
      <Services />

      {/* Rodapé */}
      <Footer />

  
    </div>
  );
}

