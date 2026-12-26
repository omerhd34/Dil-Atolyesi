# Dil Atölyesi

Yapay zeka destekli alıştırmalarla adım adım İngilizce öğrenmeyi hedefleyen web tabanlı dil öğrenme platformu.

- **Öğrenilen dil:** İngilizce (CEFR: A1–C2)
- **Arayüz dili:** Türkçe (`tr`); çoklu dil altyapısı hazır
- **Dağıtım:** Tek Next.js uygulaması (UI + API), [Vercel](https://vercel.com) hedefli

---

## Özellikler

| Alan                                  | Açıklama                                                                                                                           |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Dil bilgisi**                       | Konu anlatımları, alıştırmalar (çoktan seçmeli, boşluk doldurma, dinleme, karışık sınav), birleşik egzersizler ve seviye sınavları |
| **Kelime**                            | Kategori bazlı kelime listeleri, günlük kota, bilinen kelimeler, fiil tabloları, kelime sınavı                                     |
| **Okuma / dinleme / yazma / konuşma** | Seviye kilitleri, pratik ve sınav modları, yerel ilerleme ve taslak saklama                                                        |
| **Oyunlar**                           | Kelime, dil bilgisi, okuma ve dinleme oyunları (adam asmaca, kelime eşleştirme, hata avı, cümle kurma vb.)                         |
| **Ödül sistemi**                      | XP, Güç ve Jeton; günlük görevler, seri ödülleri, başarımlar, haftalık sıralama ve avatar dükkânı                                  |
| **Atölye**                            | Dashboard, seri (streak), bildirimler, kaldığın yerden devam, ayarlar ve ilerleme sıfırlama                                        |
| **Kimlik doğrulama**                  | Kayıt, e-posta doğrulama, JWT access + refresh, profil ve avatar yönetimi                                                          |
| **Tema & erişilebilirlik**            | Açık / koyu / sistem teması, mobil öncelikli arayüz, shadcn/ui bileşenleri                                                         |

İçerik büyük ölçüde `web/data/` altında TypeScript modülleri olarak tutulur; veritabanı kullanıcı, kelime durumu, seri ve ilerleme için kullanılır.

---

## Teknoloji yığını

| Katman     | Seçim                                                  |
| ---------- | ------------------------------------------------------ |
| Framework  | [Next.js 16](https://nextjs.org) (App Router)          |
| Dil        | TypeScript (strict)                                    |
| Stil       | Tailwind CSS 4, [shadcn/ui](https://ui.shadcn.com)     |
| Durum      | [Zustand](https://zustand.docs.pmnd.rs) (`web/store/`) |
| API        | Route Handlers → `/api/v1`                             |
| Doğrulama  | [Zod](https://zod.dev)                                 |
| Veritabanı | MySQL 8+ / MariaDB, [Prisma 7](https://www.prisma.io)  |
| i18n       | [next-intl](https://next-intl.dev)                     |
| Auth       | bcrypt, JWT, HTTP-only çerezler                        |

---

## Depo yapısı

```
eng_web/
└── web/                      # Tek uygulama (arayüz + API)
    ├── app/
    │   ├── [locale]/         # Dil tabanlı sayfalar (/tr/...)
    │   │   ├── (workshop)/   # Panel, dersler, beceriler, oyunlar, sıralama, ayarlar
    │   │   └── ...           # Kayıt, hesap, paketler, iletişim, SSS vb.
    │   ├── api/v1/           # REST API
    │   └── styles/           # Bölümlere ayrılmış CSS dosyaları
    ├── components/
    │   ├── brand/            # Marka bileşenleri
    │   ├── features/         # Özellik bileşenleri
    │   ├── i18n/             # Çeviri metni bileşenleri
    │   ├── icons/            # İkonlar
    │   ├── layout/           # Sayfa düzeni
    │   ├── providers/        # React sağlayıcıları
    │   └── ui/               # shadcn/ui bileşenleri
    ├── data/                 # Ders, kelime, okuma, dinleme, yazma, konuşma ve oyun içerikleri
    ├── hooks/                # React hook'ları
    ├── i18n/                 # Çoklu dil yapılandırması
    ├── lib/                  # Yardımcı modüller
    │   └── server/           # Yalnızca sunucuda çalışan kod
    ├── messages/             # Arayüz metinleri
    │   ├── en/
    │   └── tr/
    ├── prisma/               # Veri modeli ve migration'lar
    ├── public/               # Statik dosyalar
    ├── scripts/              # Yardımcı betikler
    ├── store/                # Zustand mağazaları
    ├── types/                # TypeScript tipleri
    └── validators/           # Doğrulama şemaları
```

Backend ayrı bir sunucu değildir; tüm API `web/app/api/v1` altındaki Next.js Route Handler'larıdır.

---

## Telif hakkı

© 2026 Ömer Halis Demir. Tüm hakları saklıdır.

Bu depodaki kod, ders içerikleri, metinler ve görseller yazılı izin alınmadan kopyalanamaz, değiştirilemez, dağıtılamaz ve ticari ya da kişisel amaçla kullanılamaz. Üçüncü taraf kütüphaneler kendi lisanslarına tabidir.
