# Yıldız Haritası

[Uygulamayı aç](https://ryleak.github.io/yildiz-haritasi-app/)

Türkçe ve İngilizce, tarayıcıda çalışan kişisel doğum haritası. Ad isteğe bağlıdır. Yerel saat, tarih ve doğum yeriyle bir doğum çemberi, kişisel yorumlar, on iki ev, açılar, şehir hatları, yer değişimi, 31 dönem için Güneş dönüşleri ve yaş dönemlerini üretir. Rapor düz dille yazılmış yorumlarla açılır. Dereceler ve sapmalar “Hesap ayrıntısı” bölümlerinde ve “Yalnızca hesaplar” görünümünde yer alır. Astrolojik yorumlar eğlence amaçlıdır. Olay veya kişilik tahmini olarak kullanılamaz.

## Çalıştırma

Node.js 24+ ile proje klasöründe aşağıdaki komutları çalıştırın.

```sh
npm ci --ignore-scripts
npm test
npm run build
python -m http.server 4217 --bind 127.0.0.1 --directory dist
```

[Yerel uygulama](http://127.0.0.1:4217/). Web Worker ve WebAssembly için tarayıcıda HTTP veya HTTPS kullanın. GitHub Actions ana dala gönderilen değişiklikleri test eder ve yalnızca dist klasörünü Pages'e yükler.

## Veriler ve hesap

Uygulama kişisel bilgileri veritabanına, URL'ye veya tarayıcı deposuna yazmaz. İndirilen uygulama dosyaları herkeste aynıdır. Paylaşılabilen özet ad, yer ve doğum tarihi içermez. Yazdırılan sonuç bunları içerebilir. GitHub Pages barındırma sırasında standart HTTP isteklerini işler.

- Astronomik hesap için [Swiss Ephemeris](https://www.astro.com/swisseph/swephprg.htm) ve [swisseph-wasm](https://github.com/prolaxu/swisseph-wasm) kullanılır. Tropikal, jeosantrik boylamlar, Placidus ve tam burç evleri. Placidus tanımsızsa Porphyry kullanılır. Doğum saati belirsizliğini görmek için on dakika önce ve sonrası ayrıca hesaplanır.
- [GeoNames](https://www.geonames.org/) cities15000 ve TR verisinden seçilen yerler ve saat dilimleri [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) ile kullanılır. Sadeleştirilmiş kayıtlar, yaklaşık merkezler ve Türkçe karşılıklar içerir. data.py dizini günceller. Dünya kıyıları [Natural Earth](https://www.naturalearthdata.com/) kamu malı verisidir.
- [Moment Timezone](https://momentjs.com/timezone/) ve [IANA](https://www.iana.org/time-zones) kuralları, Inter yazı tipi ve hesap dosyaları yerel sunulur. Eski dönemlerde yerel saat kayıtları belirsiz olabilir.
- Doğum tarihleri 1900'den itibaren, enlem aralığı 69° güney ile 79° kuzey. Hatlar şehir enleminde boylam farkına göre sıralanır. Geçişler seçili hedefler için günlük arama ile hesaplanır. Bir günden kısa geri dönüşler kaçabilir. Yıllık dönüşlerin konumu isteğe göre seçilebilir.

## Lisans

Uygulama kodu GNU AGPL sürüm 3 veya üstü. [Lisans metni](LICENSE). Üçüncü taraf veri ve bileşenler kendi lisanslarına tabidir.
