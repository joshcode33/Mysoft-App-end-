// Coordonnées publiques : valeurs des « Paramètres du site » (Convex), avec les valeurs
// actuelles du site comme repli. Aucun import serveur : utilisable partout.
export const DEFAULT_CONTACT = {
  email: "contact.mysoft@mysft.site",
  phone: "+243 851 193 495",
  whatsapp: "+243851193495",
};

export function contactFromSettings(settings) {
  const s = settings ?? {};
  const email = s.contactEmail || DEFAULT_CONTACT.email;
  const phone = s.phone || DEFAULT_CONTACT.phone;
  const whatsappDigits = (s.whatsapp || DEFAULT_CONTACT.whatsapp).replace(/\D/g, "");
  return {
    email,
    phone,
    phoneTel: phone.replace(/[^\d+]/g, ""),
    whatsappUrl: `https://wa.me/${whatsappDigits}`,
    address: s.address || "",
    instagramUrl: s.instagramUrl || "",
    facebookUrl: s.facebookUrl || "",
    youtubeUrl: s.youtubeUrl || "",
    linkedinUrl: s.linkedinUrl || "",
  };
}
