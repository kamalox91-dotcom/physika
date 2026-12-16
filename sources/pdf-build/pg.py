import sys,pypdfium2 as p,pdfplumber
f=sys.argv[1];out=sys.argv[2]
d=p.PdfDocument(f)
for i in range(len(d)): d[i].render(scale=1.3).to_pil().save(f'{out}-p{i+1}.png')
with pdfplumber.open(f) as pdf:
    for i,pg in enumerate(pdf.pages):
        ws=[w for w in pg.extract_words() if w['bottom']<pg.height-36]
        mb=max(w['bottom'] for w in ws)
        print(i+1,'fill',round((mb-28)/(pg.height-42.5-28),3))
