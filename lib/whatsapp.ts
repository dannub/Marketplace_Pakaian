const STORE_WHATSAPP_NUMBER = "6281234567890";

export function buildWhatsappLink(message: string, phone: string = STORE_WHATSAPP_NUMBER) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}

export function productInquiryMessage(productName: string) {
  return `Halo MONO Studio, saya mau tanya-tanya soal produk "${productName}" 🙏`;
}

export function supportInquiryMessage() {
  return "Halo MONO Studio, saya butuh bantuan dari tim customer service 🙏";
}
