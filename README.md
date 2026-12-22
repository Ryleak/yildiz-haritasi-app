<div align="center">

<img src="src/star.svg" width="72" alt="">

# Yıldız Haritası

**Doğduğun andaki gökyüzünü hesaplayan ve düz dille anlatan doğum haritası**

[**Uygulamayı aç**](https://ryleak.github.io/yildiz-haritasi-app/) · Türkçe · [English](README.en.md)

[![Yayın](https://github.com/Ryleak/yildiz-haritasi-app/actions/workflows/pages.yml/badge.svg)](https://github.com/Ryleak/yildiz-haritasi-app/actions/workflows/pages.yml)
[![Lisans: AGPL v3+](https://img.shields.io/badge/lisans-AGPL%20v3%2B-bc272d)](LICENSE)

<img src="docs/ana-sayfa.png" width="820" alt="Solda doğum bilgileri formu, sağda örnek doğum çemberi">

</div>

Doğum tarihini, saatini ve yerini gir. Uygulama haritanı tarayıcında hesaplar ve astroloji bilmeyenlerin de anlayacağı bir rapor hazırlar. Üyelik gerekmez, doğum bilgilerin hiçbir sunucuya gönderilmez.

> [!NOTE]
> Gök cisimlerinin konumları astronomik olarak hesaplanır. Yorumlar ise astroloji geleneğine dayanır ve bilimsel öngörü değildir. Sağlık, para ya da hukuk kararı için kullanma.

## Neler var?

| Bölüm | Ne anlatır? |
|---|---|
| **Kişiliğin** | Güneş, Ay ve Yükselen burcun; nasıl biri olduğun ve insanların seni nasıl gördüğü. |
| **Aşk, iş, para ve eğitim** | Hayatın dört büyük konusunda neye yatkın olduğun ve nerede zorlandığın. |
| **Gezegenler, evler ve açılar** | On gezegen, hayatının on iki alanı, içindeki uyum ve çatışmalar. |
| **Yaş dönemlerin** | Hayatının kırılma noktaları, şu an nerede olduğun ve kapıların açıldığı yaşlar. |
| **Yıl yıl hayatın** | 31 yılın her biri için ana konu, duygular, fırsat ve emek isteyen yer. |
| **Şehirlerin** | Aşk, kariyer, eğitim ve yuva için sana en uygun şehirler. |

Her yorum, astroloji bilmeyen birinin ilk okuyuşta anlayacağı bir paragraftır. Dereceler ve hesaplar rapor sonundaki “Hesap ayrıntısı” bölümündedir. Arayüz ve bütün yorumlar Türkçe ve İngilizcedir.

**Örnek harita:** Mustafa Kemal Atatürk, 4 Ocak 1881, 11.33, Selanik. Kesin doğum kaydı olmadığı için tarih ve saat varsayımdır.

## Gizlilik

- Doğum bilgilerin veritabanına, adres çubuğuna ya da tarayıcı deposuna yazılmaz.
- Kopyalanan özet adını, doğum yerini ve tarihini içermez. Paylaşım kartında da bunlar yazmaz; adın yalnız sen istersen görünür. PDF rapor doğum bilgilerini içerir. Kartlar ve PDF tarayıcıda hazırlanır, hiçbir yere gönderilmez.
- Site GitHub Pages üzerinde durur. GitHub, her sitede olduğu gibi sayfa isteklerini görür.

## Nasıl hesaplanır?

- **Konumlar:** Swiss Ephemeris ile tropikal ve yer merkezli boylamlar.
- **Evler:** Placidus ve tam burç. Placidus'un tanımsız olduğu enlemlerde Porphyry.
- **Saat:** Doğum yerinin tarihsel saat dilimi kuralları. Standart saatten önceki tarihlerde dilimin yerel ortalama saati kullanılır. Doğum saatinin etkisini görebilmen için on dakika öncesi ve sonrası da hesaplanır.
- **Sınırlar:** 1881 ve sonrası, 69° güney ile 79° kuzey enlemleri arası. Eski saat kayıtları belirsiz olabilir. Geçişler günlük taranır, bir günden kısa geri dönüşler kaçabilir.

## Geliştirme

Node.js 24 veya üstü gerekir. Yerel sunucu için örnekte Python kullanılıyor, herhangi bir statik sunucu da olur.

```sh
npm ci --ignore-scripts
npm test
npm run build
python -m http.server 4217 --bind 127.0.0.1 --directory dist
```

Ardından <http://127.0.0.1:4217/> adresini aç. Dosyayı doğrudan açmak çalışmaz, çünkü Web Worker ve WebAssembly HTTP ister.

| Yol | İçerik |
|---|---|
| `src/engine.js`, `src/worker.js` | Astronomik hesap |
| `src/analysis.js`, `src/guide.js` | Raporun ve çemberlerin kurulması |
| `src/card.js`, `src/pdf.js`, `src/share.js` | Paylaşım kartları ve PDF rapor |
| `src/*-readings.js`, `src/aspects-*.js`, `src/houses-*.js`, `src/placements.js`, `src/points.js`, `src/sun-moon.js`, `src/life.js`, `src/years.js`, `src/*-text.js` | Yorum metinleri |
| `tests/` | Hesap, metin doluluğu ve tekrar testleri |
| `data.py` | Şehir dizinini güncelleyen betik |

Değişiklikler PR ile gelir ve testten geçer. Ana dala birleşen sürüm otomatik yayımlanır.

## Veriler ve lisans

Uygulama kodu [GNU AGPL sürüm 3 veya üstü](LICENSE) ile lisanslıdır. Üçüncü taraf bileşenler kendi lisanslarına tabidir:

- [Swiss Ephemeris](https://www.astro.com/swisseph/swephprg.htm) ve [swisseph-wasm](https://github.com/prolaxu/swisseph-wasm): astronomik hesap
- [GeoNames](https://www.geonames.org/): şehirler ve saat dilimleri, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Kayıtlar seçilmiş, sadeleştirilmiş ve Türkçe karşılıklarla genişletilmiştir.
- [Natural Earth](https://www.naturalearthdata.com/): kıyı çizgileri, kamu malı
- [Moment Timezone](https://momentjs.com/timezone/) ve [IANA](https://www.iana.org/time-zones): saat dilimi kuralları
- [Inter](https://rsms.me/inter/): yazı tipi
