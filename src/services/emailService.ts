import emailjs from "emailjs-com";

export const sendEmail = async (data: {
  name: string;
  email: string;
  message: string;
}) => {
  return emailjs.send(
    "service_id", // Remplace par ton service ID
    "template_id", // Remplace par ton template ID
    data,
    "user_id" // Ton user ID EmailJS
  );
};
