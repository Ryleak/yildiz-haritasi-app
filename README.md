<div align="center">

<img src="src/star.svg" width="72" alt="">

# Yıldız Haritası

**Doğduğun andaki gökyüzünü hesaplayan ve düz dille anlatan doğum haritası**

[**Haritanı çıkar →**](https://ryleak.github.io/yildiz-haritasi-app/)

Türkçe · [English](README.en.md)

[![Yayın](https://github.com/Ryleak/yildiz-haritasi-app/actions/workflows/pages.yml/badge.svg)](https://github.com/Ryleak/yildiz-haritasi-app/actions/workflows/pages.yml)
[![Lisans: AGPL v3+](https://img.shields.io/badge/lisans-AGPL%20v3%2B-bc272d)](LICENSE)

<img src="docs/ana-sayfa.png" width="820" alt="Solda doğum bilgileri formu, sağda örnek doğum çemberi">

</div>

Doğum tarihini, saatini ve yerini gir. Uygulama haritanı tarayıcında hesaplar ve astroloji bilmeyenlerin de ilk okuyuşta anlayacağı bir rapor hazırlar.

- **Ücretsiz ve üyeliksiz.** Siteyi açar, bilgilerini girer ve okursun.
- **Gizli.** Doğum bilgilerin hiçbir sunucuya gönderilmez.
- **İki dilli.** Arayüz ve bütün yorumlar Türkçe ve İngilizcedir.

> [!NOTE]
> Gök cisimlerinin konumları astronomik olarak hesaplanır. Yorumlar ise astroloji geleneğine dayanır ve bilimsel öngörü değildir. Sağlık, para ya da hukuk kararı için kullanma.

## Neler var?

| Bölüm | Ne anlatır? |
|---|---|
| **Kişiliğin** | Güneş, Ay ve Yükselen burcun; nasıl biri olduğun ve insanların seni nasıl gördüğü. |
| **Aşk, iş, para ve eğitim** | Hayatın dört büyük konusunda neye yatkın olduğun ve nerede zorlandığın. |
| **Eş uyumu** | İki kişinin haritasını karşılaştıran ayrı sayfa. |
| **Doğum saatini bulma** | Saatini bilmeyenler için, hayatındaki olayların tarihlerinden en uygun üç saat. |
| **Gezegenler, evler ve açılar** | On gezegen, hayatının on iki alanı, içindeki uyum ve çatışmalar. |
| **Yaş dönemlerin** | Hayatını tek çizgide gösteren yaşam çizgisi, yalnız sana ait kırılmalar, herkesin geçtiği yaş eşikleri, şu an nerede olduğun ve kapıların açıldığı yaşlar. |
| **Yıl yıl hayatın** | Önündeki yılların ana konusu ve gün gün kırılımı; on beş yaşından bugüne yaşadığın yıllar ve kırılmaları. |
| **Şehirlerin** | 30 şehir arasından aşk, kariyer, eğitim ve yuva için sana en uygun olanlar. |

Yorumlar dolu paragraflar hâlindedir. Dereceler ve hesaplar rapor sonundaki “Hesap ayrıntısı” bölümündedir.

**Örnek harita:** Mustafa Kemal Atatürk, 4 Ocak 1881, 11.33, Selanik. Kesin doğum kaydı olmadığı için tarih ve saat varsayımdır.

## Paylaşım kartları ve PDF

<div align="center">
<img src="docs/kartlar.png" width="900" alt="Dört paylaşım kartı: Güneş Koç, aşk ve evlilik, ilk Satürn dönüşü ve Münih">
</div>

Beğendiğin yorumu tek dokunuşla karta çevirirsin. Kartlar gönderi ve hikâye boyutunda hazırlanır; telefonda doğrudan paylaşılır, bilgisayarda indirilir. Raporun tamamını da PDF olarak indirebilirsin. Yukarıdaki kartlar hayali bir doğum bilgisiyle üretilmiştir.

## Gizlilik

- Doğum bilgilerin veritabanına, adres çubuğuna ya da tarayıcı deposuna yazılmaz.
- Kopyalanan özet adını, doğum yerini ve tarihini içermez. Paylaşım kartında doğum tarihin, saatin ve yerin yazmaz. Adını girdiysen kartta görünür, tek dokunuşla kaldırabilirsin. PDF rapor doğum bilgilerini içerir. Kartlar ve PDF tarayıcıda hazırlanır, hiçbir yere gönderilmez.
- Site GitHub Pages üzerinde durur. GitHub, her sitede olduğu gibi sayfa isteklerini görür.

## Teknik bilgiler

<details>
<summary><b>Nasıl hesaplanır?</b></summary>

- **Konumlar:** Swiss Ephemeris ile tropikal ve yer merkezli boylamlar.
- **Evler:** Placidus ve tam burç. Placidus'un tanımsız olduğu enlemlerde Porphyry.
- **Saat:** Doğum yerinin tarihsel saat dilimi kuralları. Standart saatten önceki tarihlerde dilimin yerel ortalama saati kullanılır. Doğum saatinin etkisini görebilmen için on dakika öncesi ve sonrası da hesaplanır.
- **Sınırlar:** 1881 ve sonrası, 69° güney ile 79° kuzey enlemleri arası. Eski saat kayıtları belirsiz olabilir. Geçişler günlük taranır, bir günden kısa geri dönüşler kaçabilir.

</details>

<details>
<summary><b>Geliştirme</b></summary>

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
| `src/*-readings.js`, `src/aspects-*.js`, `src/depth.js`, `src/shadow.js`, `src/houses.js`, `src/house-signs.js`, `src/placements.js`, `src/points.js`, `src/sun-moon.js`, `src/life.js`, `src/years.js`, `src/*-text.js` | Yorum metinleri |
| `tests/` | Hesap, metin doluluğu ve tekrar testleri |
| `data.py` | Şehir dizinini güncelleyen betik |

Değişiklikler PR ile gelir ve testten geçer. Ana dala birleşen sürüm otomatik yayımlanır.

</details>

## Veriler ve lisans

Uygulama kodu [GNU AGPL sürüm 3 veya üstü](LICENSE) ile lisanslıdır. Üçüncü taraf bileşenler kendi lisanslarına tabidir:

- [Swiss Ephemeris](https://www.astro.com/swisseph/swephprg.htm) ve [swisseph-wasm](https://github.com/prolaxu/swisseph-wasm): astronomik hesap
- [GeoNames](https://www.geonames.org/): şehirler ve saat dilimleri, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Kayıtlar seçilmiş, sadeleştirilmiş ve Türkçe karşılıklarla genişletilmiştir.
- [Natural Earth](https://www.naturalearthdata.com/): kıyı çizgileri, kamu malı
- [Moment Timezone](https://momentjs.com/timezone/) ve [IANA](https://www.iana.org/time-zones): saat dilimi kuralları
- [Inter](https://rsms.me/inter/): yazı tipi
- [Philosopher](https://github.com/alexeiva/philosopher): başlık yazı tipi
