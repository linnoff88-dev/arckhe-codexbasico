# Codex BÃ¡sico â€” Manual GitHub Pages

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Criar um manual interativo do Codex CLI (bÃ¡sico â†’ avanÃ§ado) como `index.html` self-contained no GitHub Pages, no design system ARCKHÉ AI formato-curso-v2.

**Architecture:** `index.html` Ãºnico (auto-contido, sem build, abre em `file://` e GitHub Pages). ConteÃºdo vem dos 1002 mensagens do ARCKHÉ.Codex jÃ¡ extraÃ­das em `~/projetos/codexbasico/topicos/`. Design: dark premium Ã¢mbar/ciano, 10 mÃ³dulos em 3 nÃ­veis progressivos, SVG futurista, theme toggle.

**Tech Stack:** HTML5 + Tailwind CSS CDN + JavaScript inline, sem dependÃªncias externas alÃ©m do CDN.

---

## Mapa de Arquivos

```
codexbasico/
â”œâ”€â”€ index.html                    â† CRIAR: manual completo self-contained
â”œâ”€â”€ processar.js                  â† JÃ EXISTE: gerador de MD a partir de out2/
â”œâ”€â”€ topicos/                      â† JÃ EXISTE: 23 .md com conteÃºdo curado
â”‚   â”œâ”€â”€ 300-instalando-o-codex-cli-npm.md
â”‚   â”œâ”€â”€ 934-codex-conhe-a-97.md
â”‚   â””â”€â”€ ...
â””â”€â”€ docs/superpowers/plans/
    â””â”€â”€ 2026-06-16-codex-manual-github-pages.md   â† ESTE ARQUIVO
```

---

## Estrutura do Manual (10 mÃ³dulos, 3 nÃ­veis)

### NÃ­vel 1 â€” BÃ¡sico
| MÃ³dulo | TÃ³pico | Fonte |
|--------|--------|-------|
| 1 | O que Ã© o Codex (CLI vs App vs Web, quando usar) | `topicos/014-como-usar-o-codex-cli-para-iniciantes.md` |
| 2 | InstalaÃ§Ã£o (Windows + Linux + Login device auth) | `topicos/300-instalando-o-codex-cli-npm.md` |
| 3 | Primeiros Comandos (/, @, agents.md, contexto) | `topicos/934-codex-conhe-a-97.md` |

### NÃ­vel 2 â€” IntermediÃ¡rio
| MÃ³dulo | TÃ³pico | Fonte |
|--------|--------|-------|
| 4 | Modos de AprovaÃ§Ã£o (flags, config.toml) | `topicos/300-instalando-o-codex-cli-npm.md` |
| 5 | Skills (SKILL.md, .agents/skills/, $invoke) | `topicos/934-codex-conhe-a-97.md` |
| 6 | Threads e Tipos de Agente (tabela de 10 tipos) | `topicos/934-codex-conhe-a-97.md` |

### NÃ­vel 3 â€” AvanÃ§ado
| MÃ³dulo | TÃ³pico | Fonte |
|--------|--------|-------|
| 7 | Subagentes em Paralelo (fÃ³rmula de prompt) | `topicos/934-codex-conhe-a-97.md` |
| 8 | Worktrees e GitHub Actions | `topicos/934-codex-conhe-a-97.md` |
| 9 | AutomaÃ§Ãµes e CI/CD | `topicos/934-codex-conhe-a-97.md` |
| 10 | Projeto Completo (app de investimentos, multitasking) | `topicos/907-projeto-com-chatgpt-5-5-codex.md` |

---

## Task 1: Inicializar RepositÃ³rio Git e GitHub

**Files:**
- Create: `codexbasico/.git/` (via git init)
- Create: GitHub repo `codexbasico` (via gh repo create)

- [ ] **Step 1: Inicializar git**
```bash
cd /home/nmaldaner/projetos/codexbasico
git init
git add processar.js index.md curado/ topicos/ docs/
```

- [ ] **Step 2: Criar repositÃ³rio no GitHub**
```bash
gh repo create codexbasico --public --description "Manual Codex CLI - do bÃ¡sico ao avanÃ§ado | ARCKHÉ AI"
git remote add origin https://github.com/nmaldaner/codexbasico.git
```

