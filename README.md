# Al Tutulma

Türk Bayrağı'ndaki **Ay-Yıldız** kompozisyonundan ve **Selçuklu / Cumhuriyet** güneş rozetinden ilham alan, sıfır bağımlılıklı, tam ekran 3B gündüz–gece geçişi deneyimi.

## Varyasyonlar

Her biri tamamen bağımsız, çerçevesiz ve tek parça çalışan üç ayrı gece atmosferi:

| Dosya | Gece Teması | Atmosfer & Palet |
| --- | --- | --- |
| [index.html](./index.html) | **Al Bayrak** | `#C80D1D → #3B0207` bayrak alı & kadife vinyet, sıcak kehribar/altın yıldızlar |
| [bordo.html](./bordo.html) | **Bordo** | `#7C0924 → #140107` derin yakut şarabı, gül-inci yıldızlar ve yakut yansımalı 3B hilal |
| [lacivert-siyah.html](./lacivert-siyah.html) | **Lacivert-Siyah** | `#0E2654 → #02050D` gece laciverti–uzay siyahı, kristal beyaz/buz mavisi yıldızlar ve ay ışığından güneş altınına ısınan sıvı ışık akışı |

## Tasarım ve Sahne Akışı

- **Tam Ekran Tek Parça Yüzey:** Üst metin, çerçeve veya buton kenarlığı bulunmaz; ortada yalnızca yüzeyin içine oyulmuş derin, yumuşak iç gölgeli (neumorphic) bir kapsül oluk yer alır.
- **Gündüz — Akkor Güneş Rozeti (Sağ):** Sıcak Mermer / Fildişi Beyazı (`#F5F0E8`) yüzey üzerinde oluktan ~%30 taşan, yumuşak fiziksel gölge düşüren 3B porselen/altın-beyaz küre ve 16 katmanlı geometrik ışık tacı.
- **Geçiş 1 — Gündüz → Gece (Kopuş, Akışkan Süzülme, 180° Dönüş ve Kenetlenme):**
  - *Kopuş (`0.0s – 0.35s`):* Küre dönerek sola ivmelenir; 16 geometrik ışık yaprağı merkezkaçla kopup arkalarında ince akkor kıvılcımlar bırakarak savrulur.
  - *Akışkan Süzülme ve 180° Dönüş (`0.09s – 0.90s`):* Güneş'in dış yarısı tek bütünleşik 3B gövde üzerinde dalgalı bir ışık sınırıyla akışkan biçimde süzülüp 66 çevre yıldızına ve 5 parlak ışık parçasına ayrılır; ortaya çıkan 3B porselen **Türk Hilali** alt yaydan **180°** (`-180° → -90° → 0°`) dönerek sol yuvaya tam 2893 sayılı Türk Bayrağı Kanunu açısıyla yerleşir.
  - *Yıldız'ın Kenetlenmesi (`0.70s – 1.18s`):* En parlak 5 ışık parçası Hilal'in açık ağzının önünde çarpışıp sol ucu doğrudan Hilal'in merkezine bakan **5 köşeli saf beyaz 3B Yıldız**'ı oluşturur.
- **Geçiş 2 — Gece → Gündüz (Girdap, 180° Dönüş, Sıvı Işık Dolumu ve Yeniden Doğuş):**
  - *Girdap ve 180° Dönüş (`0.0s – 0.68s`):* Yıldız 5 parlak ışık yayına ayrılıp yörüngeye girerken tüm çevre yıldızlar kıvrımlı izlerle dönen Hilal'in açık oyuğuna çekilir; Hilal bu sırada üst yaydan **180°** (`0° → +90° → +180°`) dönerek sağa ilerler.
  - *Sıvı Işık Dolumu ve Filizlenme (`0.28s – 1.18s`):* Oyuğa akan yıldız ışığı Ay'ın kendi porselen yüzeyine yumuşakça işleyerek gövdeyi tek parça 3B Güneş küresine tamamlar; 16 ışık tacı kademeli yaylanmayla yeniden açılır ve merkezden dışa büyüyen sıcak gün ışığı mermer beyazını geri getirir.

## Kullanım

1. [index.html](./index.html) (**Al Bayrak**), [bordo.html](./bordo.html) (**Bordo**) veya [lacivert-siyah.html](./lacivert-siyah.html) (**Lacivert-Siyah**) dosyasını doğrudan herhangi bir tarayıcıda açın.
2. Sahneye tıklayarak ya da `Space` / `Enter` tuşlarıyla gündüz ve gece modları arasında geçiş yapın.

## Teknik Özellikler

- Tek dosya, saf HTML5 / CSS3 / HiDPI 2B Canvas (sıfır harici kütüphane).
- 4 küçük offscreen tamponla bütünleşik dalgalı oyma/dolum maskesi (`destination-out` + `source-atop`) ve sabit stüdyo ışıklı gerçek zamanlı 3B gölgeleme.
- Monotonik `dt` zamanlayıcısı ve C¹ Hermite eğrileri sayesinde art arda hızlı tıklamalarda dahi kesintisiz, 60fps akıcılık.

## Lisans

MIT
