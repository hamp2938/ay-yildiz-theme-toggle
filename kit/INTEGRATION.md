# Al Tutulma — Seçim Özgü Entegrasyon Rehberi

`<al-tutulma-toggle>` sıfır bağımlılıklı, **Shadow DOM** ile yalıtılmış, SSR güvenli ve her detayı isteğe göre yapılandırılabilen bir **Web Component**'tir. HTML, React, Next.js, Vue, Svelte, Astro, Tailwind CSS veya Electron uygulamalarına tek etiketle eklenir.

> Canlı denemek ve seçtiğiniz ayarların HTML / React / Vue kodunu anında üretmek için [`configurator.html`](./configurator.html) dosyasını tarayıcıda açabilirsiniz.

---

## Kurulum

### 1) Doğrudan GitHub'dan `npm` / `pnpm` / `yarn` ile
```bash
npm install github:hamp2938/ay-yildiz-theme-toggle
```

### 2) Dosya Kopyalayarak (Bundler'sız)
- **ES Module (Vite / Webpack / modern sunucu):** [`al-tutulma-toggle.js`](./al-tutulma-toggle.js)
- **Klasik `<script>` (`file://` veya düz HTML):** [`al-tutulma-toggle.global.js`](./al-tutulma-toggle.global.js)
- **React / Next.js:** [`AlTutulmaToggle.tsx`](./AlTutulmaToggle.tsx) + [`al-tutulma-toggle.js`](./al-tutulma-toggle.js) + [`al-tutulma-toggle.d.ts`](./al-tutulma-toggle.d.ts)

---

## Hızlı Başlangıç

### Saf HTML (Bundler Gerekmez)
```html
<script src="./kit/al-tutulma-toggle.global.js"></script>

<al-tutulma-toggle
  theme="bordo"
  size="sm"
  ambient="fullscreen"
  speed="normal"
  target="document"
  persist="true"
></al-tutulma-toggle>
```

### React / Next.js
```tsx
import { AlTutulmaToggle } from 'al-tutulma-toggle/react';

export function Header() {
  return (
    <AlTutulmaToggle
      theme="bordo"
      size="sm"
      speed="normal"
      ambient="fullscreen"
      spin="opposite"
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

### Vue 3
```vue
<script setup>
import 'al-tutulma-toggle';
const onThemeChange = (e) => console.log(e.detail);
</script>

<template>
  <al-tutulma-toggle
    theme="lacivert"
    size="sm"
    target="document"
    persist="true"
    @theme-change="onThemeChange"
  />
</template>
```

---

## Tüm Özelleştirme Seçenekleri (Attributes / Props)

| HTML Attribute | React Prop | Değerler | Varsayılan | Açıklama |
| --- | --- | --- | --- | --- |
| `theme` | `theme` | `"al"` \| `"bordo"` \| `"lacivert"` \| özel anahtar | `"al"` | Gece tema paleti (`registerTheme` ile sınırsız özel tema eklenebilir) |
| `mode` | `mode` | `"light"` \| `"dark"` | `"light"` | Başlangıç veya kontrollü tema modu |
| `size` | `size` | `"xs"` \| `"sm"` \| `"md"` \| `"lg"` \| `0.28..1.35` | `"sm"` | Kapsül boyutu (`xs` ~35px, `sm` ~46px, `md` ~64px, `lg` ~96px) |
| `ambient` | `ambient` | `"fullscreen"` \| `"contained"` \| `"none"` | `"fullscreen"` | Parçacık alanı: tüm ekran, sadece buton çevresi, veya tamamen kapalı |
| `speed` | `speed` | `"slow"` \| `"normal"` \| `"fast"` \| `0.4..2.5` | `"normal"` | Geçiş animasyonu hızı (`slow` sinematik, `fast` seri) |
| `stars` | `stars` | `"true"` \| `"false"` | `"true"` | Gece modunda ekranda süzülen ortam yıldızlarını aç/kapat |
| `star-count` | `starCount` | `12..120` | `60` | Gece ekranındaki ortam yıldızlarının sayısı |
| `petals` | `petals` | `"true"` \| `"false"` | `"true"` | 16 güneş yaprağının merkezkaç kopuş ve kıvılcım animasyonu |
| `fluid` | `fluid` | `"true"` \| `"false"` | `"true"` | Ay–Güneş arasındaki dalgalı sıvı ışık dolumu/süzülmesi |
| `spin` | `spin` | `"opposite"` \| `"classic"` \| `"none"` | `"opposite"` | Hilal dönüşü: ters yarıçember 180°, tek yön 180° veya sabit |
| `target` | `target` | `"none"` \| `"document"` \| CSS seçici (`"#kart"`) | `"none"` | `data-theme`, `data-al-tutulma` ve `.dark` sınıfının otomatik yazılacağı öğe |
| `persist` | `persist` | `"false"` \| `"true"` \| özel anahtar | kapalı | Seçilen modu `localStorage` içinde saklar |
| `reduced-motion` | `reducedMotion` | `"auto"` \| `"always"` \| `"never"` | `"auto"` | `prefers-reduced-motion` erişilebilirlik davranışı |
| `disabled` | `disabled` | boolean | `false` | Etkileşimi devre dışı bırakır |
| `label` | `label` | `string` | otomatik | Özel ekran okuyucu (`aria-label`) metni |
| `overlay-z` | `overlayZIndex` | `number` | `9998` | `ambient="fullscreen"` overlay katmanının `z-index` değeri |

---

## Özel Marka Rengi Tanımlama (`registerTheme`)

Yalnızca iki renk vererek (`nightCenter` ve `accentHex`) oyuk gölgesi, hilal yüzey yansıması, yıldız parıltısı ve vinyet otomatik uyumlu olarak türetilir:

```js
import { registerTheme } from 'al-tutulma-toggle';

registerTheme('zumrut', {
  label: 'Zümrüt Gece',
  nightCenter: '#0D5E46',
  accentHex: '#7BF2C8',
});
```

Klasik `<script src="./kit/al-tutulma-toggle.global.js">` kullanımında aynı fonksiyon `window.AlTutulma.registerTheme(...)` olarak erişilebilir.

---

## Sayfa / Bileşen Kapsamlı Hedefleme (`target`)

- **Tüm sayfa (Tailwind CSS `darkMode: 'class'` uyumlu):** `target="document"` ayarlandığında `<html>` üzerinde `data-theme="dark"`, `data-al-tutulma="bordo"` ve `.dark` sınıfı otomatik yönetilir.
- **Sadece tek bir kart veya bölüm:** `target="#onizleme-karti"` şeklinde herhangi bir CSS seçici vererek sayfanın tamamını değil yalnızca o kapsayıcıyı gece/gündüz yapabilirsiniz.

---

## Olaylar ve JS API

```js
const toggle = document.querySelector('al-tutulma-toggle');

toggle.addEventListener('theme-change', (e) => {
  const { mode, isDark, theme } = e.detail;
  console.log({ mode, isDark, theme });
});

toggle.setMode('dark', { animate: true });
toggle.setTheme('lacivert');
toggle.toggle();
```
