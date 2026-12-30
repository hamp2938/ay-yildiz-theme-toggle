# Al Tutulma

Türk Bayrağı'ndaki **Ay-Yıldız** kompozisyonundan ve **Selçuklu / Cumhuriyet** güneş rozetinden ilham alan, sıfır bağımlılıklı, tam ekran 3B gündüz–gece geçişi deneyimi.

## Varyasyonlar

Her biri tamamen bağımsız, çerçevesiz ve tek parça çalışan üç ayrı gece atmosferi:

| Dosya | Gece Teması | Atmosfer & Palet |
| --- | --- | --- |
| [index.html](./index.html) | **Al Bayrak** | `#C80D1D → #3B0207` bayrak alı & kadife vinyet, sıcak kehribar/altın yıldızlar |
| [bordo.html](./bordo.html) | **Bordo** | `#7C0924 → #140107` derin yakut şarabı, gül-inci yıldızlar ve yakut yansımalı 3B hilal |
| [lacivert-siyah.html](./lacivert-siyah.html) | **Lacivert-Siyah** | `#0E2654 → #02050D` gece laciverti–uzay siyahı, kristal beyaz/buz mavisi yıldızlar ve soğuk ay ışığından güneş altınına dönen girdap |

## Tasarım ve Sahne Akışı

- **Tam Ekran Tek Parça Yüzey:** Üst metin, çerçeve veya buton kenarlığı bulunmaz; ortada yalnızca yüzeyin içine oyulmuş derin, yumuşak iç gölgeli (neumorphic) bir kapsül oluk yer alır.
- **Gündüz — Akkor Güneş Rozeti (Sağ):** Sıcak Mermer / Fildişi Beyazı (`#F5F0E8`) yüzey üzerinde oluktan ~%30 taşan, yumuşak fiziksel gölge düşüren 3B porselen/altın-beyaz küre ve 16 katmanlı geometrik ışık tacı.
- **Geçiş 1 — Gündüz → Gece (Kopuş, Tutulma ve Kenetlenme):**
  - *Kopuş (`0.0s – 0.35s`):* Küre dönerek sola ivmelenir; 16 geometrik ışık yaprağı merkezkaçla kopup arkalarında ince akkor kıvılcımlar bırakarak savrulur.
  - *Tutulma (`0.25s – 0.85s`):* Dairesel bir gölge küreyi gerçek zamanlı oyarak 2893 sayılı Türk Bayrağı Kanunu oranlarına sadık 3B porselen beyazı **Türk Hilali**'ne dönüştürür; aynı anda dış köşelerden merkeze doğru seçilen temanın kadife gece yüzeyi çöker.
  - *Yıldız'ın Kenetlenmesi (`0.70s – 1.15s`):* Savrulan ışık parçaları ateşböceği yıldızları olarak serbestçe süzülürken, en parlak 5 parça Hilal'in açık ağzının önünde çarpışıp sol ucu doğrudan Hilal'in merkezine bakan **5 köşeli saf beyaz 3B Yıldız**'ı oluşturur.
- **Geçiş 2 — Gece → Gündüz (Girdap ve Yeniden Doğuş):**
  - *Girdap / Vakum (`0.0s – 0.60s`):* Yıldız 5 parlak ışık yayına ayrılıp yörüngeye girer; ekrandaki tüm yıldızlar uzun kıvrımlı hareket bulanıklığı izleriyle sağa kayan merkeze doğru spiral çekilir.
  - *Filizlenme ve Aydınlanma (`0.50s – 1.10s`):* Çarpan ışık çizgileri Hilal'in oyuğunu doldurup küreye tamamlarken 16 ışık tacını kademeli yaylanmayla yeniden açar; merkezden dışa büyüyen sıcak gün ışığı mermer beyazını geri getirir.

## Kullanım

1. [index.html](./index.html) (**Al Bayrak**), [bordo.html](./bordo.html) (**Bordo**) veya [lacivert-siyah.html](./lacivert-siyah.html) (**Lacivert-Siyah**) dosyasını doğrudan herhangi bir tarayıcıda açın.
2. Sahneye tıklayarak ya da `Space` / `Enter` tuşlarıyla gündüz ve gece modları arasında geçiş yapın.

## Teknik Özellikler

- Tek dosya, saf HTML5 / CSS3 / HiDPI 2B Canvas (sıfır harici kütüphane).
- 3 adet küçük offscreen tamponla artefaktsız gerçek zamanlı 3B tutulma morfingi.
- Monotonik `dt` zamanlayıcısı ve C¹ Hermite eğrileri sayesinde art arda hızlı tıklamalarda dahi kesintisiz, 60fps akıcılık.

## Lisans

MIT
