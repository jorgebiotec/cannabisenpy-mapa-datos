// Valida data.json (sin dependencias). Uso: node validar.mjs
import fs from 'fs';
const data = JSON.parse(fs.readFileSync(new URL('./data.json', import.meta.url), 'utf8'));
const err = [], aviso = [];
const GEN = ['A', 'T', 'M', 'X', 'V'], LV = ['S', 'P', 'N', 'V'];
const TXT = ['medicinal', 'adulto', 'tenencia', 'cultivo', 'canamo', 'cbd', 'comercio'];
const fecha = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(Date.parse(s));
const url = (u) => { try { return ['https:', 'http:'].includes(new URL(u).protocol); } catch { return false; } };
const hoy = new Date(), vistos = new Set();
if (!fecha(data.meta?.actualizado)) err.push('meta.actualizado debe ser AAAA-MM-DD');
const f = data.meta?.formulario;
if (f) {
  if (!/^https:\/\/(docs\.google\.com\/forms\/|forms\.gle\/)/i.test(f.url || '')) err.push('meta.formulario.url debe ser un enlace https de Google Forms');
  if (f.entradaPais && !/^\d+$/.test(String(f.entradaPais))) err.push('meta.formulario.entradaPais debe ser solo números (o vacío)');
}
if (!Array.isArray(data.jurisdicciones) || data.jurisdicciones.length < 10) err.push('Faltan fichas');
for (const j of data.jurisdicciones || []) {
  const t = `${j.iso3} (${j.nombre})`;
  if (!/^[A-Z]{2,3}$/.test(j.iso3 || '')) { err.push(`${t}: código inválido`); continue; }
  if (vistos.has(j.iso3)) err.push(`${t}: código repetido`); vistos.add(j.iso3);
  if (!['verificado', 'en_revision', 'en_construccion'].includes(j.estado)) err.push(`${t}: estado inválido`);
  if (!GEN.includes(j.niveles?.general)) err.push(`${t}: nivel general debe ser ${GEN.join('/')}`);
  for (const k of ['medicinal', 'adulto', 'tenencia', 'cultivo']) if (!LV.includes(j.niveles?.[k])) err.push(`${t}: nivel ${k} debe ser ${LV.join('/')}`);
  for (const k of TXT) if (!String(j.textos?.[k] || '').trim()) err.push(`${t}: falta texto "${k}"`);
  if (!fecha(j.revisado)) err.push(`${t}: "revisado" debe ser AAAA-MM-DD`);
  else {
    if (new Date(j.revisado) > hoy) err.push(`${t}: fecha de revisión en el futuro`);
    const d = Math.floor((hoy - new Date(j.revisado)) / 864e5);
    if (d > 195) aviso.push(`${t}: revisión vencida (${d} días)`);
  }
  if (!url(j.fuente?.url)) err.push(`${t}: fuente principal sin URL válida`);
  for (const [c, arr] of Object.entries(j.fuentes || {})) for (const s of arr) if (!s.label || !url(s.url)) err.push(`${t}: fuente inválida en ${c}`);
  for (const e of j.podcast || []) if (!e.titulo || !url(e.url)) err.push(`${t}: episodio inválido (${e.titulo || 'sin título'})`);
}
const n = (e) => (data.jurisdicciones || []).filter((j) => j.estado === e).length;
console.log(`${data.jurisdicciones.length} fichas · ${n('verificado')} verificadas · ${n('en_revision')} en revisión`);
aviso.forEach((a) => console.log('AVISO  ' + a));
err.forEach((e) => console.log('ERROR  ' + e));
console.log(err.length ? `\n✖ ${err.length} error(es). Corrige antes de publicar.` : '\n✔ Datos válidos.');
process.exit(err.length ? 1 : 0);
