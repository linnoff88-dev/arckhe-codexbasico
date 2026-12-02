#!/usr/bin/env node
/**
 * Processa conteêÂºdo ARCKHê.Codex ê¢â â arckhe-codexbasico/
 * Fonte: telegramtopicosindex/out2/3053650449/
 */

const fs = require('fs');
const path = require('path');

const BASE_IN  = '/home/nmaldaner/projetos/telegramtopicosindex/out2/3053650449';
const BASE_OUT = '/home/nmaldaner/projetos/codexbasico';
const META     = JSON.parse(fs.readFileSync(path.join(BASE_IN, 'grupo_metadata.json')));

// ---------------------------------------------------------------------------
// Parse
// ---------------------------------------------------------------------------
function parseTopic(topicId, title) {
  const file = path.join(BASE_IN, String(topicId), 'content.txt');
  if (!fs.existsSync(file)) return [];
  const raw = fs.readFileSync(file, 'utf8');

  const msgs = [];
  // Split on MENSAGEM N header (works regardless of separator style)
  const blocks = raw.split(/\nMENSAGEM \d+\n/);

  for (const block of blocks) {
    const autorM = block.match(/^Autor:\s*(.+)$/m);
    const dataM  = block.match(/^Data:\s*(.+)$/m);
    const textoM = block.match(/Texto:\n([\s\S]*)/m);

    if (!autorM) continue;

    const autor = (autorM[1] || '').trim();
    const data  = (dataM  ? dataM[1]  : '').trim().slice(0, 10);
    // Texto vai atêÂ© o prêÂ³ximo separador de traêÂ§os ou fim do bloco
    let texto = (textoM ? textoM[1] : '').replace(/-{10,}\s*$/, '').trim();

    if (!texto || texto === '[Sem texto]') continue;

    msgs.push({ autor, data, texto, topicId, title });
  }

  return msgs;
}

// ---------------------------------------------------------------------------
// ClassificaêÂ§êÂ£o: êÂºtil vs chatter
// ---------------------------------------------------------------------------
const CHATTER_PATTERNS = [
  /^[\s\S]{0,30}$/,              // muito curto (<30 chars)
  /^(ok|oi|ê°Å¸âÂ|ê°Å¸Ëâ¬|ê°Å¸â¢Â|ê¢Åâ¦|ê¢ÂÂ¤ê¯Â¸Â|ê°Å¸âÂ¥|ê°Å¸âÂ|obrigad|valeu|vlw|kkkk|rsrs|muito bom|show|top|boa|ê°Å¸ââ¹|olêÂ¡|bom dia|boa tarde|boa noite)\s*[!.]*$/i,
];

