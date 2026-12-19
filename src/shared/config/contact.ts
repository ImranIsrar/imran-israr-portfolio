/**
 * Client contact details — ek hi jagah, taake badalna asaan ho.
 *
 * TODO: asal details yahan bharein. Jab tak koi value khaali hai,
 * us ka button/link site par show hi nahi hoga (placeholder nahi
 * lagaya gaya taake client ghalat jagah message na kare).
 */
export const contact = {
  whatsappNumber: "923204565744",
  whatsappMessage:
    "Hi Imran, I saw your portfolio and I would like to discuss a project.",
  email: "imranisrar0@gmail.com",
  linkedin: "https://www.linkedin.com/in/imran-israr-12951a186/",
  github: "https://github.com/ImranIsrar",
};

/** wa.me link, ya null jab number set na ho. */
export function whatsappHref(): string | null {
  const digits = contact.whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(contact.whatsappMessage)}`;
}
