export type AlTutulmaBuiltinTheme = 'al' | 'bordo' | 'lacivert';
export type AlTutulmaThemeKey = AlTutulmaBuiltinTheme | (string & {});
export type AlTutulmaMode = 'light' | 'dark';
export type AlTutulmaSize = 'xs' | 'sm' | 'md' | 'lg' | number;
export type AlTutulmaAmbient = 'fullscreen' | 'contained' | 'none';
export type AlTutulmaSpeed = 'slow' | 'normal' | 'fast' | number;
export type AlTutulmaSpin = 'opposite' | 'classic' | 'none';
export type AlTutulmaReducedMotion = 'auto' | 'always' | 'never';
export type AlTutulmaTarget = 'document' | 'none' | (string & {});

export interface AlTutulmaThemePalette {
  key: string;
  label: string;
  grooveDayTop: string;
  grooveDayBot: string;
  nightCenter: string;
  nightMid: string;
  nightEdge: string;
  grooveNightTop: string;
  grooveNightBot: string;
  grooveNightLipRgb: [number, number, number];
  grooveNightInnerGlowRgb: [number, number, number];
  domeNightMidRgb: [number, number, number];
  crescentBounceRgb: [number, number, number];
  crescentWallTopRgb: [number, number, number];
  crescentWallMidRgb: [number, number, number];
  crescentWallBotRgb: [number, number, number];
  castNightRgb: [number, number, number];
  cavityShadowRgb: [number, number, number];
  starWallColor: string;
  starFacetBaseRgb: [number, number, number];
  streakOuterRgb: [number, number, number];
  streakCoreRgb: [number, number, number];
  starTintA: string;
  starTintB: string;
  starTintC: string;
}

export interface AlTutulmaCustomTheme extends Partial<Omit<AlTutulmaThemePalette, 'key'>> {
  /** Shorthand hex color automatically applied to groove lip, star glow, and vortex streaks. */
  accentHex?: string;
}

export interface AlTutulmaChangeDetail {
  mode: AlTutulmaMode;
  isDark: boolean;
  theme: AlTutulmaThemeKey;
}

export declare const AL_TUTULMA_THEMES: Record<string, AlTutulmaThemePalette>;

export declare function registerTheme(
  key: string,
  partial?: AlTutulmaCustomTheme,
  baseKey?: AlTutulmaBuiltinTheme
): AlTutulmaThemePalette | null;

export declare function registerAlTutulmaToggle(tagName?: string): void;

export declare class AlTutulmaToggleElement extends HTMLElement {
  static readonly observedAttributes: string[];
  theme: AlTutulmaThemeKey;
  mode: AlTutulmaMode;
  checked: boolean;
  disabled: boolean;

  setTheme(key: AlTutulmaThemeKey): void;
  setMode(
    nextMode: AlTutulmaMode | boolean,
    options?: { animate?: boolean; silent?: boolean }
  ): void;
  toggle(): void;
  destroy(): void;

  addEventListener(
    type: 'theme-change',
    listener: (ev: CustomEvent<AlTutulmaChangeDetail>) => void,
    options?: boolean | AddEventListenerOptions
  ): void;
  addEventListener(
    type: string,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | AddEventListenerOptions
  ): void;
}

declare global {
  interface HTMLElementTagNameMap {
    'al-tutulma-toggle': AlTutulmaToggleElement;
  }

  interface Window {
    AlTutulma?: {
      AL_TUTULMA_THEMES: Record<string, AlTutulmaThemePalette>;
      AlTutulmaToggleElement: typeof AlTutulmaToggleElement;
      registerAlTutulmaToggle: typeof registerAlTutulmaToggle;
      registerTheme: typeof registerTheme;
    };
  }

  namespace JSX {
    interface IntrinsicElements {
      'al-tutulma-toggle': Record<string, unknown> & {
        theme?: AlTutulmaThemeKey;
        mode?: AlTutulmaMode;
        size?: AlTutulmaSize | string;
        ambient?: AlTutulmaAmbient;
        speed?: AlTutulmaSpeed | string;
        stars?: 'true' | 'false' | boolean;
        'star-count'?: number | string;
        petals?: 'true' | 'false' | boolean;
        fluid?: 'true' | 'false' | boolean;
        spin?: AlTutulmaSpin;
        target?: AlTutulmaTarget;
        persist?: 'true' | 'false' | string;
        'reduced-motion'?: AlTutulmaReducedMotion;
        disabled?: boolean | '';
        label?: string;
        'overlay-z'?: number | string;
      };
    }
  }
}
