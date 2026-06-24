import {
  ShieldCheck,
  Headphones,
  Briefcase,
  Leaf,
} from "lucide-react";

export default function WhyChooseUs() {
  const benefits = [
    {
      icon: ShieldCheck,
      title: "Soluciones Confiables",
      description:
        "Tecnología implementada con buenas prácticas y enfoque profesional.",
    },
    {
      icon: Headphones,
      title: "Soporte Cercano",
      description:
        "Atención personalizada para empresas y organizaciones de la región.",
    },
    {
      icon: Briefcase,
      title: "Experiencia Tecnológica",
      description:
        "Conocimiento en infraestructura, redes, soporte y desarrollo web.",
    },
    {
      icon: Leaf,
      title: "Compromiso Sustentable",
      description:
        "Promovemos el reacondicionamiento y la reutilización responsable de equipos.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">
          ¿Por qué elegir AnsoTech?
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="text-center p-8 rounded-xl shadow-md"
              >
                <Icon
                  size={48}
                  className="mx-auto text-blue-600 mb-4"
                />

                <h3 className="font-semibold text-xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}