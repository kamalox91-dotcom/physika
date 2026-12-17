import sys,io
from pypdf import PdfReader,PdfWriter
from reportlab.pdfgen import canvas
f=sys.argv[1];rd=PdfReader(f);w=PdfWriter()
for pg in rd.pages:
    W=float(pg.mediabox.width);H=float(pg.mediabox.height)
    b=io.BytesIO();c=canvas.Canvas(b,pagesize=(W,H))
    c.setStrokeColorRGB(.184,.373,.816);c.setLineWidth(1.6);c.roundRect(24,40,W-48,H-24-40,6)
    c.setStrokeColorRGB(.94,.706,.3);c.setLineWidth(.7);c.setDash(2.5,2);c.roundRect(29,45,W-58,H-24-40-10,5)
    c.save();b.seek(0);ov=PdfReader(b).pages[0];pg.merge_page(ov);w.add_page(pg)
w.write(f)
