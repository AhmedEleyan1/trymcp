# Figma Export Notes — Company Page Screen

This document details the layout mapping and token structure required by Figma Make to successfully reconstruct the `company page - contracted by others` screen (node `4748:54968`) into native Figma layers using connected components and design tokens.

---

## 1. Figma Make Instructions

> [!IMPORTANT]
> **Instructions for Figma Make:**
> Use the attached library / Make Kit. Map each imported component to the same-named library component and bind variant props to the matching variant properties. Use my attached token library for all values — do not introduce new colors, type, or spacing.

---

## 2. Component Manifest

| Code Component | Figma Component Name | Figma Component Key | Prop / Variant Mapping (Code Prop ➜ Figma Property) |
| :--- | :--- | :--- | :--- |
| `LeftNav` | `left nav` | `e006f8580bff20abf5bd82cf0c674d9ec70436e6` | (Default layout wrapper) |
| `Header` | `header` | `b0fe01dcb0ad8974c1cfa7c9428fd434fa1dee95` | `hotelName` ➜ `hotelName`, `searchPlaceholder` ➜ `searchPlaceholder` |
| `BackButton` | `back button` | `eee443bcc2bf893c544efa68683aea0c93a7da6d` | `state` ➜ `state` |
| `DetailsCard` | `details card` | `99436c341ae7204318c76775dc94e3e6fee26cb5` | `state` ➜ `State`, `active` ➜ `Active` |
| `TeaserCard` | `teaser card` | `72f83a1639ed1b68cabfde150d4d11f802f7590d` | `title` ➜ `title`, `agreementType` ➜ `agreementType`, `duration` ➜ `duration`, `owner` ➜ `owner`, `status` ➜ `status` |
| `Buttons` | `Buttons` | `20e403be798f7a9d7300a0d6184e71655b4c02c0` | `type` ➜ `Type`, `size` ➜ `Size`, `state` ➜ `State` |
| `Badge` | `Badge` | `6d920e207fcb2b9460c0f497972463991c7fe1a1` | `size` ➜ `Size`, `state` ➜ `State` |

---

## 3. Design Tokens Map

### Colors
- `purple` ➜ `var(--color-purple)` (`#5A0032`)
- `burgundy` ➜ `var(--color-burgundy)` (`#960014`)
- `coral` ➜ `var(--color-coral)` (`#FC5E58`)
- `white` ➜ `var(--color-white)` (`#FFFFFF`)
- `black` ➜ `var(--color-black)` (`#000000`)
- `warm-gray-1` ➜ `var(--color-warm-gray-1)` (`#F7F5F3`)
- `warm-gray-2` ➜ `var(--color-warm-gray-2)` (`#EBE9E7`)
- `warm-gray-3` ➜ `var(--color-warm-gray-3)` (`#D8D4D0`)
- `warm-gray-4` ➜ `var(--color-warm-gray-4)` (`#71706F`)
- `warm-gray-5` ➜ `var(--color-warm-gray-5)` (`#403D3B`)
- `success` ➜ `var(--color-success)` (`#2D8541`)

### Spacing Scale
- `xs` ➜ `var(--space-xs)` (`4px`)
- `sm` ➜ `var(--space-sm)` (`8px`)
- `md` ➜ `var(--space-md)` (`16px`)
- `lg` ➜ `var(--space-lg)` (`24px`)
- `xl` ➜ `var(--space-xl)` (`32px`)
- `2xl` ➜ `var(--space-2xl)` (`40px`)

### Radii Scale
- `sm` ➜ `var(--radius-sm)` (`8px`)
- `md` ➜ `var(--radius-md)` (`16px`)
- `full` ➜ `var(--radius-full)` (`360px`)

### Shadows Scale
- `sm` ➜ `var(--shadow-sm)` (`0px 4px 8px 0px rgba(0, 0, 0, 0.15)`)
- `lg` ➜ `var(--shadow-lg)` (`0px 12px 40px -4px rgba(0, 0, 0, 0.15)`)

### Typography Styles
- `heading-xl` ➜ `text-heading-xl` (`32px/38px/Bold`)
- `heading-lg` ➜ `text-heading-lg` (`24px/32px/Bold`)
- `heading-md` ➜ `text-heading-md` (`20px/28px/Bold`)
- `heading-sm` ➜ `text-heading-sm` (`18px/24px/Bold`)
- `paragraph-lg` ➜ `text-paragraph-lg` (`16px/24px/Regular`)
- `paragraph-sm` ➜ `text-paragraph-sm` (`14px/20px/Regular`)
- `paragraph-xs` ➜ `text-paragraph-xs` (`12px/16px/Regular`)
- `label-md` ➜ `text-label-md` (`14px/18px/Regular`)
- `label-sm` ➜ `text-label-sm` (`12px/16px/Regular`)
