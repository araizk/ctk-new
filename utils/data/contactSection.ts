import { getContactSocialLinks } from "./socialMedia";

export const CONTACT_SECTION_DATA = {
  title: "Tell us what you want to build",
  backgroundImage: "/Images/ConactUs.webp",

  formFields: [
    {
      id: "name",
      label: "Name",
      type: "text",
      placeholder: "Your name",
      required: true,
    },
    {
      id: "company",
      label: "Company Name",
      type: "text",
      placeholder: "Your company",
      required: false,
    },
    {
      id: "email",
      label: "Email",
      type: "email",
      placeholder: "Work email",
      required: true,
    },
    {
      id: "message",
      label: "Message",
      type: "textarea",
      placeholder: "What would you like to build, automate, or fix? (optional)",
      required: false,
      rows: 2,
    },
  ],

  uploadSection: {
    icon: "/Images/upload-icon.png",
    text: "Upload file",
    altText: "Upload",
  },

  submitButton: {
    text: "Request my strategy call",
    className:
      "bg-[#000] text-white px-7 py-2 rounded-full shadow hover:bg-[#16324f]/90 transition-colors cursor-pointer",
  },

  contactInfo: [
    {
      id: "location",
      title: "Location:",
      content: ["Hyderabad, India"],
      type: "text",
    },
    {
      id: "email",
      title: "Email:",
      content: ["info@codetokloud.com"],
      type: "link",
      href: "mailto:info@codetokloud.com",
      className: "text-[#16324f] underline text-xl",
    },
  ],

  socialMedia: {
    title: "Follow us at:",
    links: getContactSocialLinks(),
  },
};
