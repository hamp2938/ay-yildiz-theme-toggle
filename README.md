# Al Tutulma

Türk Bayrağı'ndaki **Ay-Yıldız** kompozisyonundan ve **Selçuklu / Cumhuriyet** güneş rozetinden ilham alan, sıfır bağımlılıklı 3B gündüz–gece geçişi — hem **tam ekran vitrin** hem de **seçim özgü, her siteye entegre edilebilir Web Component / React kiti** olarak.

---

## 1. Site & Uygulama Entegrasyon Kiti (`kit/`)

Herhangi bir web sitesine (saf HTML, React, Next.js, Vue, Svelte, Tailwind CSS veya Electron) tek etiketle gömülebilen, **Shadow DOM** ile yalıtılmış ve her detayı özelleştirilebilen `<al-tutulma-toggle>` bileşeni:

| Dosya | Açıklama |
| --- | --- |
| [kit/configurator.html](./kit/configurator.html) | **Seçim Özgü Entegrasyon Stüdyosu** — tema, özel renk, boyut, hız, parçacık ve hedef alanı canlı seçip hazır **HTML / React / Vue** kodunu tek tıkla kopyalayın |
| [kit/al-tutulma-toggle.js](./kit/al-tutulma-toggle.js) | ES Module Web Component + `registerTheme()` özel palet API'si |
| [kit/al-tutulma-toggle.global.js](./kit/al-tutulma-toggle.global.js) | Bundler'sız ve `file://` uyumlu klasik `<script>` sürümü (`window.AlTutulma`) |
| [kit/AlTutulmaToggle.tsx](./kit/AlTutulmaToggle.tsx) | SSR güvenli React / Next.js (`"use client"`) sarmalayıcı |
| [kit/al-tutulma-toggle.d.ts](./kit/al-tutulma-toggle.d.ts) | Tam TypeScript & JSX tip tanımları |
| [kit/INTEGRATION.md](./kit/INTEGRATION.md) | Tüm seçenekler, Tailwind/scoped `target` ve özel marka rengi rehberi |

### Hızlı Kurulum

```bash
npm install github:hamp2938/ay-yildiz-theme-toggle
```

### Saf HTML (Bundler Gerekmez)

```html
<script src="./kit/al-tutulma-toggle.global.js"></script>

<al-tutulma-toggle
  theme="bordo"
  size="sm"
  speed="normal"
  ambient="fullscreen"
  spin="opposite"
  target="document"
  persist="true"
></al-tutulma-toggle>
```

### React / Next.js

```tsx
import { AlTutulmaToggle } from 'al-tutulma-toggle/react';

export function Navbar() {
  return (
    <AlTutulmaToggle
      theme="bordo"
      size="sm"
      speed="normal"
      ambient="fullscreen"
      fluid
      stars
      starCount={60}
      petals
      target="document"
      persist="site-tema"
      onChange={({ mode, theme }) => console.log(mode, theme)}
    />
  );
}
```

### Özel Marka Rengi (`registerTheme`)

Yalnızca iki renk vererek (`nightCenter` ve `accentHex`) oyuk gölgesi, hilal yansıması ve yıldız parıltıları otomatik türetilir:

```js
import { registerTheme } from 'al-tutulma-toggle';

registerTheme('zumrut', {
  label: 'Zümrüt Gece',
  nightCenter: '#0D5E46',
  accentHex: '#7BF2C8',
});
```

### Öne Çıkan Seçenekler

- **`theme`**: `"al"` | `"bordo"` | `"lacivert"` veya `registerTheme()` ile sınırsız özel tema
- **`size`**: `"xs"` | `"sm"` | `"md"` | `"lg"` | sayısal ölçek (`0.28..1.35`)
- **`speed`**: `"slow"` | `"normal"` | `"fast"` | sayısal çarpan (`0.4..2.5`)
- **`ambient`**: `"fullscreen"` (tüm ekran yıldız/kıvılcım) | `"contained"` (sadece buton çevresi) | `"none"`
- **`spin`**: `"opposite"` (ters yarıçember 180°) | `"classic"` | `"none"`
- **`fluid` / `stars` / `star-count` / `petals`**: Sıvı ışık dolumu, gece yıldız yoğunluğu (`12..120`) ve yaprak kopuşunu tek tek açıp kapatma
- **`target`**: `"document"` (tüm sayfa + `.dark`) | herhangi bir CSS seçici (`"#kart"`) | `"none"`
- **`persist` & `reduced-motion` & `disabled`**: `localStorage` kalıcılığı ve erişilebilirlik desteği

