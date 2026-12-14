// თამაშების სურათები ბილდის დროს მოდის itch.io-დან და Steam-დან.
// itch.io-ზე ან Steam-ზე სურათს თუ შეცვლი, საიტზეც შეიცვლება შემდეგ ბილდზე
// (deploy.yml ყოველდღე ავტომატურად ააწყობს). თუ წყარო არ პასუხობს,
// რჩება public/img-ის ლოკალური სურათი.
import { games } from './data.js';

const UA = { 'User-Agent': 'Mozilla/5.0 (antigamingstudio.ge site build)' };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, type = 'text') {
  for (let i = 0; i < 6; i++) {
    try {
      const res = await fetch(url, { headers: UA });
      if (res.status === 429) { await wait(5000 * (i + 1)); continue; }
      if (!res.ok) return null;
      return type === 'json' ? await res.json() : await res.text();
    } catch {
      await wait(1000);
    }
  }
  return null;
}

const unescape = (s) => s.replace(/&amp;/g, '&');

async function fromItch(href) {
  const data = await get(href + '/data.json', 'json');
  await wait(1500);
  const html = await get(href);
  await wait(1500);
  let shots = [];
  if (html) {
    const list = html.split('class="screenshot_list"')[1]?.split('</div>')[0] ?? '';
    shots = [...list.matchAll(/href="(https:\/\/img\.itch\.zone\/[^"]+)"/g)].map((m) => unescape(m[1]));
  }
  if (!shots.length && data?.screenshots) shots = data.screenshots;
  return { cover: data?.cover_image ?? null, shots };
}

async function fromSteam(appid) {
  const res = await get(`https://store.steampowered.com/api/appdetails?appids=${appid}&l=english`, 'json');
  const d = res?.[appid]?.success ? res[appid].data : null;
  if (!d) return { cover: null, shots: [] };
  return { cover: d.header_image ?? null, shots: (d.screenshots ?? []).map((s) => s.path_full) };
}

let cache;
async function load() {
  const out = {};
  for (const g of games) {
    let m = { cover: null, shots: [] };
    try {
      const steam = g.href.match(/store\.steampowered\.com\/app\/(\d+)/);
      if (steam) m = await fromSteam(steam[1]);
      else if (g.href.includes('itch.io')) m = await fromItch(g.href.replace(/\/$/, ''));
    } catch {}
    out[g.slug] = { cover: m.cover, shots: m.shots, live: Boolean(m.cover || m.shots.length) };
  }
  const miss = Object.entries(out).filter(([, x]) => !x.live).map(([k]) => k);
  if (miss.length) console.warn('[media] no live images (local fallback):', miss.join(', '));
  const ok = Object.values(out).filter((x) => x.live).length;
  console.log(`[media] live images for ${ok}/${games.length} games`);
  return out;
}

// { cover, shots[] } თითო თამაშზე; cover ცარიელია, თუ წყარო მიუწვდომელია.
export async function media(slug) {
  cache ??= load();
  const all = await cache;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const g = games.find((x) => x.slug === slug);
  const m = all[slug] ?? { cover: null, shots: [] };
  const cover = m.cover ?? base + g.img;
  // დიდი სურათი: itch-ის ქავერი, თუ ორიგინალ ზომაშია, თორემ პირველი სქრინშოტი.
  const big = m.cover && !/\/\d+x\d+/.test(m.cover) ? m.cover : m.shots[0] ?? cover;
  return { cover, big, shots: m.shots };
}
