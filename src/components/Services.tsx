import {
  MonitorSmartphone,
  Globe,
  Network,
  Wrench,
  GraduationCap,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Globe,
      title: "Desarrollo Web",
      description:
        "Sitios web modernos, rápidos y optimizados para tu negocio.",
    },
    {
      icon: MonitorSmartphone,
      title: "Consultoría Tecnológica",
      description:
        "Asesoría profesional para implementar soluciones tecnológicas.",
    },
    {
      icon: Network,
      title: "Infraestructura y Redes",
      description:
        "Diseño, instalación y administración de redes empresariales.",
    },
    {
      icon: Wrench,
      title: "Soporte Técnico Empresarial",
      description:
        "Mantenimiento preventivo y correctivo para equipos y sistemas.",
    },
    {
      icon: GraduationCap,
      title: "Capacitación Tecnológica",
      description:
        "Formación para aprovechar al máximo las herramientas digitales.",
    },
  ];

  return (
    <section
      id="servicios"
      className="bg-slate-100 py-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-slate-900">
          Nuestros Servicios
        </h2>

        <p className="text-center text-slate-600 mt-4 max-w-2xl mx-auto">
          Soluciones tecnológicas diseñadas para impulsar la productividad,
          seguridad y crecimiento de tu empresa.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="
                  bg-white
                  rounded-xl
                  p-8
                  shadow-md
                  hover:shadow-xl
                  hover:-translate-y-2
                  transition
                "
              >
                <Icon
                  size={42}
                  className="text-blue-600 mb-6"
                />

                <h3 className="text-xl font-semibold text-slate-900">
                  {service.title}
                </h3>

                <p className="text-slate-600 mt-3">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}