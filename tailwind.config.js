/**
 * Design tokens — restyled to clay.global's design language (REA analysis):
 * neutral gray scale (#f3f4f6 → #171921), near-black ink, Clay red #cf3723
 * accents, hero band #efedf0, hairline #e6e8eb, radii 0–10px + pill CTAs,
 * headline tracking down to -0.04em. UniversalSans is proprietary — Archivo
 * (grotesque, tall x-height) stands in for it, Inter kept for body.
 */
module.exports = {
  content: [
    "./index.html",
    "./services.html",
    "./work.html",
    "./pricing.html",
    "./faq.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: "class",
  theme: {
  "extend": {
    "colors": {
      "hero": "#efedf0",
      "on-surface-variant": "#4e5361",
      "on-error-container": "#ffffff",
      "secondary": "#666c7a",
      "on-secondary-fixed-variant": "#4e5361",
      "primary-container": "#171921",
      "background": "#ffffff",
      "primary-fixed-dim": "#b2b8c2",
      "secondary-fixed": "#e6e8eb",
      "tertiary-container": "#353945",
      "accent-hover": "#cf3723",
      "accent-red": "#cf3723",
      "on-primary-fixed-variant": "#ffffff",
      "surface-container-highest": "#e6e8eb",
      "badge-amber-text": "#ffffff",
      "surface-container-high": "#e6e8eb",
      "inverse-on-surface": "#171921",
      "surface-variant": "#f3f4f6",
      "primary-fixed": "#cbd0d6",
      "cta-whatsapp-hover": "#166534",
      "hairline": "#e6e8eb",
      "surface-dim": "#e6e8eb",
      "surface-tint": "#171921",
      "surface-container": "#f3f4f6",
      "on-secondary-container": "#4e5361",
      "secondary-fixed-dim": "#b2b8c2",
      "on-surface": "#171921",
      "surface-container-lowest": "#ffffff",
      "on-tertiary": "#ffffff",
      "on-secondary-fixed": "#171921",
      "on-tertiary-fixed": "#ffffff",
      "ink-primary": "#171921",
      "badge-amber-bg": "#cf3723",
      "outline": "#7f8694",
      "cta-whatsapp": "#15803D",
      "bg-main": "#FFFFFF",
      "accent-primary": "#171921",
      "outline-variant": "#cbd0d6",
      "accent-soft-bg": "#efedf0",
      "error": "#cf3723",
      "surface-bright": "#ffffff",
      "on-tertiary-container": "#171921",
      "on-secondary": "#ffffff",
      "secondary-container": "#e6e8eb",
      "inverse-surface": "#353945",
      "on-tertiary-fixed-variant": "#ffffff",
      "tertiary": "#171921",
      "tertiary-fixed": "#e6e8eb",
      "on-background": "#171921",
      "ink-secondary": "#4e5361",
      "primary": "#171921",
      "ink-muted": "#666c7a",
      "on-error": "#ffffff",
      "surface": "#f3f4f6",
      "bg-surface": "#f3f4f6",
      "error-container": "#cf3723",
      "on-primary-fixed": "#ffffff",
      "on-primary": "#ffffff",
      "surface-container-low": "#f3f4f6",
      "inverse-primary": "#989fab",
      "on-primary-container": "#171921",
      "tertiary-fixed-dim": "#cbd0d6",
      /* Clay's gray scale mapped onto the default `slate` ramp so the
         footer/preview-card slate-* utilities pick up Clay neutrals. */
      "slate": {
        "50": "#f3f4f6",
        "100": "#e6e8eb",
        "200": "#cbd0d6",
        "300": "#b2b8c2",
        "400": "#989fab",
        "500": "#7f8694",
        "600": "#666c7a",
        "700": "#4e5361",
        "800": "#353945",
        "900": "#252833",
        "950": "#171921"
      }
    },
    "borderRadius": {
      "DEFAULT": "0.25rem",
      "lg": "0.375rem",
      "xl": "0.5rem",
      "2xl": "0.625rem",
      "full": "9999px"
    },
    "letterSpacing": {
      "tight": "-0.04em",
      "tighter": "-0.05em"
    },
    "transitionTimingFunction": {
      /* Clay's --ease-out: cubic-bezier(0.19,1,0.22,1) */
      "ease-out": "cubic-bezier(0.19,1,0.22,1)"
    },
    "spacing": {
      "gutter-mobile": "1rem",
      "gutter": "1.5rem",
      "margin": "2rem",
      "space-2xl": "3.5rem",
      "space-xl": "2.5rem",
      "space-sm": "0.5rem",
      "space-xs": "0.25rem",
      "margin-mobile": "1.25rem",
      "space-lg": "1.5rem",
      "space-3xl": "6rem",
      "space-md": "1rem"
    },
    "fontFamily": {
      "body-base": [
        "Inter",
        "Arial",
        "sans-serif"
      ],
      "display-mobile": [
        "Archivo",
        "Arial",
        "sans-serif"
      ],
      "headline-md-mobile": [
        "Archivo",
        "Arial",
        "sans-serif"
      ],
      "label-sm-mobile": [
        "Inter",
        "Arial",
        "sans-serif"
      ],
      "body-lg": [
        "Inter",
        "Arial",
        "sans-serif"
      ],
      "headline-lg": [
        "Archivo",
        "Arial",
        "sans-serif"
      ],
      "display": [
        "Archivo",
        "Arial",
        "sans-serif"
      ],
      "numeral-display": [
        "Archivo",
        "Arial",
        "sans-serif"
      ],
      "headline-lg-mobile": [
        "Archivo",
        "Arial",
        "sans-serif"
      ],
      "numeral-display-mobile": [
        "Archivo",
        "Arial",
        "sans-serif"
      ],
      "headline-md": [
        "Archivo",
        "Arial",
        "sans-serif"
      ],
      "label-md": [
        "Inter",
        "Arial",
        "sans-serif"
      ],
      "label-sm": [
        "Inter",
        "Arial",
        "sans-serif"
      ]
    },
    "fontSize": {
      "body-base": [
        "16px",
        {
          "lineHeight": "1.6",
          "fontWeight": "500"
        }
      ],
      "display-mobile": [
        "34px",
        {
          "lineHeight": "1.1",
          "letterSpacing": "-0.04em",
          "fontWeight": "800"
        }
      ],
      "headline-md-mobile": [
        "18px",
        {
          "lineHeight": "1.3",
          "letterSpacing": "-0.01em",
          "fontWeight": "600"
        }
      ],
      "label-sm-mobile": [
        "12px",
        {
          "lineHeight": "1.2",
          "fontWeight": "500"
        }
      ],
      "body-lg": [
        "18px",
        {
          "lineHeight": "1.6",
          "fontWeight": "500"
        }
      ],
      "headline-lg": [
        "44px",
        {
          "lineHeight": "1.12",
          "letterSpacing": "-0.03em",
          "fontWeight": "700"
        }
      ],
      "display": [
        "72px",
        {
          "lineHeight": "1.05",
          "letterSpacing": "-0.04em",
          "fontWeight": "800"
        }
      ],
      "numeral-display": [
        "40px",
        {
          "lineHeight": "1.0",
          "letterSpacing": "-0.03em",
          "fontWeight": "800"
        }
      ],
      "headline-lg-mobile": [
        "28px",
        {
          "lineHeight": "1.18",
          "letterSpacing": "-0.025em",
          "fontWeight": "700"
        }
      ],
      "numeral-display-mobile": [
        "30px",
        {
          "lineHeight": "1.0",
          "letterSpacing": "-0.03em",
          "fontWeight": "800"
        }
      ],
      "headline-md": [
        "22px",
        {
          "lineHeight": "1.3",
          "letterSpacing": "-0.015em",
          "fontWeight": "700"
        }
      ],
      "label-md": [
        "14px",
        {
          "lineHeight": "1.4",
          "fontWeight": "600"
        }
      ],
      "label-sm": [
        "13px",
        {
          "lineHeight": "1.2",
          "fontWeight": "500"
        }
      ]
    }
  }
},
};
