# Codex BêÂ¡sico ê¢â¬â Manual GitHub Pages

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Criar um manual interativo do Codex CLI (bêÂ¡sico ê¢â â avanêÂ§ado) como `index.html` self-contained no GitHub Pages, no design system ARCKHê AI formato-curso-v2.

**Architecture:** `index.html` êÂºnico (auto-contido, sem build, abre em `file://` e GitHub Pages). ConteêÂºdo vem dos 1002 mensagens do ARCKHê.Codex jêÂ¡ extraêÂ­das em `~/projetos/arckhe-codexbasico/topicos/`. Design: dark premium êÂ¢mbar/ciano, 10 mêÂ³dulos em 3 nêÂ­veis progressivos, SVG futurista, theme toggle.

**Tech Stack:** HTML5 + Tailwind CSS CDN + JavaScript inline, sem dependêÂªncias externas alêÂ©m do CDN.

---

## Mapa de Arquivos

```
arckhe-codexbasico/
ê¢âÅê¢ââ¬ê¢ââ¬ index.html                    ê¢â Â CRIAR: manual completo self-contained
ê¢âÅê¢ââ¬ê¢ââ¬ processar.js                  ê¢â Â JêÂ EXISTE: gerador de MD a partir de out2/
ê¢âÅê¢ââ¬ê¢ââ¬ topicos/                      ê¢â Â JêÂ EXISTE: 23 .md com conteêÂºdo curado
ê¢ââ   ê¢âÅê¢ââ¬ê¢ââ¬ 300-instalando-o-codex-cli-npm.md
ê¢ââ   ê¢âÅê¢ââ¬ê¢ââ¬ 934-codex-conhe-a-97.md
ê¢ââ   ê¢ââê¢ââ¬ê¢ââ¬ ...
ê¢ââê¢ââ¬ê¢ââ¬ docs/superpowers/plans/
    ê¢ââê¢ââ¬ê¢ââ¬ 2026-06-16-codex-manual-github-pages.md   ê¢â Â ESTE ARQUIVO
```

---

## Estrutura do Manual (10 mêÂ³dulos, 3 nêÂ­veis)

### NêÂ­vel 1 ê¢â¬â BêÂ¡sico
| MêÂ³dulo | TêÂ³pico | Fonte |
|--------|--------|-------|
| 1 | O que êÂ© o Codex (CLI vs App vs Web, quando usar) | `topicos/014-como-usar-o-codex-cli-para-iniciantes.md` |
| 2 | InstalaêÂ§êÂ£o (Windows + Linux + Login device auth) | `topicos/300-instalando-o-codex-cli-npm.md` |
| 3 | Primeiros Comandos (/, @, agents.md, contexto) | `topicos/934-codex-conhe-a-97.md` |

### NêÂ­vel 2 ê¢â¬â IntermediêÂ¡rio
| MêÂ³dulo | TêÂ³pico | Fonte |
|--------|--------|-------|
| 4 | Modos de AprovaêÂ§êÂ£o (flags, config.toml) | `topicos/300-instalando-o-codex-cli-npm.md` |
| 5 | Skills (SKILL.md, .agents/skills/, $invoke) | `topicos/934-codex-conhe-a-97.md` |
| 6 | Threads e Tipos de Agente (tabela de 10 tipos) | `topicos/934-codex-conhe-a-97.md` |

### NêÂ­vel 3 ê¢â¬â AvanêÂ§ado
| MêÂ³dulo | TêÂ³pico | Fonte |
|--------|--------|-------|
| 7 | Subagentes em Paralelo (fêÂ³rmula de prompt) | `topicos/934-codex-conhe-a-97.md` |
| 8 | Worktrees e GitHub Actions | `topicos/934-codex-conhe-a-97.md` |
| 9 | AutomaêÂ§êÂµes e CI/CD | `topicos/934-codex-conhe-a-97.md` |
| 10 | Projeto Completo (app de investimentos, multitasking) | `topicos/907-projeto-com-chatgpt-5-5-codex.md` |

---

## Task 1: Inicializar RepositêÂ³rio Git e GitHub

**Files:**
- Create: `arckhe-codexbasico/.git/` (via git init)
- Create: GitHub repo `codexbasico` (via gh repo create)

- [ ] **Step 1: Inicializar git**
```bash
cd /home/nmaldaner/projetos/codexbasico
git init
git add processar.js index.md curado/ topicos/ docs/
```

