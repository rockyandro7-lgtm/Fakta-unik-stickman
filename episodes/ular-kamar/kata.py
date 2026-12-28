"""Waktu kata mentah (Scribe) -> scribe_raw.json dengan kata persis seperti script.json (angka dan HP digabung menurut urutan). Jalankan dari folder episode."""
import json, re
raw = json.load(open('audio/words_scribe.json')); raw = raw.get('words', raw) if isinstance(raw, dict) else raw
raw = [w for w in raw if w.get('type', 'word') == 'word']; N = lambda s: re.sub(r'[^\w]', '', s.lower())
EJA = {'2': 'dua', '2024': 'dua ribu dua puluh empat', '130': 'seratus tiga puluh', '156': 'seratus lima puluh enam', 'hp': 'hape', 'hpnya': 'hapenya'}
out, k, L = [], 0, json.load(open('script.json')); firsts = []
for l in L:
    firsts.append(k)
    for w in l.split():
        e = EJA.get(N(w), N(w)).split(); g = raw[k:k + len(e)]; assert [N(x['text']) for x in g] == e, (w, [x['text'] for x in g], k)
        out.append(dict(text=w, type='word', start=g[0]['start'], end=g[-1]['end'])); k += len(e)
assert k == len(raw); json.dump({'words': out}, open('scribe_raw.json', 'w'), ensure_ascii=False)
j = lambda i: round((raw[firsts[i] - 1]['end'] + raw[firsts[i]]['start']) / 2, 2)   # jeda sebelum kalimat i
if __name__ == '__main__':
    print(','.join(f'{j(i)}={d}' for i, d in {5: .75, 13: .6, 14: .8, 20: .8, 28: .85, 34: .85, 41: .9, 42: .8, 43: .6, 45: .7, 46: .8, 49: .8, 53: .6, 56: 1.0, 58: .9}.items()))
