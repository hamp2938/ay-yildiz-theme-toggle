'use client';

import React, { useEffect, useRef } from 'react';
import type {
  AlTutulmaAmbient,
  AlTutulmaBuiltinTheme,
  AlTutulmaChangeDetail,
  AlTutulmaCustomTheme,
  AlTutulmaMode,
  AlTutulmaReducedMotion,
  AlTutulmaSize,
  AlTutulmaSpeed,
  AlTutulmaSpin,
  AlTutulmaTarget,
  AlTutulmaThemeKey,
  AlTutulmaToggleElement,
} from './al-tutulma-toggle';

export type {
  AlTutulmaAmbient,
  AlTutulmaBuiltinTheme,
  AlTutulmaChangeDetail,
  AlTutulmaCustomTheme,
  AlTutulmaMode,
  AlTutulmaReducedMotion,
  AlTutulmaSize,
  AlTutulmaSpeed,
  AlTutulmaSpin,
  AlTutulmaTarget,
  AlTutulmaThemeKey,
  AlTutulmaToggleElement,
};

export interface AlTutulmaToggleProps {
  /** Gece tema paleti: "al" | "bordo" | "lacivert" veya registerTheme() ile tanımlı özel anahtar */
  theme?: AlTutulmaThemeKey;
  /** İsteğe bağlı özel tema paleti — bileşen bağlandığında otomatik kaydedilir */
  customTheme?: AlTutulmaCustomTheme;
  /** Özel tema için taban palet (varsayılan: "lacivert") */
  customThemeBase?: AlTutulmaBuiltinTheme;
  /** Kontrollü veya başlangıç modu ("light" | "dark") */
  mode?: AlTutulmaMode;
  /** Boyut: "xs" | "sm" | "md" | "lg" veya 0.28..1.35 arası sayı */
  size?: AlTutulmaSize;
  /** Parçacık alanı: "fullscreen" | "contained" | "none" */
  ambient?: AlTutulmaAmbient;
  /** Animasyon hızı: "slow" | "normal" | "fast" veya 0.4..2.5 çarpanı */
  speed?: AlTutulmaSpeed;
  /** Gece ekranda süzülen ortam yıldızlarını aç/kapat */
  stars?: boolean;
  /** Ortam yıldız sayısı (12..120, varsayılan: 60) */
  starCount?: number;
  /** 16 güneş yaprağının merkezkaç kopuş animasyonunu aç/kapat */
  petals?: boolean;
  /** Ay-Güneş arası sıvı ışık dolumu / süzülmesini aç/kapat */
  fluid?: boolean;
  /** Hilal'in 180° yuvarlanma davranışı: "opposite" | "classic" | "none" */
  spin?: AlTutulmaSpin;
  /** Otomatik data-theme + .dark bağlanacak hedef ("document" | "none" | CSS seçici) */
  target?: AlTutulmaTarget;
  /** localStorage kaydı: false | true | özel anahtar adı */
  persist?: boolean | string;
  /** Hareket azaltma tercihi: "auto" | "always" | "never" */
  reducedMotion?: AlTutulmaReducedMotion;
  /** Tıklamayı devre dışı bırakır */
  disabled?: boolean;
  /** Özel erişilebilirlik etiketi (aria-label) */
  label?: string;
  /** Tam ekran overlay katmanı z-index değeri */
  overlayZIndex?: number;
  /** Kullanıcı tıkladığında veya mod değiştiğinde tetiklenir */
  onChange?: (detail: AlTutulmaChangeDetail) => void;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * SSR-safe React / Next.js wrapper for <al-tutulma-toggle>.
 * Web Component client tarafında dinamik import edilir, sunucu tarafında hata üretmez.
 */
export function AlTutulmaToggle({
  theme = 'al',
  customTheme,
  customThemeBase = 'lacivert',
  mode,
  size = 'sm',
  ambient = 'fullscreen',
  speed = 'normal',
  stars = true,
  starCount = 60,
  petals = true,
  fluid = true,
  spin = 'opposite',
  target = 'none',
  persist = false,
  reducedMotion = 'auto',
  disabled = false,
  label,
  overlayZIndex = 9998,
  onChange,
  className,
  style,
}: AlTutulmaToggleProps) {
  const ref = useRef<AlTutulmaToggleElement | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    let active = true;
    import('./al-tutulma-toggle.js').then((mod) => {
      if (!active) return;
      if (customTheme && typeof mod.registerTheme === 'function') {
        mod.registerTheme(theme, customTheme, customThemeBase);
      }
      if (ref.current && typeof ref.current.setTheme === 'function') {
        ref.current.setTheme(theme);
      }
    });
    return () => {
      active = false;
    };
  }, [theme, customTheme, customThemeBase]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handler = (ev: Event) => {
      const ce = ev as CustomEvent<AlTutulmaChangeDetail>;
      onChangeRef.current?.(ce.detail);
    };
    el.addEventListener('theme-change', handler);
    return () => el.removeEventListener('theme-change', handler);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !mode || typeof el.setMode !== 'function') return;
    if (el.mode !== mode) {
      el.setMode(mode, { animate: true, silent: true });
    }
  }, [mode]);

  const persistAttr =
    persist === false ? undefined : persist === true ? 'true' : persist;

  return React.createElement('al-tutulma-toggle', {
    ref,
    theme,
    mode,
    size: String(size),
    ambient,
    speed: String(speed),
    stars: stars ? 'true' : 'false',
    'star-count': String(starCount),
    petals: petals ? 'true' : 'false',
    fluid: fluid ? 'true' : 'false',
    spin,
    target,
    persist: persistAttr,
    'reduced-motion': reducedMotion,
    disabled: disabled ? '' : undefined,
    label,
    'overlay-z': String(overlayZIndex),
    className,
    style,
  });
}

export default AlTutulmaToggle;
