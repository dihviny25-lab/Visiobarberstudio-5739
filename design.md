# Design System — Visio Barber

## Palette
| Token | Hex | Usage |
|---|---|---|
| `--vb-bg` | `#1A1A1B` | Background global |
| `--vb-silver` | `#E2E2E2` | Destaque, texto secundário |
| `--vb-navy` | `#141B2D` | Botões CTA |
| `--vb-white` | `#FFFFFF` | Texto principal |
| `--vb-gold` | `#C9A84C` | Bordas, accents, linha de scan |
| `--vb-gold-light` | `#E8C96A` | Hover states |
| `--vb-glass` | `rgba(255,255,255,0.04)` | Glass card bg |

## Typography
- **Títulos:** Playfair Display (400, 700) — elegância luxury
- **Dados / UI:** Manrope (400, 500, 600, 700) — leitura técnica limpa

## Glassmorphism Pattern
```css
background: rgba(255,255,255,0.04);
backdrop-filter: blur(16px);
border: 0.5px solid rgba(201,168,76,0.3);
border-radius: 16px;
```

## Spacing
- Mobile-first, padding base: 16px
- Cards: p-4 md:p-6
- Section gap: gap-4

## Motion
- Framer Motion: spring stiffness 300, damping 30
- Page transitions: fade + slide up (y: 20 → 0)
- Hover: scale 1.02
- Laser scan: loop y animation 0 → 100%

## Key Classes
- `.glass-card` — glassmorphism card
- `.gold-border` — 0.5px gold border
- `.btn-navy` — navy CTA button
- `.text-gold` — gold accent text
