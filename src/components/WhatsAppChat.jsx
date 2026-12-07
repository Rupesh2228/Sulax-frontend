import { WhatsAppIcon } from './MessageIcons.jsx';
import '../styles/whatsapp-chat.css';

const WHATSAPP_NUMBER = '9779808780888';
const GENERAL_MESSAGE = 'Hello Sulax Collection! I would like to know more about your products and services.';

export default function WhatsAppChat({ productName }) {
  const message = productName
    ? `Hello Sulax Collection! I'm interested in ${productName}. Could you please provide more information about this product, its available sizes, stock, and delivery?`
    : GENERAL_MESSAGE;
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <a
      className="whatsapp-chat"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Sulax Collection on WhatsApp"
      title="Chat with us"
    >
      <WhatsAppIcon size={28} />
      <span className="whatsapp-chat__label">Chat with us</span>
    </a>
  );
}
