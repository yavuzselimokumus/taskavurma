import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { restaurant } from "@/lib/restaurant";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description: "Taş Kavurma web sitesi gizlilik politikası.",
};

export default function GizlilikPage() {
  return (
    <>
      <Navbar />
      <main className="bg-cream pb-20 pt-32 md:pt-40">
        <div className="mx-auto max-w-2xl px-5 md:px-8">
          <h1 className="font-display text-4xl font-bold text-charcoal">
            Gizlilik Politikası
          </h1>
          <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-charcoal/75">
            <p>
              {restaurant.name} olarak ziyaretçilerimizin gizliliğine önem
              veriyoruz. Bu web sitesi, size restoranımız, menümüz, konumumuz
              ve iletişim bilgilerimiz hakkında bilgi vermek amacıyla
              hazırlanmıştır.
            </p>
            <p>
              Web sitesi üzerinden kişisel veri toplayan bir form
              bulunmamaktadır. Telefon veya sipariş bağlantılarına
              tıkladığınızda ilgili uygulama (arama, harita veya sipariş
              platformu) kendi gizlilik politikası kapsamında çalışır.
            </p>
            <p>
              Sorularınız için bizimle {restaurant.phone.display} numaralı
              telefondan iletişime geçebilirsiniz.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