- [ ] **Step 2: Criar repositêÂ³rio no GitHub**
```bash
gh repo create codexbasico --public --description "Manual Codex CLI - do bêÂ¡sico ao avanêÂ§ado | ARCKHê AI"
git remote add origin https://github.com/nmaldaner/codexbasico.git
```

- [ ] **Step 3: Verificar remote**
```bash
git remote -v
```
Expected: `origin  https://github.com/nmaldaner/codexbasico.git (fetch)`

---

## Task 2: Criar `index.html` ê¢â¬â Manual Completo

**Files:**
- Create: `arckhe-codexbasico/index.html`

### Estrutura HTML obrigatêÂ³ria (formato-curso-v2)

```
<!DOCTYPE html>
<html lang="pt-BR" class="dark">
<head>
  <!-- 1. Anti-FOUC PRIMEIRO -->
  <!-- 2. Tailwind CDN -->
  <!-- 3. CSS ARCKHê (light mode + dark mode + bordas) -->
  <!-- 4. SVG glow tokens CSS -->
</head>
<body class="bg-dark-900 text-neutral-100 min-h-screen">
  <!-- NAV: Logo + ARCKHê AI + theme toggle -->
  <!-- HERO: têÂ­tulo + subtitle + SVG futurista (fan-out agentes) -->
  <!-- PROGRESS BAR de nêÂ­vel (BêÂ¡sico / IntermediêÂ¡rio / AvanêÂ§ado) -->
  <!-- MêâDULOS: accordion por nêÂ­vel, conteêÂºdo expandêÂ­vel por mêÂ³dulo -->
  <!-- FOOTER: ARCKHê AI + link Telegram -->
</body>
```

### Checklist de conteêÂºdo obrigatêÂ³rio por mêÂ³dulo

Cada mêÂ³dulo segue a estrutura:
```
[NêÅ¡MERO em cêÂ­rculo] [TêÂTULO]
  SeêÂ§êÂ£o 1: O que êÂ©
  SeêÂ§êÂ£o 2: Por que aprender
  SeêÂ§êÂ£o 3: Conceitos-chave (tabela ou lista)
  + code box quando aplicêÂ¡vel
  + tip box (aviso/atenêÂ§êÂ£o)
```

- [ ] **Step 1: Criar index.html** (ver conteêÂºdo completo abaixo)

- [ ] **Step 2: Verificar abertura local**
```bash
xdg-open /home/nmaldaner/projetos/arckhe-codexbasico/index.html
```
Expected: pêÂ¡gina abre no browser, dark mode por padrêÂ£o, theme toggle funciona

- [ ] **Step 3: Verificar checklist formato-curso-v2**
- [ ] BotêÂµes êÂ  esquerda (`justify-start`)
- [ ] NêÂºmeros em cêÂ­rculo (nêÂ£o setas)
- [ ] ARCKHê AI presente (`text-sky-400`)
- [ ] Light mode CSS completo
- [ ] SVG futurista presente no hero
- [ ] Theme toggle funcionando

- [ ] **Step 4: Commit**
```bash
git add index.html
git commit -m "feat: manual interativo Codex CLI bêÂ¡sico ao avanêÂ§ado"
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
gh api repos/nmaldaner/arckhe-codexbasico/pages -X POST \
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
- ê¢Åâ¦ Manual bêÂ¡sico ê¢â â avanêÂ§ado (10 mêÂ³dulos em 3 nêÂ­veis)
- ê¢Åâ¦ Design ARCKHê AI formato-curso-v2 (dark premium, êÂ¢mbar, ciano)
- ê¢Åâ¦ GitHub Pages (self-contained, sem build)
- ê¢Åâ¦ ConteêÂºdo vem do ARCKHê.Codex Telegram extraêÂ­do

**Erros crêÂ­ticos verificados:**
- ê¢Åâ¦ BotêÂµes `justify-start` (nêÂ£o `justify-center`)
- ê¢Åâ¦ NêÂºmeros em cêÂ­rculo (nêÂ£o setas)
- ê¢Åâ¦ ARCKHê AI em `text-sky-400`
- ê¢Åâ¦ SVG futurista no hero
- ê¢Åâ¦ Anti-FOUC PRIMEIRO no `<head>`
- ê¢Åâ¦ Theme toggle funcionando
- ê¢Åâ¦ Light mode CSS completo (5 partes)