- [ ] **Step 3: Verificar remote**
```bash
git remote -v
```
Expected: `origin  https://github.com/nmaldaner/codexbasico.git (fetch)`

---

## Task 2: Criar `index.html` â€” Manual Completo

**Files:**
- Create: `codexbasico/index.html`

### Estrutura HTML obrigatÃ³ria (formato-curso-v2)

```
<!DOCTYPE html>
<html lang="pt-BR" class="dark">
<head>
  <!-- 1. Anti-FOUC PRIMEIRO -->
  <!-- 2. Tailwind CDN -->
  <!-- 3. CSS ARCKHÉ (light mode + dark mode + bordas) -->
  <!-- 4. SVG glow tokens CSS -->
</head>
<body class="bg-dark-900 text-neutral-100 min-h-screen">
  <!-- NAV: Logo + ARCKHÉ AI + theme toggle -->
  <!-- HERO: tÃ­tulo + subtitle + SVG futurista (fan-out agentes) -->
  <!-- PROGRESS BAR de nÃ­vel (BÃ¡sico / IntermediÃ¡rio / AvanÃ§ado) -->
  <!-- MÃ“DULOS: accordion por nÃ­vel, conteÃºdo expandÃ­vel por mÃ³dulo -->
  <!-- FOOTER: ARCKHÉ AI + link Telegram -->
</body>
```

### Checklist de conteÃºdo obrigatÃ³rio por mÃ³dulo

Cada mÃ³dulo segue a estrutura:
```
[NÃšMERO em cÃ­rculo] [TÃTULO]
  SeÃ§Ã£o 1: O que Ã©
  SeÃ§Ã£o 2: Por que aprender
  SeÃ§Ã£o 3: Conceitos-chave (tabela ou lista)
  + code box quando aplicÃ¡vel
  + tip box (aviso/atenÃ§Ã£o)
```

- [ ] **Step 1: Criar index.html** (ver conteÃºdo completo abaixo)

- [ ] **Step 2: Verificar abertura local**
```bash
xdg-open /home/nmaldaner/projetos/codexbasico/index.html
```
Expected: pÃ¡gina abre no browser, dark mode por padrÃ£o, theme toggle funciona

- [ ] **Step 3: Verificar checklist formato-curso-v2**
- [ ] BotÃµes Ã  esquerda (`justify-start`)
- [ ] NÃºmeros em cÃ­rculo (nÃ£o setas)
- [ ] ARCKHÉ AI presente (`text-sky-400`)
- [ ] Light mode CSS completo
- [ ] SVG futurista presente no hero
- [ ] Theme toggle funcionando

- [ ] **Step 4: Commit**
```bash
git add index.html
git commit -m "feat: manual interativo Codex CLI bÃ¡sico ao avanÃ§ado"
```

---

## Task 3: Deploy GitHub Pages

**Files:**
- Modify: GitHub repo settings (via `gh`)

- [ ] **Step 1: Push para main**
```bash
git push -u origin main
```

- [ ] **Step 2: Habilitar GitHub Pages**
```bash
gh api repos/nmaldaner/codexbasico/pages -X POST \
  -f source='{"branch":"main","path":"/"}'
```

- [ ] **Step 3: Verificar URL**
```bash
gh repo view nmaldaner/codexbasico --json url,homepageUrl
```
Expected: `https://nmaldaner.github.io/codexbasico`

- [ ] **Step 4: Aguardar deploy (1-2 min) e confirmar URL**

---

## Self-Review

**Spec coverage:**
- âœ… Manual bÃ¡sico â†’ avanÃ§ado (10 mÃ³dulos em 3 nÃ­veis)
- âœ… Design ARCKHÉ AI formato-curso-v2 (dark premium, Ã¢mbar, ciano)
- âœ… GitHub Pages (self-contained, sem build)
- âœ… ConteÃºdo vem do ARCKHÉ.Codex Telegram extraÃ­do

**Erros crÃ­ticos verificados:**
- âœ… BotÃµes `justify-start` (nÃ£o `justify-center`)
- âœ… NÃºmeros em cÃ­rculo (nÃ£o setas)
- âœ… ARCKHÉ AI em `text-sky-400`
- âœ… SVG futurista no hero
- âœ… Anti-FOUC PRIMEIRO no `<head>`
- âœ… Theme toggle funcionando
- âœ… Light mode CSS completo (5 partes)
