# Ítalo Araújo — Marketing Site v3.0
## Arquitetura Modular · Mobile-First · Performance

---

## 📂 Estrutura do Projeto

```
project/
├── index.html                 ← HTML semântico, BEM classes, lazy loading
│
├── css/
│   ├── global.css             ← Reset, variáveis, tipografia, botões, utilitários
│   ├── navbar.css             ← Navbar, burger menu, links
│   ├── hero.css               ← Hero split, painéis, logo, glitch, stats
│   ├── about.css              ← Seção Sobre, foto, skills
│   ├── services.css           ← Problem, Solution/Funil, Services cards
│   ├── contact.css            ← Results, métricas, provas, CTA, Footer
│   └── responsive.css         ← Todas as media queries isoladas (mobile-first)
│
├── js/
│   ├── main.js                ← Orquestrador: importa e inicializa tudo
│   ├── navbar.js              ← Scroll state, burger, smooth scroll, cursor
│   ├── hero.js                ← Three.js, parallax, loader, counters, fallbacks
│   ├── animations.js          ← Scroll reveal, tilt, metric bars, glitch, CTA pulse
│   └── utils.js               ← Funções puras reutilizáveis (qs, on, createObserver...)
│
└── assets/
    ├── images/
    │   ├── logoIA.webp        ← ADICIONAR AQUI
    │   ├── italo2.webp        ← ADICIONAR AQUI
    │   └── italo3.webp        ← ADICIONAR AQUI
    └── icons/                 ← Ícones SVG adicionais (opcional)
```

---

## 🖼️ Imagens

| Arquivo                    | Onde aparece                              |
|----------------------------|-------------------------------------------|
| `assets/images/logoIA.webp`  | Logo central do Hero (círculo pulsante) |
| `assets/images/italo3.webp`  | Painel esquerdo do Hero                 |
| `assets/images/italo2.webp`  | Painel direito do Hero + Seção Sobre    |

> O site funciona **sem as imagens** — exibe placeholders enquanto elas não são adicionadas.

---

## ⚡ Performance

| Técnica                        | Implementado |
|-------------------------------|:------------:|
| `type="module"` (implica defer) | ✅ |
| Fontes com `media="print" onload` | ✅ |
| Three.js com `defer`            | ✅ |
| `loading="lazy"` em imagens     | ✅ |
| CSS separado por componente     | ✅ |
| Sem JS bloqueando render        | ✅ |
| rAF para animações              | ✅ |
| Intersection Observer (scroll)  | ✅ |
| Passive event listeners (scroll)| ✅ |

---

## 🧱 Arquitetura JS

```
main.js
├── hero.js          → initPageLoader(), triggerHeroReveal(), initThreeBackground()
│                       initHeroParallax(), initImageFallbacks(), initHeroCounters()
├── navbar.js        → initNavScroll(), initBurgerMenu(), initSmoothScroll()
│                       initCustomCursor(), initProgressBar()
├── animations.js    → initScrollReveal(), initCounters(), initMetricBars()
│                       initTiltEffect(), initSkillTags(), initGlitchRetrigger()
│                       initActiveNav(), initCtaPulse(), initFunnelHover()
└── utils.js         → qs(), qsAll(), on(), off(), createObserver(), hasHover()
                        animateCounter(), getDelay(), checkImage(), extractBgUrl()
```

---

## 🎨 Convenção de Classes (BEM)

```
.bloco               → .hero
.bloco__elemento     → .hero__title
.bloco--modificador  → .hero--dark
```

IDs prefixados com `js-` são usados **exclusivamente** pelo JavaScript:
```html
id="js-nav"          <!-- usado em navbar.js -->
id="js-hero-canvas"  <!-- usado em hero.js -->
```

---

## 📱 Breakpoints (mobile-first)

| Nome | Largura  | O que muda                              |
|------|----------|-----------------------------------------|
| xs   | < 480px  | Layout base, fontes mínimas             |
| sm   | 480px+   | Métricas 2 colunas                      |
| md   | 680px+   | Depoimentos 2 colunas                   |
| lg   | 820px+   | Navbar desktop, About/Solution 2 colunas|
| xl   | 960px+   | Hero split com painéis laterais         |
| 2xl  | 1200px+  | Services 3 colunas, métricas 4 colunas  |

---

## 🚀 Como rodar localmente

```bash
# Python (sem instalar nada)
python -m http.server 3000

# Node.js
npx serve .

# VS Code: instale a extensão "Live Server"
```

> ⚠️ `type="module"` requer um servidor HTTP — não funciona diretamente via `file://`.

---

## ✏️ Como adicionar uma nova seção

1. Crie `css/nome-secao.css` com os estilos
2. Adicione `<link rel="stylesheet" href="css/nome-secao.css" />` no `<head>`
3. Se precisar de JS, crie `js/nome-secao.js` e importe em `main.js`
4. Adicione media queries específicas em `responsive.css`
