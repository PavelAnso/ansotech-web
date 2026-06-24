import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="bg-slate-950 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/images/ansotech-web-logo.svg"
            width={250}
            height={80}
            priority
            className="h-auto" alt={""}/>
        </div>

        {/* Menú */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li>
            <a href="#" className="hover:text-blue-400 transition">
              Inicio
            </a>
          </li>

          <li>
            <a href="#servicios" className="hover:text-blue-400 transition">
              Servicios
            </a>
          </li>

          <li>
            <a href="#productos" className="hover:text-blue-400 transition">
              Productos
            </a>
          </li>

          <li>
            <a href="#contacto" className="hover:text-blue-400 transition">
              Contacto
            </a>
          </li>
        </ul>

        {/* Botón */}
        <button className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg font-semibold transition">
          Solicitar Cotización
        </button>

      </div>
    </nav>
  );
}