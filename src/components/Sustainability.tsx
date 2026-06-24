import {
  Leaf,
  Recycle,
  Laptop,
  ShieldCheck
} from "lucide-react";

export default function Sustainability() {
  return (
    <section className="bg-slate-900 text-white py-24">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <Recycle
          size={72}
          className="mx-auto text-green-400 mb-6"
        />

        <h2 className="text-4xl font-bold">
          Tecnología con Propósito
        </h2>

        <p className="mt-6 text-xl text-slate-300">
          En AnsoTech promovemos la reutilización y el
          reacondicionamiento de equipos tecnológicos para
          reducir residuos electrónicos y acercar tecnología
          confiable a más personas y organizaciones.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-12">

          <div className="bg-slate-800 rounded-xl p-6">
            <Laptop className="text-blue-500" />
             Menos residuos electrónicos
          </div>
            
          <div className="bg-slate-800 rounded-xl p-6">
            <Recycle className="text-green-500" />
             Equipos reacondicionados certificados
          </div>

          <div className="bg-slate-800 rounded-xl p-6">
            <Leaf className="text-green-500" />
             Menor impacto ambiental
          </div>

          <div className="bg-slate-800 rounded-xl p-6">
            <ShieldCheck className="text-blue-500" />
             Tecnología accesible para todos
          </div>

        </div>

      </div>
    </section>
  );
}