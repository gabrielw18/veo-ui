/**
 * @veo/ui — Tailwind Preset
 *
 * Uso no projeto consumidor:
 *   // tailwind.config.ts
 *   import veoPreset from '@veo/ui/tailwind'
 *   export default { presets: [veoPreset], content: [...] }
 *
 * Tokens confirmados via Figma MCP (get_variable_defs):
 *   Blue/500 #2f6fed · Green/500 #16a34a · Green/400 #34d399
 *   Amber/400 #fbbf24 · Radius/sm=6 · Radius/md=8 · Radius/lg=12
 *   Size/xxxs=9 · Size/xxs=11 · Size/xs=12 · Size/sm=14
 */
import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',

  theme: {
    extend: {

      // ════════════════════════════════════════════
      // PRIMITIVAS — não usar nos componentes
      // ════════════════════════════════════════════
      colors: {
        ink: {
          950: '#020509', 900: '#050810', 850: '#080d18',
          800: '#0a0f1c', 750: '#0e1522', 700: '#111828',
          650: '#161e32', 600: '#1a2438', 500: '#243048',
          400: '#334466', 300: '#475a80', 200: '#7888aa',
          100: '#b0bcda', 50: '#d8e0f0',
        },
        blue: {
          950: '#0a1e4a', 900: '#0d2560', 800: '#122e7a',
          700: '#1a3a8f', // Figma: Text/text-brand light
          600: '#2350c8',
          500: '#2f6fed', // Figma: Brand/brand-default ★
          400: '#4d8eff', 300: '#7aacff', 200: '#a8caff',
          100: '#d0e5ff', 50: '#e8f2ff',
        },
        cyan: {
          700: '#017082', 600: '#0096aa',
          500: '#00c2d1', 400: '#20d8e4',
          100: '#d4f8fa', 50: '#edfcfd',
        },
        slate: {
          900: '#0d1a36', // Figma: Text/text-primary light ★
          800: '#1e3156', 700: '#2e4878', 600: '#3d5a8a',
          500: '#5a6a8a', // Figma: Text/text-muted light ★
          400: '#8899bb',
          300: '#b4bfda', // Figma: Text/text-disabled light ★
          200: '#d1d9ee',
          100: '#e2e8f4', // Figma: Borders/border-default light ★
          50: '#f1f5fd', 25: '#f8faff', // Figma: bg-base ★
        },
        green: {
          700: '#14532d', 600: '#15803d',
          500: '#16a34a', // Figma: Green/500 ★
          400: '#34d399', // Figma: Green/400 ★
          100: '#dcfce7', 50: '#f0fdf4',
        },
        amber: {
          700: '#b45309', 600: '#d97706',
          400: '#fbbf24', // Figma: Amber/400 ★
          100: '#fef3c7', 50: '#fffbeb',
        },
        red: {
          700: '#b91c1c', 600: '#dc2626',
          400: '#f87171', 50: '#fef2f2',
        },
        purple: {
          700: '#6d28d9', 600: '#7c3aed',
          400: '#a78bfa', 50: '#f5f3ff',
        },

        // ════════════════════════════════════════════
        // SEMÂNTICOS — usar sempre estes nos componentes
        // Resolvem via CSS vars de globals.css
        // ════════════════════════════════════════════
        bg: {
          base:     'rgb(var(--bg-base)     / <alpha-value>)',
          surface:  'rgb(var(--bg-surface)  / <alpha-value>)',
          surface2: 'rgb(var(--bg-surface-2)/ <alpha-value>)',
          surface3: 'rgb(var(--bg-surface-3)/ <alpha-value>)',
          overlay:  'rgb(var(--bg-overlay)  / <alpha-value>)',
        },
        brand: {
          DEFAULT: 'rgb(var(--brand-default) / <alpha-value>)',
          hover:   'rgb(var(--brand-hover)   / <alpha-value>)',
          subtle:  'rgb(var(--brand-subtle)  / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent-default) / <alpha-value>)',
          subtle:  'rgb(var(--accent-subtle)  / <alpha-value>)',
        },
        status: {
          success: 'rgb(var(--status-success) / <alpha-value>)',
          warning: 'rgb(var(--status-warning) / <alpha-value>)',
          error:   'rgb(var(--status-error)   / <alpha-value>)',
          info:    'rgb(var(--status-info)    / <alpha-value>)',
        },
      },

      // Texto semântico
      textColor: {
        primary:   'rgb(var(--text-primary)   / <alpha-value>)',
        secondary: 'rgb(var(--text-secondary) / <alpha-value>)',
        muted:     'rgb(var(--text-muted)     / <alpha-value>)',
        disabled:  'rgb(var(--text-disabled)  / <alpha-value>)',
        brand:     'rgb(var(--text-brand)     / <alpha-value>)',
        onBrand:   'rgb(var(--text-on-brand)  / <alpha-value>)',
      },

      // Bordas semânticas
      borderColor: {
        default: 'rgb(var(--border-default) / <alpha-value>)',
        strong:  'rgb(var(--border-strong)  / <alpha-value>)',
        brand:   'rgb(var(--border-brand)   / <alpha-value>)',
      },

      // ════════════════════════════════════════════
      // TIPOGRAFIA — confirmado Figma
      // ════════════════════════════════════════════
      fontFamily: {
        display: ['Montserrat', 'sans-serif'],
        body:    ['DM Sans', 'sans-serif'],         // Figma: Family/Body - UI
        mono:    ['JetBrains Mono', 'monospace'],   // Figma: Family/Mono - Data
      },

      fontWeight: {
        regular:   '400', // Figma: Weight/Regular
        medium:    '500', // Figma: Weight/Medium
        semibold:  '600', // Figma: Weight/Semi Bold
        bold:      '700',
        extrabold: '800',
        black:     '900',
      },

      // Figma sizes: xxxs=9px, xxs=11px, xs=12px, sm=14px
      fontSize: {
        // Display & Headings (Montserrat)
        'display':  ['64px', { lineHeight: '1',    letterSpacing: '-0.04em'  }],
        'h1':       ['48px', { lineHeight: '1.05', letterSpacing: '-0.04em'  }],
        'h2':       ['36px', { lineHeight: '1.10', letterSpacing: '-0.03em'  }],
        'h3':       ['28px', { lineHeight: '1.15', letterSpacing: '-0.025em' }],
        'h4':       ['22px', { lineHeight: '1.20', letterSpacing: '-0.02em'  }],
        'h5':       ['18px', { lineHeight: '1.30', letterSpacing: '-0.015em' }],
        'h6':       ['15px', { lineHeight: '1.30', letterSpacing: '-0.01em'  }],
        // KPI (Montserrat)
        'kpi-xl':   ['40px', { lineHeight: '1',    letterSpacing: '-0.03em'  }],
        'kpi-lg':   ['28px', { lineHeight: '1',    letterSpacing: '-0.03em'  }],
        'kpi-md':   ['20px', { lineHeight: '1',    letterSpacing: '-0.025em' }],
        // Body (DM Sans)
        'body-lg':  ['16px', { lineHeight: '1.70', letterSpacing: '0' }],
        'body':     ['14px', { lineHeight: '1.60', letterSpacing: '0' }], // Figma Size/sm
        'body-sm':  ['13px', { lineHeight: '1.55', letterSpacing: '0' }],
        'body-xs':  ['12px', { lineHeight: '1.50', letterSpacing: '0' }], // Figma Size/xs
        // Label / UI (DM Sans Medium)
        'label-lg': ['14px', { lineHeight: '1.40', letterSpacing: '0'       }],
        'label':    ['13px', { lineHeight: '1.40', letterSpacing: '0'       }],
        'label-sm': ['12px', { lineHeight: '1.40', letterSpacing: '0'       }], // Figma Size/xs
        'label-xs': ['11px', { lineHeight: '1.30', letterSpacing: '0.02em'  }], // Figma Size/xxs
        // Mono / Data (JetBrains Mono)
        'mono-lg':  ['14px', { lineHeight: '1.50', letterSpacing: '0.01em'  }],
        'mono':     ['13px', { lineHeight: '1.50', letterSpacing: '0.01em'  }],
        'mono-sm':  ['12px', { lineHeight: '1.50', letterSpacing: '0.05em'  }],
        'mono-xs':  ['11px', { lineHeight: '1.40', letterSpacing: '0.15em'  }], // Figma Caption (Size/xxs)
        'mono-xxs': ['9px',  { lineHeight: '1.40', letterSpacing: '0.22em'  }], // Figma Caption Small (Size/xxxs)
      },

      // ════════════════════════════════════════════
      // BORDER RADIUS — confirmado Figma
      // ════════════════════════════════════════════
      borderRadius: {
        'xs':  '4px',
        'sm':  '6px',    // Figma: Radius/sm ★
        'md':  '8px',    // Figma: Radius/md ★
        'lg':  '12px',   // Figma: Radius/lg ★ (badges, chips)
        'xl':  '16px',
        '2xl': '20px',
      },

      // ════════════════════════════════════════════
      // SHADOWS
      // ════════════════════════════════════════════
      boxShadow: {
        'sm':          '0 1px 3px rgba(0,0,0,0.12)',
        'md':          '0 4px 16px rgba(0,0,0,0.16)',
        'lg':          '0 8px 32px rgba(0,0,0,0.20)',
        'glow':        '0 0 0 3px rgba(47,111,237,0.25)',
        'glow-error':  '0 0 0 3px rgba(248,113,113,0.25)',
      },
    },
  },
} satisfies Partial<Config>
