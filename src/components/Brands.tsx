import { GrHp } from 'react-icons/gr';

//export default function Brands() {
  export default function IconoHP() { 
 const brands = [
    "Lenovo",
    "Dell",
    "HP",
    "Samsung",
    "Kingston",
    "TP-Link",
    "MikroTik",
    "Epson",
    "Canon",
    "Asus",
    "Intel",
    "AMD",
  ];

  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Marcas que Trabajamos
          </h2>

          <p className="mt-4 text-slate-600 max-w-3xl mx-auto">
            Colaboramos con fabricantes y proveedores líderes
            para ofrecer soluciones tecnológicas confiables y
            adaptadas a las necesidades de nuestros clientes.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-16">
          {brands.map((brand) => (
            <div
              key={brand}
              className="
                bg-slate-50
                border
                border-slate-200
                rounded-xl
                p-6
                flex
                items-center
                justify-center
                text-lg
                font-semibold
                text-slate-700
                hover:bg-blue-50
                hover:border-blue-300
                hover:text-blue-700
                transition
              "
            >
              {brand}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}