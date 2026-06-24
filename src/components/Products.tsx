import {
  Laptop,
  Recycle,
  HardDrive,
  Network,
  Camera,
  KeyRound,
} from "lucide-react";

export default function Products() {
  const products = [
    {
      icon: Laptop,
      title: "Equipos Empresariales",
      description:
        "Laptops, computadoras de escritorio y estaciones de trabajo para empresas y profesionales.",
    },
    {
      icon: Recycle,
      title: "Equipos Reacondicionados",
      description:
        "Tecnología empresarial reacondicionada profesionalmente para reducir costos y residuos electrónicos.",
    },
    {
      icon: HardDrive,
      title: "SSD y Almacenamiento",
      description:
        "Actualización de equipos con SSD, discos externos y soluciones de respaldo de información.",
    },
    {
      icon: Network,
      title: "Redes y Conectividad",
      description:
        "Routers, switches, puntos de acceso y soluciones para redes empresariales.",
    },
    {
      icon: Camera,
      title: "Videovigilancia",
      description:
        "Sistemas CCTV y monitoreo para hogares, negocios y organizaciones.",
    },
    {
      icon: KeyRound,
      title: "Software y Licencias",
      description:
        "Licenciamiento de sistemas operativos, productividad y soluciones empresariales.",
    },
  ];

  return (
    <section
      id="productos"
      className="bg-slate-50 py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Productos y Soluciones
          </h2>

          <p className="mt-4 text-slate-600 max-w-3xl mx-auto">
            Ofrecemos tecnología confiable para empresas,
            emprendedores y organizaciones, incluyendo
            equipos nuevos y reacondicionados con enfoque
            en productividad y sustentabilidad.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {products.map((product, index) => {
            const Icon = product.icon;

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
                  size={48}
                  className="text-blue-600 mb-6"
                />

                <h3 className="text-xl font-semibold text-slate-900">
                  {product.title}
                </h3>

                <p className="mt-3 text-slate-600">
                  {product.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}