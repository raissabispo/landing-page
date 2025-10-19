export default function Hero() {
  return (
    <section
      id="inicio"
      className="flex flex-col items-center justify-center text-center py-20 px-4"
    >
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
