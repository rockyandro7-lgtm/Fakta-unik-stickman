# cek_nama.py <episode>: cari nama global yang dideklarasikan di lebih dari satu berkas yang dimuat index.html (penyebab "already been declared" atau aset tertimpa diam-diam).
import re,sys,os,collections
w=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../../episodes',sys.argv[1],'web',''); h=open(w+'index.html',encoding='utf8').read(); D=collections.defaultdict(list)
for f in re.findall(r'src="([\w.]+\.js)"',h):
    for l in open(w+f,encoding='utf8'):
        m=re.match(r'(function|const|let|var|class)\s+(.*)',l)
        if not m: continue
        if m[1]=='function': D[re.match(r'\w+',m[2])[0]].append(f)
        else:
            d=0; s=''
            for ch in m[2]:
                if ch in '([{': d+=1
                if d==0: s+=ch
                if ch in ')]}': d-=1
            for n in re.findall(r'(?:^|,)\s*(\w+)\s*(?==[^=>])',s): D[n].append(f)
print({k:v for k,v in D.items() if len(v)>1} or 'tidak ada nama ganda')