function isUseful(msg) {
  const t = msg.texto;
  if (t.length > 150) return true;                     // textos longos = conteêÂºdo
  if (/https?:\/\//.test(t)) return true;              // tem link
  if (/```/.test(t)) return true;                       // tem cêÂ³digo
  if (/^\d+\.|^-\s|^#{1,3}\s/.test(t)) return true;  // lista ou heading
  if (/npm |npx |pip |python |git |codex |install/i.test(t)) return true; // comandos
  for (const p of CHATTER_PATTERNS) {
    if (p.test(t)) return false;
  }
  return t.length > 60;
}

// ---------------------------------------------------------------------------
// DeduplicaêÂ§êÂ£o por texto normalizado
// ---------------------------------------------------------------------------
function normalize(t) {
  return t.toLowerCase().replace(/\s+/g, ' ').trim();
}

function dedup(msgs) {
  const seen = new Set();
  return msgs.filter(m => {
    const key = normalize(m.texto).slice(0, 200);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// ---------------------------------------------------------------------------
// Formata mensagem em markdown
// ---------------------------------------------------------------------------
function fmtMsg(m) {
  const lines = [`**${m.autor}** êÂ· ${m.data}`, '', m.texto, ''];
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// Escreve arquivo garantindo diretêÂ³rio
// ---------------------------------------------------------------------------
function write(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
const TOPIC_ORDER = META.topicos.sort((a, b) => a.id - b.id);

let allMsgs = [];
const topicStats = [];

for (const t of TOPIC_ORDER) {
  const msgs = parseTopic(t.id, t.title);
  const useful = dedup(msgs.filter(isUseful));
  const total  = msgs.length;

  topicStats.push({ id: t.id, title: t.title, total, useful: useful.length });
  allMsgs = allMsgs.concat(msgs.map(m => ({ ...m, useful: isUseful(m) })));

  // Arquivo por têÂ³pico (apenas êÂºteis)
  if (useful.length > 0) {
    const slug  = String(t.id).padStart(3, '0') + '-' + t.title.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
    const body  = `# ${t.title}\n\n> TêÂ³pico ${t.id} êÂ· ${useful.length} mensagens êÂºteis de ${total} totais\n\n---\n\n`
      + useful.map(fmtMsg).join('\n---\n\n');
    write(path.join(BASE_OUT, 'topicos', slug + '.md'), body);
  }
}

// ---------------------------------------------------------------------------
// Links êÂºnicos
// ---------------------------------------------------------------------------
const linkMap = new Map(); // url ê¢â â {titulo, topico, data}
for (const m of allMsgs) {
  const matches = m.texto.match(/https?:\/\/[^\s\)>\]"]+/g) || [];
  for (const url of matches) {
    if (!linkMap.has(url)) {
      // tenta pegar o texto antes ou depois do link na mesma linha
      const lines = m.texto.split('\n');
      let titulo = '';
      for (const line of lines) {
        if (line.includes(url)) {
          const before = line.split(url)[0].trim().replace(/^\s*[-*ê¢â¬Â¢]\s*/, '').replace(/\[/, '');
          const after  = line.split(url).slice(1).join('').trim().replace(/^\].*/, '');
          titulo = (before.length > 3 ? before : after).slice(0, 80);
          break;
        }
      }
      // fallback: têÂ­tulo do têÂ³pico
      if (!titulo) titulo = m.title;
      linkMap.set(url, { titulo: titulo || 'ê¢â¬â', topico: m.title, data: m.data });
    }
  }
}

const linksContent = `# Links êÅ¡nicos ê¢â¬â ARCKHê.Codex\n\n> ${linkMap.size} links êÂºnicos extraêÂ­dos\n\n`
  + [...linkMap.entries()].map(([url, info]) =>
      `- [${info.titulo.slice(0, 80) || url}](${url})\n  > TêÂ³pico: ${info.topico} êÂ· ${info.data}`
    ).join('\n\n');

write(path.join(BASE_OUT, 'curado', 'links-uteis.md'), linksContent);

// ---------------------------------------------------------------------------
// Comandos extraêÂ­dos ê¢â¬â apenas linhas que parecem shell real
// ---------------------------------------------------------------------------
const CMD_RE = /^(npm\s+(install|i\b|run|start|build|init|update|audit)|npx\s+\S|pip3?\s+install|python3?\s+-[mcef]\s|git\s+(clone|commit|push|pull|config|init|add|status|remote|checkout)|codex\s+(--|login|auth|generate|chat|init|run)|winget\s+install|brew\s+(install|update)|curl\s+-|export\s+[A-Z_]+=|chmod\s+[0-9])/i;
const cmdSet = new Set();
for (const m of allMsgs) {
  const lines = m.texto.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (CMD_RE.test(trimmed) && trimmed.length < 200 && !trimmed.includes('?')) {
      // remove trailing ``` artefact
      cmdSet.add(trimmed.replace(/```\s*$/, '').trim());
    }
  }
}

const cmdsContent = `# Comandos ExtraêÂ­dos ê¢â¬â ARCKHê.Codex\n\n> ${cmdSet.size} comandos êÂºnicos\n\n`
  + [...cmdSet].map(c => '```bash\n' + c + '\n```').join('\n\n');

write(path.join(BASE_OUT, 'curado', 'comandos.md'), cmdsContent);

// ---------------------------------------------------------------------------
// Index principal
// ---------------------------------------------------------------------------
const indexContent = `# ARCKHê.Codex ê¢â¬â Base de Conhecimento

> Canal: https://t.me/c/3053650449
> ExtraêÂ§êÂ£o: 2026-05-26
> Total mensagens: ${allMsgs.length}
> Mensagens êÂºteis (dedup): ${allMsgs.filter(m => m.useful).length}

## TêÂ³picos

| ID | TêÂ­tulo | Total | êÅ¡teis |
|----|--------|-------|-------|
${topicStats.map(t => `| ${t.id} | ${t.title} | ${t.total} | ${t.useful} |`).join('\n')}

## Curadoria

- [Links êÅ¡teis](curado/links-uteis.md) ê¢â¬â ${linkMap.size} links êÂºnicos
- [Comandos](curado/comandos.md) ê¢â¬â ${cmdSet.size} comandos extraêÂ­dos

## Topicos individuais

${topicStats.filter(t => t.useful > 0).map(t => {
  const slug = String(t.id).padStart(3, '0') + '-' + t.title.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
  return `- [${t.title}](topicos/${slug}.md) (${t.useful} msgs êÂºteis)`;
}).join('\n')}
`;

write(path.join(BASE_OUT, 'index.md'), indexContent);

// ---------------------------------------------------------------------------
// Stats
// ---------------------------------------------------------------------------
console.log('\nê¢Åâ¦ PROCESSADO');
console.log(`   TêÂ³picos: ${TOPIC_ORDER.length}`);
console.log(`   Mensagens totais: ${allMsgs.length}`);
console.log(`   êÅ¡teis (apêÂ³s dedup): ${allMsgs.filter(m => m.useful).length}`);
console.log(`   Links êÂºnicos: ${linkMap.size}`);
console.log(`   Comandos: ${cmdSet.size}`);
console.log(`\n   SaêÂ­da: ${BASE_OUT}/`);

topicStats.forEach(t => {
  const pct = t.total ? Math.round(100 * t.useful / t.total) : 0;
  console.log(`   [${t.id}] ${t.title.padEnd(45)} ${t.useful}/${t.total} (${pct}%)`);
});
