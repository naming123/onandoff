"""PPTX → PDF via LibreOffice UNO, turning off Asian/Latin auto spacing (ParaIsCharacterDistance)
so Korean text keeps the spacing written in the slide (no extra gaps around digits and punctuation).
Usage: python3 topdf.py in.pptx out.pdf"""
import os, sys, time, subprocess, tempfile, pathlib
sys.path.insert(0, "/mnt/skills/public/pptx/scripts")
from office.soffice import get_soffice_env
import uno
from com.sun.star.beans import PropertyValue

src, dst = map(os.path.abspath, sys.argv[1:3])
port = 2087
prof = tempfile.mkdtemp(prefix="lo_prof_")
proc = subprocess.Popen(["soffice", f"-env:UserInstallation={pathlib.Path(prof).as_uri()}", "--headless", "--invisible", "--norestore",
                         f"--accept=socket,host=127.0.0.1,port={port};urp;"], env=get_soffice_env(), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

def P(n, v):
    p = PropertyValue(); p.Name = n; p.Value = v; return p

ctx = None
local = uno.getComponentContext()
resolver = local.ServiceManager.createInstanceWithContext("com.sun.star.bridge.UnoUrlResolver", local)
for _ in range(60):
    try:
        ctx = resolver.resolve(f"uno:socket,host=127.0.0.1,port={port};urp;StarOffice.ComponentContext"); break
    except Exception:
        time.sleep(0.5)
if ctx is None:
    proc.kill(); sys.exit("cannot connect to soffice")
desktop = ctx.ServiceManager.createInstanceWithContext("com.sun.star.frame.Desktop", ctx)
doc = desktop.loadComponentFromURL(uno.systemPathToFileUrl(src), "_blank", 0, (P("Hidden", True),))

def fix_text(obj):
    try:
        en = obj.getText().createEnumeration() if hasattr(obj, "getText") else obj.createEnumeration()
    except Exception:
        return 0
    n = 0
    while en.hasMoreElements():
        para = en.nextElement()
        try:
            if para.getPropertySetInfo().hasPropertyByName("ParaIsCharacterDistance"):
                para.setPropertyValue("ParaIsCharacterDistance", False); n += 1
        except Exception:
            pass
    return n

def walk(shape):
    n = 0
    t = shape.getShapeType()
    if t == "com.sun.star.drawing.GroupShape":
        for i in range(shape.getCount()):
            n += walk(shape.getByIndex(i))
        return n
    if t == "com.sun.star.drawing.TableShape":
        model = shape.getPropertyValue("Model")
        for r in range(model.getRows().getCount()):
            for c in range(model.getColumns().getCount()):
                n += fix_text(model.getCellByPosition(c, r))
        return n
    if hasattr(shape, "getText"):
        n += fix_text(shape)
    return n

total = 0
pages = doc.getDrawPages()
for i in range(pages.getCount()):
    pg = pages.getByIndex(i)
    for j in range(pg.getCount()):
        total += walk(pg.getByIndex(j))
doc.storeToURL(uno.systemPathToFileUrl(dst), (P("FilterName", "impress_pdf_Export"),))
doc.close(True)
try:
    desktop.terminate()
except Exception:
    pass
time.sleep(1); proc.kill()
print("paragraphs fixed:", total, "->", dst)
