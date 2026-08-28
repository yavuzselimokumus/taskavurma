// Centralized image configuration.
//
// DEMO IMAGERY NOTICE:
// These are high-quality stock food/interior photographs used as placeholders
// for this demo build. They are not photographs of the actual Taş Kavurma
// restaurant. Swap the `id` values below with the restaurant's own photography
// before going live — every component reads images through this file, so a
// real photo shoot only needs to change values here.

function unsplash(id: string, width: number, height?: number) {
  const params = new URLSearchParams({
    q: "80",
    w: String(width),
    auto: "format",
    fit: "crop",
  });
  if (height) params.set("h", String(height));
  return `https://images.unsplash.com/photo-${id}?${params.toString()}`;
}

export type DemoImage = {
  id: string;
  alt: string;
};

export const IMAGES = {
  hero: {
    id: "1773209927906-8a4187066b41",
    alt: "Toprak kapta sıcak servis edilen Rize usulü kavurma",
  },
  about: {
    id: "1532636875304-0c89119d9b4d",
    alt: "Pilav, közlenmiş domates ve biber ile servis edilen ızgara köfte tabağı",
  },
  signature: {
    id: "1445979323117-80453f573b71",
    alt: "Sahanda sıcak servis edilen kavurma",
  },
  whyChoose: {
    id: "1620167790054-de54f34308bb",
    alt: "Pilav ve közlenmiş sebzelerle servis edilen ızgara et tabağı",
  },
  orderCta: {
    id: "1671048116414-67585c932b8f",
    alt: "Bol porsiyon servis edilen et ve pilav tabağı",
  },
  contact: {
    id: "1656956175775-c57f9a1ce034",
    alt: "Türk bayrağı ve sıcak oturma köşesiyle restoran girişi",
  },
} satisfies Record<string, DemoImage>;

export const MENU_IMAGES: Record<string, DemoImage> = {
  kavurma1: { id: "1445979323117-80453f573b71", alt: "Sahanda sıcak kavurma" },
  kavurma2: { id: "1773209927906-8a4187066b41", alt: "Güveçte kavrulmuş et parçaları" },
  kavurma3: { id: "1671048116663-eda1518a169b", alt: "Bol etli, sıcak servis edilen kavurma" },
  izgara1: { id: "1532636875304-0c89119d9b4d", alt: "Izgara köfte ve pilav tabağı" },
  izgara2: { id: "1730082460730-573793ec7c8f", alt: "Közde pişen et şişleri" },
  izgara3: { id: "1620167790054-de54f34308bb", alt: "Izgara et ve közlenmiş sebze tabağı" },
  pilav1: { id: "1715854501867-5533189a5e71", alt: "Sıcak servis edilen pirinç pilavı" },
  pilav2: { id: "1673646961623-40914a7e1932", alt: "Pilav ve çay ile sofra" },
  pilav3: { id: "1664648036569-6cadb4e78146", alt: "Domatesli pirinç pilavı" },
  corba1: { id: "1781332152758-8cb1d61f2192", alt: "Sıcak mercimek çorbası" },
  corba2: { id: "1605909388460-74ec8b204127", alt: "Kremalı sebze çorbası" },
  corba3: { id: "1547592166-23ac45744acd", alt: "Kırmızı mercimek çorbası" },
  kahvalti1: { id: "1580069491658-8220b0e8722d", alt: "Zengin serpme kahvaltı tabağı" },
  kahvalti2: { id: "1661685452870-e89b6e8c14fa", alt: "Türk kahvaltısı mezeleri" },
  kahvalti3: { id: "1647772809798-f34d785c981c", alt: "Kahvaltı sofrası genel görünüm" },
  tatli1: { id: "1705663106388-6c1c51ff5a8d", alt: "Şerbeti dökülen sıcak baklava" },
  tatli2: { id: "1640040520679-2ace58742f22", alt: "Fıstıklı baklava tepsisi" },
  tatli3: { id: "1589900586776-53db57559c73", alt: "Çeşitli Türk lokumu" },
  icecek1: { id: "1715017245420-9638115138a4", alt: "Kilim desenli sofrada çay bardağı" },
  icecek2: { id: "1623241237041-67ece20b63de", alt: "Demlenen çay, tütüyor" },
  icecek3: { id: "1600577274685-cf873ad706ed", alt: "Türk kahvesi ve çay" },
};

export const GALLERY_IMAGES: Record<
  "kavurma" | "izgara" | "sofra" | "mekan",
  DemoImage[]
> = {
  kavurma: [
    { id: "1445979323117-80453f573b71", alt: "Sahanda sıcak kavurma" },
    { id: "1773209927906-8a4187066b41", alt: "Güveçte kavrulmuş et" },
    { id: "1671048116663-eda1518a169b", alt: "Bol etli kavurma tabağı" },
    { id: "1671048110565-2e865490320d", alt: "Etli pilav tabağı" },
  ],
  izgara: [
    { id: "1532636875304-0c89119d9b4d", alt: "Izgara köfte ve pilav" },
    { id: "1730082460730-573793ec7c8f", alt: "Közde pişen et şişleri" },
    { id: "1620167790054-de54f34308bb", alt: "Izgara et tabağı" },
    { id: "1644833552760-ee64217a0a03", alt: "Izgara, pilav ve çay ile sofra" },
  ],
  sofra: [
    { id: "1614800443187-cc573044fa19", alt: "Zengin kahvaltı sofrası" },
    { id: "1658661521751-37eba144310a", alt: "Paylaşımlı sofra düzeni" },
    { id: "1644833552760-ee64217a0a03", alt: "Sıcak yemek sofrası" },
    { id: "1661685452870-e89b6e8c14fa", alt: "Mezelerle dolu sofra" },
  ],
  mekan: [
    { id: "1551530241-1ccbaa7a9a84", alt: "Sıcak aydınlatmalı restoran salonu" },
    { id: "1656956175775-c57f9a1ce034", alt: "Türk bayraklı restoran girişi" },
    { id: "1738950255402-a39ff4007691", alt: "Şık restoran iç mekanı" },
    { id: "1552566626-52f8b828add9", alt: "Restoran oturma alanı" },
    { id: "1517248135467-4c7edcad34c4", alt: "Modern restoran salonu" },
  ],
};

export function imageUrl(image: DemoImage, width: number, height?: number) {
  return unsplash(image.id, width, height);
}