---

## 2. Tam Ekran Vitrin Varyasyonları

Her biri tamamen bağımsız, çerçevesiz ve tek parça çalışan üç ayrı tam ekran gece atmosferi:

| Dosya | Gece Teması | Atmosfer & Palet |
| --- | --- | --- |
| [index.html](./index.html) | **Al Bayrak** | `#C80D1D → #3B0207` bayrak alı & kadife vinyet, sıcak kehribar/altın yıldızlar |
| [bordo.html](./bordo.html) | **Bordo** | `#7C0924 → #140107` derin yakut şarabı, gül-inci yıldızlar ve yakut yansımalı 3B hilal |
| [lacivert-siyah.html](./lacivert-siyah.html) | **Lacivert-Siyah** | `#0E2654 → #02050D` gece laciverti–uzay siyahı, kristal beyaz/buz mavisi yıldızlar ve ay ışığından güneş altınına ısınan sıvı ışık akışı |

### Tasarım ve Sahne Akışı

- **Tam Ekran Tek Parça Yüzey:** Üst metin, çerçeve veya buton kenarlığı bulunmaz; ortada yalnızca yüzeyin içine oyulmuş derin, yumuşak iç gölgeli (neumorphic) bir kapsül oluk yer alır.
- **Gündüz — Akkor Güneş Rozeti (Sağ):** Sıcak Mermer / Fildişi Beyazı (`#F5F0E8`) yüzey üzerinde oluktan ~%30 taşan, yumuşak fiziksel gölge düşüren 3B porselen/altın-beyaz küre ve 16 katmanlı geometrik ışık tacı.
- **Geçiş 1 — Gündüz → Gece (Kopuş, Akışkan Süzülme, 180° Dönüş ve Kenetlenme):**
  - *Kopuş (`0.0s – 0.35s`):* Küre dönerek sola ivmelenir; 16 geometrik ışık yaprağı merkezkaçla kopup arkalarında ince akkor kıvılcımlar bırakarak savrulur.
  - *Akışkan Süzülme ve 180° Dönüş (`0.09s – 0.90s`):* Güneş'in dış yarısı tek bütünleşik 3B gövde üzerinde dalgalı bir ışık sınırıyla akışkan biçimde süzülüp çevre yıldızlarına ve 5 parlak ışık parçasına ayrılır; ortaya çıkan 3B porselen **Türk Hilali** alt yaydan **180°** (`-180° → -90° → 0°`) dönerek sol yuvaya tam 2893 sayılı Türk Bayrağı Kanunu açısıyla yerleşir.
  - *Yıldız'ın Kenetlenmesi (`0.70s – 1.18s`):* En parlak 5 ışık parçası Hilal'in açık ağzının önünde çarpışıp sol ucu doğrudan Hilal'in merkezine bakan **5 köşeli saf beyaz 3B Yıldız**'ı oluşturur.
- **Geçiş 2 — Gece → Gündüz (Girdap, 180° Dönüş, Sıvı Işık Dolumu ve Yeniden Doğuş):**
  - *Girdap ve 180° Dönüş (`0.0s – 0.68s`):* Yıldız 5 parlak ışık yayına ayrılıp yörüngeye girerken tüm çevre yıldızlar kıvrımlı izlerle dönen Hilal'in açık oyuğuna çekilir; Hilal bu sırada üst yaydan **180°** (`0° → +90° → +180°`) dönerek sağa ilerler.
  - *Sıvı Işık Dolumu ve Filizlenme (`0.28s – 1.18s`):* Oyuğa akan yıldız ışığı Ay'ın kendi porselen yüzeyine yumuşakça işleyerek gövdeyi tek parça 3B Güneş küresine tamamlar; 16 ışık tacı kademeli yaylanmayla yeniden açılır ve merkezden dışa büyüyen sıcak gün ışığı mermer beyazını geri getirir.

---

## Teknik Özellikler

- Sıfır harici bağımlılık — saf HTML5 / CSS3 / HiDPI 2B Canvas / Shadow DOM Web Component.
- 4 küçük offscreen tamponla bütünleşik dalgalı oyma/dolum maskesi (`destination-out` + `source-atop`) ve sabit stüdyo ışıklı gerçek zamanlı 3B gölgeleme.
- Monotonik `dt` zamanlayıcısı ve C¹ Hermite eğrileri sayesinde art arda hızlı tıklamalarda dahi kesintisiz, 60fps akıcılık.

## Lisans

MIT
