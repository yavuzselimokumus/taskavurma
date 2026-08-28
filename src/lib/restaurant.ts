// Central restaurant configuration.
// Every component reads from here — update the restaurant's real details in one place.

export const restaurant = {
  name: "Taş Kavurma",
  legalName: "Taş Kavurma",
  shortName: "Taş Kavurma",
  tagline: "Taş Gibi Değil, Taş Kavurma.",
  city: "Kartal",
  district: "Atalar",
  address: {
    line1: "Atalar, Üsküdar Cd. No:160",
    line2: "34862 Kartal / İstanbul",
    full: "Atalar, Üsküdar Cd. No:160, 34862 Kartal / İstanbul",
  },
  phone: {
    display: "0551 979 83 53",
    // tel: links must not contain spaces
    href: "tel:+905519798353",
  },
  // Set to a verified WhatsApp Business number when available, or null to hide WhatsApp CTAs.
  whatsappNumber: null as string | null,
  website: "taskavurma.com",
  domain: "https://taskavurma.com",
  rating: 4.3,
  reviewCount: 2596,
  priceRange: "₺400–600",
  priceRangeLabel: "Kişi Başı ₺400–600",
  category: "Türk Restoranı",
  closingTimeLabel: "02:00'ye Kadar Açık",
  services: ["Yerinde Servis", "Gel-Al", "Paket Servis"],

  // Replace with the real external ordering link (e.g. Yemeksepeti, Getir, Trendyol Yemek) when available.
  orderUrl: "#siparis",
  // Replace with the restaurant's actual Google Maps place URL.
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ta%C5%9F+Kavurma+Atalar+%C3%9Csk%C3%BCdar+Cd.+No%3A160+Kartal",
  // Replace with the actual Google Maps review URL once available.
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ta%C5%9F+Kavurma+Atalar+%C3%9Csk%C3%BCdar+Cd.+No%3A160+Kartal",
  instagramUrl: "https://instagram.com/",

  openingHours: {
    // Only the closing time (02:00) is confirmed from public listing data.
    // Do not invent exact opening times — keep this editable and clearly marked.
    note: "Bugünün çalışma saatleri için Google'dan kontrol edin.",
    days: [
      { label: "Pazartesi", hours: "Google'dan kontrol edin – 02:00" },
      { label: "Salı", hours: "Google'dan kontrol edin – 02:00" },
      { label: "Çarşamba", hours: "Google'dan kontrol edin – 02:00" },
      { label: "Perşembe", hours: "Google'dan kontrol edin – 02:00" },
      { label: "Cuma", hours: "Google'dan kontrol edin – 02:00" },
      { label: "Cumartesi", hours: "Google'dan kontrol edin – 02:00" },
      { label: "Pazar", hours: "Google'dan kontrol edin – 02:00" },
    ],
  },
} as const;

export const NAV_LINKS = [
  { label: "Ana Sayfa", href: "/#top" },
  { label: "Menü", href: "/#menu" },
  { label: "Hakkımızda", href: "/#hakkimizda" },
  { label: "Galeri", href: "/#galeri" },
  { label: "İletişim", href: "/#iletisim" },
] as const;
