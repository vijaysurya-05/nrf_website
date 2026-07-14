import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {

  const phoneNumber = "918073771916"; // Replace with your number

  return (

    <a
      href={`https://wa.me/${phoneNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
    >

      <FaWhatsapp />

    </a>

  );

};

export default WhatsAppButton;