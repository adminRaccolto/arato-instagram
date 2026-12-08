const { chromium } = require('playwright'); const fs = require('fs');
const base = `<style>*{margin:0;box-sizing:border-box}body{width:1920px;height:1080px;font-family:Inter,sans-serif;overflow:hidden}
.p{position:absolute;inset:0;background:linear-gradient(135deg,#0B2D50 0%,#1A4870 100%);color:#fff;padding:120px 160px}
.m{color:#C9921B}.tag{display:inline-block;background:#C9921B;color:#fff;font-weight:700;padding:8px 16px;border-radius:8px;font-size:22px;letter-spacing:1px}
.ia{position:absolute;left:120px;bottom:70px;font-size:20px;color:#D5E8F5;opacity:.85}</style>`;
const logo = 'data:image/png;base64,' + fs.readFileSync(__dirname + '/logo-branco.png').toString('base64');
const slides = {
  'abertura': `<div class="p"><img src="${logo}" style="height:130px"><div style="margin-top:100px"><span class="tag">APRESENTAÇÃO TÉCNICA</span></div>
    <h1 style="font-size:96px;line-height:1.05;margin-top:30px;font-weight:800">O sistema Arato,<br><span class="m">módulo a módulo.</span></h1>
    <p style="font-size:34px;margin-top:40px;color:#D5E8F5;max-width:1400px">Cadastros · Planejamento · Notas e estoque · Campo · Colheita · Comercialização · Logística · Financeiro · Fiscal · Resultados</p>
    <div class="ia">Conta de exemplo: Fazenda Santa Rita, Sorriso/MT · dados fictícios</div></div>`,
  'fecho': `<div class="p"><img src="${logo}" style="height:120px">
    <h1 style="font-size:76px;line-height:1.1;margin-top:80px;font-weight:800">Teste de <span class="m">14 dias</span>, gratuito, sem cartão</h1>
    <p style="font-size:64px;margin-top:26px;font-weight:800">arato.agr.br</p>
    <div style="margin-top:70px;font-size:38px;color:#D5E8F5">Ou fale com um consultor</div>
    <div style="margin-top:16px;font-size:46px;font-weight:700">WhatsApp (65) 9 9288-5434 · contato@raccolto.com.br</div>
    <div style="margin-top:16px;font-size:34px;color:#D5E8F5">Instagram @raccolto.gestao</div></div>`,
  'app-campo': `<div style="position:absolute;inset:0;background:#F4F6FA;display:flex;align-items:center;gap:90px;padding:0 140px">
    <div style="width:420px;height:820px;border-radius:56px;background:#0B2D50;padding:22px;box-shadow:0 30px 60px rgba(11,45,80,.3)"><div style="background:#fff;border-radius:38px;height:100%;padding:40px 30px;font-size:28px;color:#0B2D50">
      <div style="font-weight:800;font-size:34px">App Campo</div><div style="color:#1A4870;margin-top:6px;font-size:22px">Fazenda Santa Rita · EXEMPLO</div>
      ${['💧 Aplicação','⛽ Abastecimento','🌧 Chuva (pluviômetro)','🌱 Plantio'].map(x=>`<div style="margin-top:28px;background:#D5E8F5;border-radius:18px;padding:24px 22px;font-weight:600">${x}</div>`).join('')}
      <div style="margin-top:40px;font-size:22px;color:#16A34A;font-weight:700">● Sem sinal: salvo no celular<br>● Sincroniza ao conectar</div></div></div>
    <div style="color:#0B2D50"><div class="tag" style="background:#1A4870">NO CAMPO</div><h1 style="font-size:78px;line-height:1.05;margin-top:24px;font-weight:800">O operador lança<br><span class="m">de onde estiver.</span></h1>
    <p style="font-size:36px;margin-top:30px;color:#1A4870">Aplicação, abastecimento e chuva pelo celular,<br>até sem sinal. O escritório vê na hora.</p></div></div>`,
  'whatsapp': `<div style="position:absolute;inset:0;background:#F4F6FA;display:flex;align-items:center;gap:90px;padding:0 140px">
    <div style="width:520px;background:#fff;border-radius:28px;box-shadow:0 30px 60px rgba(11,45,80,.2);overflow:hidden;font-size:26px">
      <div style="background:#16A34A;color:#fff;padding:22px 28px;font-weight:700">Arato · WhatsApp</div>
      <div style="padding:26px;display:flex;flex-direction:column;gap:18px;background:#ECE5DD">
        <div style="align-self:flex-end;background:#DCF8C6;padding:16px 20px;border-radius:14px">📷 foto da nota fiscal</div>
        <div style="background:#fff;padding:16px 20px;border-radius:14px">✓ NF lançada: aguarda sua conferência</div>
        <div style="align-self:flex-end;background:#DCF8C6;padding:16px 20px;border-radius:14px">🎤 "abasteci o trator 3 com 200 litros"</div>
        <div style="background:#fff;padding:16px 20px;border-radius:14px">✓ Abastecimento registrado</div>
        <div style="align-self:flex-end;background:#DCF8C6;padding:16px 20px;border-radius:14px">Como cadastro um talhão?</div>
        <div style="background:#fff;padding:16px 20px;border-radius:14px">Olívia: Cadastros → Fazendas e Talhões…</div></div></div>
    <div style="color:#0B2D50"><div class="tag" style="background:#16A34A">WHATSAPP</div><h1 style="font-size:74px;line-height:1.05;margin-top:24px;font-weight:800">Foto, áudio<br>ou texto.<br><span class="m">O Arato lança.</span></h1>
    <p style="font-size:34px;margin-top:30px;color:#1A4870">No mesmo WhatsApp, a Olívia (agente do Arato)<br>tira dúvidas, faz o suporte e acompanha a implantação.</p>
    <p style="font-size:22px;margin-top:30px;color:#1A4870;opacity:.7">Ilustração · conversa de exemplo</p></div></div>`,
};
const rotulos = ['','','Navegação e tela inicial','Cadastros e implantação','Planejamento de safra','Compras e notas de entrada','Contratos financeiros com IA','Operações de campo','Colheita e estoque de grãos','Comercialização','Saídas, transporte e expedição','Financeiro','Fiscal e reforma tributária','Resultados','Configurações, automações e suporte'];
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  for (const [n, html] of Object.entries(slides)) { await p.setContent(base + html); await p.waitForTimeout(400); await p.screenshot({ path: `${__dirname}/${n}.png` }); }
  const pr = await b.newPage({ viewport: { width: 900, height: 90 } });
  for (let i = 2; i < rotulos.length; i++) { await pr.setContent(`<style>body{margin:0;background:transparent;font-family:Inter,sans-serif}</style><div style="display:inline-flex;align-items:center;gap:14px;background:#0B2D50;color:#fff;border-radius:14px;padding:14px 24px;font-size:30px;font-weight:700;margin:10px"><span style="background:#C9921B;border-radius:8px;padding:2px 12px">${i - 1}</span>${rotulos[i]}</div>`);
    await pr.screenshot({ path: `${__dirname}/rot${String(i).padStart(2, '0')}.png`, omitBackground: true }); }
  await b.close(); })();
