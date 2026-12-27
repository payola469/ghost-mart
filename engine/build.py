"""python3 build.py check|sheet|render|script ตอน...   (ต้องมี Playwright และ ffmpeg)"""
import os, sys, re, json, base64, subprocess
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(H)
from playwright.sync_api import sync_playwright
def dur(vo):
    n = len(re.sub('[\u0e31\u0e34-\u0e3a\u0e47-\u0e4e ]', '', vo)); return round(max(3.4, n / 11.5 + .5), 1)
CSS = ''.join(f"@font-face{{font-family:P;font-weight:{w};src:url(fonts/prompt-{s}-{w}-normal.woff2);unicode-range:{r}}}" for w in (500, 700, 800) for s, r in (("thai", "U+0E00-0E7F,U+200C-200D,U+25CC"), ("latin", "U+0000-02FF,U+2000-206F")))
js = lambda *f: re.sub(r'=(#?[\w.\-]+)/>', r'="\1"/>', ''.join(open(x).read() + '\n' for x in f))
m = sys.argv[1]
with sync_playwright() as p:
    g = p.chromium.launch().new_page(viewport=dict(width=1080, height=1920)); g.on('pageerror', lambda e: print('JS', e)); cdp = g.context.new_cdp_session(g)
    for n in map(int, sys.argv[2:]):
        d = f'{R}/{n:02d}'; f = f'{H}/.tmp{n}_{os.getpid()}.html'
        open(f, 'w').write(f'<!doctype html><meta charset=utf-8><style>{CSS}*{{margin:0}}body{{width:1080px;height:1920px;overflow:hidden}}</style><svg id=s width=1080 height=1920 viewBox="0 0 1080 1920" stroke-linecap=round stroke-linejoin=round style="display:block"></svg><script>{js(H+"/base.js", H+"/cast.js", H+"/stage.js", H+"/props.js", H+"/guests.js", H+"/kit.js")};var EP=(()=>{{{js(d+"/episode.js")};return EP}})()</script>')
        g.goto('file://' + f); g.evaluate('Promise.all([...document.fonts].map(f=>f.load()))')
        E = g.evaluate('({n:EP.n,file:EP.file,title:EP.title,cap:EP.cap,tags:EP.tags,src:EP.src,note:EP.note||"",vo:EP.scenes.map(s=>s.vo)})'); D = [dur(v) for v in E['vo']]; g.evaluate(f'window.DUR={D};setup()')
        T = [round(sum(D[:i]), 1) for i in range(len(D) + 1)]; print(n, 'รวม', T[-1], D)
        if m in ('check', 'sheet'):
            seen = set()
            for i in range(int(T[-1] * 5)):
                for x in g.evaluate(f'check({i / 5})'):
                    k = re.sub(r'[\d,.-]+$', '', x)
                    if k not in seen: seen.add(k); print(round(i / 5, 1), x)
        if m == 'sheet':
            for i in range(len(D)):
                for j, u in enumerate((.12, .5, .8, .97)): g.evaluate(f'draw({T[i] + D[i] * u})'); g.screenshot(path=f'/tmp/g{n}_{i}{j}.jpg', type='jpeg', quality=88)
        if m == 'render':
            o = f'{d}/{E["file"]}.mp4'; tmp = o[:-4] + '.part.mp4'
            ff = subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 20 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart {tmp}'.split(), stdin=subprocess.PIPE)
            for i in range(round(T[-1] * 30)): g.evaluate(f'draw({i / 30})'); ff.stdin.write(base64.b64decode(cdp.send('Page.captureScreenshot', dict(format='jpeg', quality=92))['data']))
            ff.stdin.close(); assert ff.wait() == 0; os.replace(tmp, o)
        if m == 'script':
            rows = ''.join(f'| {T[i]:g}–{T[i + 1]:g} | {v} |\n' for i, v in enumerate(E['vo'])); src = ''.join(f'- [{a}]({b})\n' for a, b in E['src']) or 'เป็นความรู้ทั่วไป ยังไม่ได้ค้นแหล่งอ้างอิงมายืนยัน\n'
            open(d + '/script.md', 'w').write(f'# ตอน {n}: {E["title"]}\n\nความยาว {T[-1]:g} วินาที · [วิดีโอ]({E["file"]}.mp4)\n\n## บทพากย์\n\n| เวลา (วิ) | บทพากย์ |\n|---|---|\n{rows}\n## แคปชัน\n\n{E["cap"]}\n\nมินิมาร์ตตีสาม ตอน {n}: {E["title"]}\n\n## แฮชแท็ก\n\n{E["tags"]}\n\n## ที่มา\n\n{src}')
            if E['note']: open(d + '/notes.md', 'w').write(f'# โน้ตตอน {n}: {E["title"]}\n\nข้อมูลไว้รู้กันเอง\n\n' + E['note'] + '\n')
        os.remove(f)
