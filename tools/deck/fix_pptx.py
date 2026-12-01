"""pptxgenjs가 한 문단 안의 run마다 <a:pPr>를 넣는 문제를 고친다 (스키마 위반, PowerPoint 복구 경고, LibreOffice에서 글머리표 사라짐).
각 <a:p>에서 첫 번째 pPr만 남겨 문단 맨 앞으로 옮긴다. 사용: python3 fix_pptx.py file.pptx"""
import re, sys, zipfile, shutil, tempfile, os

PPR = re.compile(r'<a:pPr\b[^>]*/>|<a:pPr\b[^>]*>.*?</a:pPr>', re.S)
PARA = re.compile(r'<a:p>(.*?)</a:p>', re.S)

def fix_para(m):
    body = m.group(1)
    found = PPR.findall(body)
    if len(found) <= 1 and (not found or body.startswith(found[0])):
        return m.group(0)
    body2 = PPR.sub('', body)
    return '<a:p>' + found[0] + body2 + '</a:p>'

def main(path):
    tmp = tempfile.mktemp(suffix='.pptx')
    n = 0
    with zipfile.ZipFile(path) as zi, zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as zo:
        for it in zi.infolist():
            data = zi.read(it.filename)
            if it.filename.startswith('ppt/slides/slide') and it.filename.endswith('.xml'):
                x = data.decode('utf-8')
                y = PARA.sub(fix_para, x)
                if y != x:
                    n += 1
                data = y.encode('utf-8')
            zo.writestr(it, data)
    shutil.move(tmp, path)
    print('fixed slides:', n)

if __name__ == '__main__':
    main(sys.argv[1])
