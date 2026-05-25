import { MessageSquareText } from "lucide-react";

export default function WhatsAppButton() {
  const handleClick = () => {
    // Standard floating whatsapp click - opens standard support chat
    const number = "1234567890";
    const text = "Hello EAOT AI support team! I would like to inquire about enterprise licenses.";
    const url = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <button
      id="whatsapp-floating-btn"
      onClick={handleClick}
      title="Chat with an Enterprise Specialist via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white p-3.5 rounded-full shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:shadow-emerald-500/40 group hover:pr-5 border border-emerald-400/20"
    >
      <MessageSquareText className="w-5.5 h-5.5 animate-pulse" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-32 group-hover:ml-2 text-xs font-semibold whitespace-nowrap transition-all duration-300">
        Enterprise WhatsApp
      </span>
    </button>
  );
}
