import { FaWhatsapp } from "react-icons/fa6";

export default function WhatsAppButton() {
  const phoneNumber = "526731343364"; // Reemplaza con tu número real
  const message =
    "Hola, me interesa conocer más sobre los servicios de AnsoTech.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed
        bottom-6
        right-6
        z-50
        flex
        items-center
        gap-3
        bg-green-500
        hover:bg-green-600
        text-white
        px-5
        py-3
        rounded-full
        shadow-xl
        transition-all
        duration-300
        hover:scale-105
      "
      aria-label="Contactar por WhatsApp"
    >
      <FaWhatsapp size={28} />
      <span className="hidden md:block font-medium">
        ¿Necesitas ayuda?
      </span>
    </a>
  );
}