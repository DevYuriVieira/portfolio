# ARCHITECTURE

**Status:** Accepted  
**Version:** 2.1.0  
**Owner:** Yuri Vieira  
**Last Updated:** 2026-11-29

---

## Overview

The portfolio follows a standalone, signal-first, page-and-section architecture built on **Angular 22** with strict `ChangeDetectionStrategy.OnPush` across every component.

Every directory owns a single, well-defined responsibility, enforcing unidirectional dependencies (`ui` -> `shared` -> `core` <- `layout` / `pages`).

---

## High-Level Structure

```text
src/
├── app/
│   ├── core/                  # Global singletons: i18n, accessibility, SEO, RUM telemetry, PWA updates, clipboard
│   ├── shared/                # Cross-cutting directives (appReveal, appModalA11y) & assistive widgets
│   ├── ui/                    # Pure presentational Design System primitives (@ui)
│   ├── layout/                # Application shell: Header, Footer, CommandPalette, AdrModal, TelemetryModal
│   ├── pages/                 # Route-level containers & lazy @defer sections (Home + 7 domain sections)
│   ├── app.config.ts          # Standalone providers, router scroll restoration & Angular Service Worker
│   ├── app.routes.ts          # Root route (/) and deep-link case study route (/projects/:projectId)
│   └── app.ts                 # Root OnPush shell
├── assets/                    # Self-hosted Geist WOFF2 fonts & role-tailored PDF resumes
├── styles/                    # Layered SCSS tokens, mixins, reset & WCAG AAA accessibility overrides
└── index.html                 # Canonical SEO meta tags, JSON-LD @graph & SVG Daltonism filters
```

---

## Architectural Layers

### 1. Core (`@core`)
Application-wide reactive services and utilities (`I18nService`, `AccessibilityService`, `VlibrasService`, `SeoService`, `TelemetryService`, `PwaUpdateService`, `copyTextToClipboard`). Core never imports from `pages`, `layout`, or `shared`.

### 2. UI (`@ui`)
Zero-business-logic design system primitives (`Button`, `Badge`, `Container`, `Heading`, `Link`, `Section`, `Text`). Styled via SCSS custom properties and BEM encapsulation.

### 3. Shared (`@shared`)
Reusable behavioral directives (`RevealDirective`, `ModalA11yDirective`), WebGL/Canvas background primitives (`InteractiveParticles`), and the global `AccessibilityWidget` + `ReadingGuide`.

### 4. Layout (`@layout`)
Persistent application chrome (`MainLayoutComponent`, `HeaderComponent`, `FooterComponent`) plus global engineering overlays (`CommandPalette`, `AdrModal`, `TelemetryModal`).

### 5. Pages (`src/app/pages/home`)
Composes the portfolio experience (`HeroSection`, `ProjectsSection`, `ExperienceSection`, `AboutSection`, `SkillsSection`, `AiExperienceSection`, `ContactSection`) using `@defer (on viewport; prefetch on idle)` below the fold to protect initial bundle size and Core Web Vitals.

---

## Key Runtime Invariants

1. **Pure Signals & OnPush**: All state transitions flow through `signal()` and `computed()`, paired with `ChangeDetectionStrategy.OnPush` on 100% of components.
2. **Zero-Allocation WebGL Loops**: Three.js particle systems reuse pre-allocated vector/raycaster instances per frame and pause automatically when off-screen (`IntersectionObserver`), hidden (`visibilitychange`), or when `prefers-reduced-motion` / Pause Motion is active.
3. **Composable Root Accessibility**: Visual filters (`grayscale`, `invert`, `saturate`, and SVG color-vision matrices) compose via CSS custom properties on `<html>` so `position: fixed` overlays remain viewport-anchored per W3C Filter Effects §2, while Bionic Reading mutates text via a reversible `TreeWalker` without breaking child HTML elements or Angular `Text` bindings.
4. **Accessible Modal Stack**: All dialogs enforce focus trapping, initial focus, scroll-lock reference counting, focus restoration (`appModalA11y`), and layered `Escape` dismissal when `CommandPalette` (`Ctrl+K`) is stacked over another modal.
