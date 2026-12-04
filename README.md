# Aydın Lojistik

Aydın Lojistik kurumsal web sitesi. Statik, tek sayfalık bir HTML/CSS/JS sitesidir; sunucu taraflı derleme, paketleme veya ek bağımlılık gerektirmez.

## Proje Hakkında

K1 ve TÖO belgeli, sigortalı taşımacılık hizmeti veren Aydın Lojistik'in tanıtım sitesi. Karadeniz'den Türkiye'nin her noktasına kara yolu taşımacılığı, evden eve nakliyat, parça eşya taşıma, ofis taşımacılığı, konteyner taşımacılığı ve depolama hizmetlerini kapsar.

Slogan: **"Memnuniyet Taşır."**

## Özellikler

- Koyu tema, responsive tek sayfa tasarım
- Animasyonlu hero, scroll-driven bölümler (GSAP + ScrollTrigger), smooth scroll (Lenis)
- Türkiye haritasında aktif rota ve hizmet bölgeleri görselleştirmesi
- Hizmetler, süreç, telemetri (rakamlar), referanslar ve blog bölümleri
- İletişim formu ve sabit iletişim butonları (WhatsApp / telefon)
- K1 ve TÖO belge bilgisi

## Proje Yapısı

```
aydin-lojistik/
├── index.html        # Tek sayfa içerik ve yapı
├── css/
│   └── style.css     # Stil dosyası
└── js/
    └── main.js       # Animasyon ve etkileşim mantığı
```

## Yerel Çalıştırma

Sadece tarayıcıda açabilirsiniz:

```
index.html
```

Ya da yerel bir sunucu ile:

```bash
# Python
python -m http.server 8000

# Node
npx serve .
```

Ardından `http://localhost:8000` adresini açın.

> Not: GSAP, Lenis ve SplitType gibi kütüphaneler CDN (jsDelivr) üzerinden yüklenir; yerel çalıştırmada internet bağlantısı gerekir.

## Yayınlama

Statik bir site olduğu için GitHub Pages, Netlify, Vercel veya herhangi bir statik sunucuda yayınlanabilir. GitHub Pages için `main` branch'i ve kök (`/`) klasörünü seçmeniz yeterlidir.

## İletişim

- Adres: Yalı Mah. Yaşar Doğu Cad. 3/1 Terme / SAMSUN
- Telefon: [0542 455 97 06](tel:05424559706), [0544 450 97 06](tel:05444509706), [0541 450 97 06](tel:05414509706)
- E-posta: [info@aydinlojistik.com](mailto:info@aydinlojistik.com)
