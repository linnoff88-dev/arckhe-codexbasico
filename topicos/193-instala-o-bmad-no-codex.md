# Instala o BMAD no Codex

> TÃ³pico 193 Â· 1 mensagens Ãºteis de 7 totais

---

**ARCKHÉ** Â· 2025-10-18

Aqui estÃ¡ o **passo a passo completo e atualizado** para instalar o **BMAD Method** localmente e integrÃ¡-lo ao **Codex (CLI ou Web)** â€” direto, funcional e conforme o documento oficial:

---

## 1. VÃ¡ atÃ© o diretÃ³rio do projeto

```cd C:\Users\neima\projetosCX\liah```

---

## 2. Crie um `package.json` (caso nÃ£o exista)

```npm init -y```

---

## 3. Instale o BMAD localmente

```npm install bmad-method --save-dev```

---

## 4. Instale o BMAD completo no projeto

```npx bmad-method install --full```

---

## 5. Integre com o Codex

Escolha **apenas um dos modos**:

### Modo local (para uso sÃ³ no seu PC)

```npx bmad-method install -f -i codex -d .```

### Modo web (para uso no Codex Web com Git)

```npx bmad-method install -f -i codex-web -d .```

---

## 6. Verifique se a instalaÃ§Ã£o estÃ¡ correta

```npx bmad-method status```

VocÃª deve ver algo como:

```BMad Installation Status:
  Directory:  C:\Users\neima\projetosCX\liah
  Version:    4.44.x
  Installed:  full
  IDE Setup:  codex```

---

## 7. Teste rÃ¡pido

Abra o Codex (CLI ou Web) e execute:

```As dev, implement user login module```

ou use os agentes diretamente:

```@pm Create PRD for login system
@architect Design API structure```

---

## 8. AtualizaÃ§Ã£o futura (opcional)

Quando quiser atualizar os agentes:

```npx bmad-method install -f -i codex```

ou (para o web)

```npx bmad-method install -f -i codex-web```

---
