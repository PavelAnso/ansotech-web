import {
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contacto"
      className="bg-slate-950 text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Contáctanos
          </h2>

          <p className="mt-4 text-slate-300 max-w-3xl mx-auto">
            ¿Necesitas una solución tecnológica para tu empresa,
            negocio o proyecto? Estamos listos para ayudarte.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mt-16">

          {/* Información */}
          <div className="space-y-8">

            <div className="flex items-start gap-4">
              <Mail className="text-blue-500" size={28} />
              <div>
                <h3 className="font-semibold text-lg">
                  Correo Electrónico
                </h3>
                <p className="text-slate-300">
                  ansotechstore@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-blue-500" size={28} />
              <div>
                <h3 className="font-semibold text-lg">
                  Teléfono / WhatsApp
                </h3>
                <p className="text-slate-300">
                  673 134 3364
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="text-blue-500" size={28} />
              <div>
                <h3 className="font-semibold text-lg">
                  Ubicación
                </h3>
                <p className="text-slate-300">
                  Guamúchil, Sinaloa, México
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="text-blue-500" size={28} />
              <div>
                <h3 className="font-semibold text-lg">
                  Horario de Atención
                </h3>
                <p className="text-slate-300">
                  Lunes a Viernes 
                </p>
                <p className="text-slate-300">
                  9:00 AM - 6:00 PM
                </p>
              </div>
            </div>

          </div>

          {/* Formulario */}
          <form className="bg-slate-900 p-8 rounded-xl shadow-lg">

            <div className="mb-5">
              <label className="block mb-2 font-medium">
                Nombre
              </label>
              <input
                type="text"
                placeholder="Tu nombre"
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="mb-5">
              <label className="block mb-2 font-medium">
                Empresa
              </label>
              <input
                type="text"
                placeholder="Nombre de la empresa"
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="mb-5">
              <label className="block mb-2 font-medium">
                Correo Electrónico
              </label>
              <input
                type="email"
                placeholder="correo@empresa.com"
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="mb-5">
              <label className="block mb-2 font-medium">
                Teléfono
              </label>
              <input
                type="tel"
                placeholder="Tu teléfono"
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="mb-5">
              <label className="block mb-2 font-medium">
                Mensaje
              </label>
              <textarea
                rows={5}
                placeholder="Describe brevemente tu proyecto o necesidad..."
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="
                w-full
                bg-blue-600
                hover:bg-blue-700
                py-3
                rounded-lg
                font-semibold
                transition
              "
            >
              Solicitar Información
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}