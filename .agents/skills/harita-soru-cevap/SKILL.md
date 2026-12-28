---
name: harita-soru-cevap
description: Yıldız Haritası projesinin Türkçe eğitim notları ve hesaplanan haritalarla kişisel soruları yorumlar. Doğum haritası, iki kişi arasındaki uyum, mevcut cevabın denetimi ve siteye yeni soru ekleme işlerinde kullanılır.
---

# Harita soru cevap

## Sorunun anlamını seç

Önce kullanıcının kararını veya yaşadığı somut ikilemi bir cümleyle tanımla. Bağlamı yalnızca kişi verdiyse kullan. Evlilik, birlikte yaşama, aile geçmişi veya çocuk isteği çıkarma. “İlişkim yok” yanıtından birini aradığı sonucuna varma. Kimin haritasına bakıldığını karıştırma. Yalnızca gerekli doğum verileri eksikse önce mevcut hesap veya raporu ara, sonra eksik bilgiyi sor.

## Yerel bilgiyi doğrula

Bu klasörden üç üst dizin proje köküdür. Önce [sentez notlarının](../../../egitim-notlari/05-Kitaplardan-yorumlama.md) girişini ve ilgili konuyu oku. [Konu dizininden](../../../egitim-notlari/03-Konu-rehberi.md) ve [ev ve gezegen dizininden](../../../egitim-notlari/10-Ev-gezegen-dizini.md) yalnız soruyla ilgili satırları bul. [Kalite notlarındaki](../../../egitim-notlari/13-Yorum-kalitesi.md) kaynak ve kişisel bilgi sınırlarını koru. Bir ders örneğini okuyanın biyografisi sayma. Bir dosya dizinini incelemek, kitabın kendisini okumak anlamına gelmez. Metni kendi sözlerinle yaz. Kaynakları ve sayfa numaralarını iç kontrolde tut.

## Göstergeleri karşılaştır

- [Hesap motorunda](../../../src/engine.js) gezegenler sıfırdan, ev numaraları birden başlar. [structure](../../../src/evidence.js) içindeki paths ve groups ise sıfırdan başlar. Saat bilinmiyorsa o kişinin evlerini, yükselenini ve bunlara dayalı sonuçları kullanma. Öğle saatine göre hesaplanan Ay o gün burç değiştiriyorsa tek seçeneği kesinleştirme.
- İş teklifinde 10. ev ve yöneticisini, gelir için 2. evi, sürdürülebilir düzen için 6. evi karşılaştır. İddialı bir hedefle günlük iş yükü farklı yönlere çekiyorsa ikisini bağlayan durumu anlat.
- Yakınlıkta 5. ev ve Venüs ile ilgiyi, Ay ile duygusal ihtiyacı, 7. evle ortak kararı, 8. evle ortak kaynaklar veya mahremiyeti ayırt et. Soruyu değiştirmeden ilgili olanı derinleştir.
- İki haritada önce ayrı ihtiyaçları bul. Sonra [crossAspects](../../../src/synastry.js) üzerinden yönü koruyarak ilgili teması incele. Birinin Merkür’ü diğerinin Ay’ına açı yapıyorsa sözün nasıl karşılandığını düşün. Ters yönü ayrıca kontrol et. Gezegenin kendi evini diğer kişinin evindeki konumuyla karıştırma.
- Aynı işareti iki kez sayma. En yakın açı tek başına hüküm değildir. İlgili iki bulgu ve varsa bunları sınırlayan karşı bulguyu belirle. Çelişkiyi iki ayrı sıfat yerine hangi koşulda neyin değiştiğiyle açıkla.

## Cevabı yaz ve sınamadan bırakma

İlk cümle doğrudan soruyu yanıtlasın. Tek bir günlük durumda nedenini, işe yarayan tarafı ve bedelini anlat. Bir karar ölçütü, denenebilir küçük adım ya da kullanılabilir tek bir konuşma cümlesiyle bitir. Başlıkları değiştirerek aynı sonucu tekrarlama. İstenirse göstergeleri ayrı ve kısa açıkla. Astrolojik okumayı sembolik yorum olarak sun. Olay tarihi, sağlık, ölüm, hamilelik veya kazanç garantisi verme.

Cevabı raporun geri kalanıyla birlikte oku. Kişilerin adlarını değiştirince çıkarım sabit kalmalı. İlgili açı veya bağlam değiştiğinde hangi cümlenin neden değiştiğini açıklayabilmelisin. Herkese uyacak bir öğüdü çıkar veya somutlaştır.

## Site için yeni soru

[Uygulama kurallarını](../../../src/chart-questions.js) incele. Sahip olduğun verilerle ayırt edilebilen bir soru seç. Yeni bir soruyu var olan cevaba giden ikinci bir etiket yapma. Bir cevapta bağımsız paragrafları yapıştırma. Karşıt durumları ayrı ayrı yaz ve iki dilde aynı hesap sonucuyla seç. Ham kaynakları, gerçek kişilerin doğum verilerini ve beceri dosyalarını tarayıcı paketine koyma. [Soru testlerini](../../../tests/chart-questions.test.js) genişlet, node --test tests/*.test.js ve node build.js komutlarıyla doğrula.
