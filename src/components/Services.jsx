export default function Services() {
  const services = [
    {
      title: "Design Responsivo",
      desc: "Sites que se adaptam perfeitamente a qualquer dispositivo.",
    },
    {
      title: "Desempenho Rápido",
      desc: "Experiência otimizada e fluida para seus visitantes.",
    },
    {
      title: "Fácil Personalização",
      desc: "Você controla as cores, fontes e conteúdo sem esforço.",
    },
  ];

  return (
    <section id="servicos" className="py-16 bg-white">
      <h3 className="text-3xl font-semibold text-center mb-12 text-blue-700">
        O que oferecemos
      </h3>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-blue-50 p-8 rounded-2xl shadow hover:shadow-lg transition"
          >
            <h4 className="font-bold text-xl mb-2 text-blue-600">
              {service.title}
            </h4>
            <p className="text-gray-600">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
