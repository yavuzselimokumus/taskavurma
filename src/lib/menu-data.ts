import { MENU_IMAGES, type DemoImage } from "./images";

// DEMO MENU DATA
// These categories, items, descriptions and prices are illustrative placeholders
// built to show realistic Turkish-restaurant menu UX. They are not the restaurant's
// confirmed menu or pricing. Replace with real items before launch — every menu
// card on the site is generated from this single file.

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string | null; // null -> show "Fiyat için güncel menüyü inceleyin"
  image?: DemoImage;
  badge?: "Şef Önerisi" | "Yeni" | "Çok Satan";
};

export type MenuCategory = {
  id: string;
  label: string;
  description: string;
  items: MenuItem[];
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "kavurmalar",
    label: "Kavurmalar",
    description: "Sacda ve sahanda, sıcak servis edilen kavurma çeşitleri.",
    items: [
      {
        id: "dana-kavurma",
        name: "Özel Dana Kavurma",
        description: "İnce kıyılmış dana eti, sac üzerinde kendi yağında kavrulur, sıcak servis edilir.",
        price: "₺420",
        image: MENU_IMAGES.kavurma1,
        badge: "Şef Önerisi",
      },
      {
        id: "kusbasi-kavurma",
        name: "Kuşbaşı Kavurma",
        description: "Küp doğranmış dana kuşbaşı, biber ve soğanla harmanlanıp güveçte pişirilir.",
        price: "₺440",
        image: MENU_IMAGES.kavurma2,
      },
      {
        id: "mantarli-kavurma",
        name: "Mantarlı Kavurma",
        description: "Taze mantar ilaveli, bol soslu dana kavurma.",
        price: "₺460",
        image: MENU_IMAGES.kavurma3,
      },
      {
        id: "kaburga-kavurma",
        name: "Kaburga Kavurma",
        description: "Kemikli dana kaburga, uzun süre kavrularak yumuşak dokuya getirilir.",
        price: null,
      },
    ],
  },
  {
    id: "izgara",
    label: "Izgara",
    description: "Mangalda hazırlanan et ve köfte çeşitleri.",
    items: [
      {
        id: "adana-kebap",
        name: "Adana Kebap",
        description: "El yapımı, acılı kıyma kebabı; közlenmiş domates ve biberle servis edilir.",
        price: "₺380",
        image: MENU_IMAGES.izgara1,
        badge: "Çok Satan",
      },
      {
        id: "sis-kebap",
        name: "Dana Şiş",
        description: "Marine edilmiş dana eti, odun ateşinde şişte pişirilir.",
        price: "₺450",
        image: MENU_IMAGES.izgara2,
      },
      {
        id: "kanat-izgara",
        name: "Tavuk Kanat Izgara",
        description: "Özel baharat karışımıyla marine edilmiş, mangalda izgara tavuk kanat.",
        price: "₺320",
        image: MENU_IMAGES.izgara3,
      },
      {
        id: "kofte-izgara",
        name: "Izgara Köfte",
        description: "El yapımı köfte harcı, mangalda pişirilip pilav eşliğinde sunulur.",
        price: "₺360",
      },
    ],
  },
  {
    id: "pilav-yan",
    label: "Pilav & Yan Lezzetler",
    description: "Ana yemeklerin vazgeçilmez tamamlayıcıları.",
    items: [
      {
        id: "pirinc-pilavi",
        name: "Tereyağlı Pirinç Pilavı",
        description: "Tane tane pişmiş, tereyağıyla harmanlanmış pilav.",
        price: "₺90",
        image: MENU_IMAGES.pilav1,
      },
      {
        id: "bulgur-pilavi",
        name: "Domatesli Bulgur Pilavı",
        description: "Domates ve biber sos ile hazırlanan geleneksel bulgur pilavı.",
        price: "₺80",
        image: MENU_IMAGES.pilav3,
      },
      {
        id: "közlenmiş-sebze",
        name: "Közlenmiş Sebze Tabağı",
        description: "Patlıcan, biber ve domatesin köz aromasıyla buluştuğu yan lezzet.",
        price: "₺100",
      },
      {
        id: "cacik",
        name: "Cacık",
        description: "Yoğurt, salatalık ve taze nane ile hazırlanan geleneksel cacık.",
        price: "₺70",
      },
    ],
  },
  {
    id: "corbalar",
    label: "Çorbalar",
    description: "Güne veya öğüne sıcak bir başlangıç.",
    items: [
      {
        id: "mercimek-corbasi",
        name: "Mercimek Çorbası",
        description: "Klasik kırmızı mercimek çorbası, limon dilimi ile servis edilir.",
        price: "₺60",
        image: MENU_IMAGES.corba3,
      },
      {
        id: "ezogelin",
        name: "Ezogelin Çorbası",
        description: "Bulgur, kırmızı mercimek ve nane ile hazırlanan geleneksel çorba.",
        price: "₺65",
        image: MENU_IMAGES.corba1,
      },
      {
        id: "yayla-corbasi",
        name: "Yayla Çorbası",
        description: "Yoğurt bazlı, nane ve tereyağıyla tamamlanan yayla çorbası.",
        price: "₺65",
        image: MENU_IMAGES.corba2,
      },
    ],
  },
  {
    id: "kahvalti",
    label: "Kahvaltı",
    description: "Sabah saatlerinde zengin bir Türk kahvaltısı deneyimi.",
    items: [
      {
        id: "serpme-kahvalti",
        name: "Serpme Kahvaltı (Kişi Başı)",
        description: "Peynir çeşitleri, zeytin, reçel, bal, kaymak ve daha fazlasıyla zengin kahvaltı sofrası.",
        price: "₺350",
        image: MENU_IMAGES.kahvalti1,
        badge: "Şef Önerisi",
      },
      {
        id: "menemen",
        name: "Menemen",
        description: "Domates, biber ve yumurta ile tavada hazırlanan klasik menemen.",
        price: "₺180",
        image: MENU_IMAGES.kahvalti2,
      },
      {
        id: "sucuklu-yumurta",
        name: "Sucuklu Yumurta",
        description: "Sahanda sucuk ve yumurta.",
        price: "₺170",
        image: MENU_IMAGES.kahvalti3,
      },
    ],
  },
  {
    id: "tatlilar",
    label: "Tatlılar",
    description: "Sofranızı tatlandıracak geleneksel lezzetler.",
    items: [
      {
        id: "fistikli-baklava",
        name: "Fıstıklı Baklava",
        description: "İnce yufka katları arasında Antep fıstığı, sıcak şerbetle servis edilir.",
        price: "₺140",
        image: MENU_IMAGES.tatli2,
        badge: "Çok Satan",
      },
      {
        id: "sicak-baklava",
        name: "Sıcak Baklava (Kaymaklı)",
        description: "Sıcak servis edilen baklava, yanında kaymak ile.",
        price: "₺160",
        image: MENU_IMAGES.tatli1,
      },
      {
        id: "lokum",
        name: "Türk Lokumu Tabağı",
        description: "Karışık aromalı, geleneksel Türk lokumu.",
        price: "₺90",
        image: MENU_IMAGES.tatli3,
      },
    ],
  },
  {
    id: "icecekler",
    label: "İçecekler",
    description: "Sıcak ve soğuk içecek seçenekleri.",
    items: [
      {
        id: "cay",
        name: "Türk Çayı",
        description: "İnce belli bardakta demleme çay.",
        price: "₺30",
        image: MENU_IMAGES.icecek2,
      },
      {
        id: "turk-kahvesi",
        name: "Türk Kahvesi",
        description: "Geleneksel usulde pişirilen Türk kahvesi.",
        price: "₺60",
        image: MENU_IMAGES.icecek3,
      },
      {
        id: "ayran",
        name: "Ayran",
        description: "Ev yapımı, soğuk servis edilen ayran.",
        price: "₺40",
        image: MENU_IMAGES.icecek1,
      },
      {
        id: "meyve-suyu",
        name: "Taze Sıkma Meyve Suyu",
        description: "Mevsimine göre taze sıkılmış meyve suyu.",
        price: null,
      },
    ],
  },
];
