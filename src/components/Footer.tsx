import {
  Mail,
  Phone,
  MessageCircle,
  Globe,
} from "lucide-react";

import { FaFacebook, FaLinkedin } from 'react-icons/fa';


export default function Footer() {
  return (
    <footer className="bg-black text-slate-300">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Empresa */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              AnsoTech
            </h3>

            <p className="text-slate-400">
              Soluciones tecnológicas empresariales,
              infraestructura, desarrollo web,
              soporte técnico y tecnología sustentable.
            </p>
          </div>

          {/* Enlaces */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Navegación
            </h4>

            <ul className="space-y-2">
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
          </div>

          {/* Servicios */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Servicios
            </h4>

            <ul className="space-y-2">
              <li>Consultoría Tecnológica</li>
              <li>Desarrollo Web</li>
              <li>Infraestructura y Redes</li>
              <li>Soporte Técnico</li>
              <li>Capacitación Tecnológica</li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Contacto
            </h4>

            <div className="space-y-3">

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>ansotechstore@gmail.com</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>673 134 3364</span>
              </div>

            </div>

            <div className="flex gap-4 mt-6">

              <a
                href="#"
                className="hover:text-blue-400 transition"
              >
                <FaFacebook size={22} />
              </a>

              <a
                href="#"
                className="hover:text-blue-400 transition"
              >
                <FaLinkedin size={22} />
              </a>

            </div>

          </div>

        </div>

      </div>

      {/* Barra inferior */}
      <div className="border-t border-slate-800">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} AnsoTech. Todos los derechos reservados.
          </p>

          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-blue-400 transition">
              Aviso de Privacidad
            </a>

            <a href="#" className="hover:text-blue-400 transition">
              Términos y Condiciones
            </a>
          </div>

        </div>

      </div>

    </footer>
  );
}