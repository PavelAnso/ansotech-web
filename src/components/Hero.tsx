export default function Hero() {
  return (
    <section className="bg-slate-950 text-white min-h-[85vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6">

        <span className="text-blue-500 font-semibold uppercase tracking-wider">
          Soluciones Tecnológicas Empresariales
        </span>

        <h1 className="mt-4 text-5xl md:text-7xl font-bold leading-tight">
          Transformamos la
          <span className="text-blue-500"> Tecnología </span>
          en Resultados
        </h1>

        <p className="mt-6 text-xl text-slate-300 max-w-3xl">
          Consultoría tecnológica, Business Intelligence,
          desarrollo de software, infraestructura TI y soporte
          especializado para empresas y organizaciones.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">

          <a
            href="#contacto"
            className="
              bg-blue-600
              hover:bg-blue-700
              px-6 py-3
              rounded-lg
              font-semibold
              transition
            "
          >
            Solicitar Cotización
          </a>

          <a
            href="https://wa.me/TUNUMERO"
            className="
              border border-slate-600
              hover:border-blue-500
              px-6 py-3
              rounded-lg
              transition
            "
          >
            WhatsApp
          </a>

        </div>

      </div>
    </section>
  );
}