export type BotReply = {
  text: string;
  quickReplies?: string[];
};

type BotRule = {
  keywords: string[];
  reply: BotReply;
};

const rules: BotRule[] = [
  {
    keywords: ["halo", "hai", "hi", "pagi", "siang", "sore", "malam"],
    reply: {
      text: "Halo! Selamat datang di MONO Studio 👋 Ada yang bisa aku bantu? Kamu bisa tanya soal ukuran, pengiriman, retur, pembayaran, atau voucher.",
      quickReplies: ["Panduan ukuran", "Info pengiriman", "Cara retur/tukar", "Voucher aktif"],
    },
  },
  {
    keywords: ["ukuran", "size", "ukur", "muat", "kekecilan", "kebesaran", "sizing"],
    reply: {
      text: "Sebagian besar pakaian MONO Studio tersedia dalam ukuran XS–XL, sementara sepatu memakai ukuran EU 38–43. Detail lengkap ada di tiap halaman produk pada bagian \"Ukuran & Perawatan\". Kalau ragu antar dua ukuran, kami sarankan ambil yang lebih besar untuk potongan oversized.",
      quickReplies: ["Cara retur/tukar", "Info pengiriman"],
    },
  },
  {
    keywords: ["ongkir", "kirim", "pengiriman", "sampai", "ekspedisi", "shipping", "kurir"],
    reply: {
      text: "Pengiriman ke seluruh Indonesia lewat ekspedisi rekanan, estimasi 2–5 hari kerja tergantung lokasi. Gratis ongkir otomatis berlaku untuk belanja di atas Rp600.000 dengan kode voucher GRATISONGKIR.",
      quickReplies: ["Voucher aktif", "Lacak pesanan"],
    },
  },
  {
    keywords: ["retur", "tukar", "kembali", "refund", "cacat", "rusak", "komplain produk"],
    reply: {
      text: "Retur atau tukar ukuran bisa dilakukan dalam 7 hari setelah barang diterima, selama label dan kondisi produk masih baik. Tim kami akan bantu proses retur lewat WhatsApp.",
      quickReplies: ["Chat tim CS", "Cara pembayaran"],
    },
  },
  {
    keywords: ["bayar", "pembayaran", "transfer", "payment", "metode bayar", "qris"],
    reply: {
      text: "Kami menerima transfer bank, e-wallet, dan QRIS. Setelah checkout, kamu akan diarahkan ke halaman pembayaran dengan kode referensi unik untuk konfirmasi otomatis.",
      quickReplies: ["Lacak pesanan", "Voucher aktif"],
    },
  },
  {
    keywords: ["lacak", "resi", "status pesanan", "pesanan saya", "order saya"],
    reply: {
      text: "Kamu bisa memantau status pesanan lewat halaman \"Pesanan Saya\" di menu Akun. Kalau butuh bantuan lebih detail soal satu pesanan, tim kami siap membantu lewat WhatsApp.",
      quickReplies: ["Chat tim CS"],
    },
  },
  {
    keywords: ["voucher", "promo", "diskon", "kode", "potongan"],
    reply: {
      text: "Voucher yang aktif sekarang: MONO10 (diskon 10% belanja pertama), GRATISONGKIR (gratis ongkir min. Rp600rb), HEMAT50K (potongan Rp50rb), dan DROP03 (diskon 15% koleksi Drop 03). Masukkan kodenya di halaman keranjang.",
      quickReplies: ["Info pengiriman", "Panduan ukuran"],
    },
  },
  {
    keywords: ["bahan", "material", "cuci", "rawat", "perawatan"],
    reply: {
      text: "Detail bahan dan cara perawatan tersedia di setiap halaman produk pada bagian \"Ukuran & Perawatan\" — biasanya mencantumkan komposisi kain dan instruksi cuci.",
      quickReplies: ["Panduan ukuran", "Cara retur/tukar"],
    },
  },
  {
    keywords: ["cs", "admin toko", "manusia", "orang", "bantuan langsung", "chat tim cs"],
    reply: {
      text: "Baik, aku sambungkan ke tim MONO Studio ya. Ketuk tombol \"Chat di WhatsApp\" di bawah untuk lanjut ngobrol langsung dengan tim kami.",
    },
  },
  {
    keywords: ["terima kasih", "makasih", "thanks", "oke", "ok"],
    reply: {
      text: "Sama-sama! Kalau ada pertanyaan lain seputar belanja di MONO Studio, tinggal ketik di sini ya 🙌",
    },
  },
];

const fallback: BotReply = {
  text: "Aku belum punya jawaban pasti soal itu. Tim MONO Studio siap bantu langsung lewat WhatsApp ya.",
  quickReplies: ["Panduan ukuran", "Info pengiriman", "Cara retur/tukar"],
};

export function getBotReply(input: string): BotReply {
  const needle = input.toLowerCase();
  const match = rules.find((rule) => rule.keywords.some((keyword) => needle.includes(keyword)));
  return match ? match.reply : fallback;
}

export const initialBotReply: BotReply = rules[0].reply;
