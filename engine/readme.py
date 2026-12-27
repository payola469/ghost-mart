"""สร้างสารบัญใน README ใหม่"""
import re,glob,os,subprocess
G={1: 'ผีที่คุ้นเคย', 7: 'ผีต่างแดน', 12: 'โยไค', 17: 'เบื้องหลังตำนาน', 21: 'ไทยและเพื่อนบ้านในเอเชีย', 30: 'โยไคชุดสอง', 36: 'ตำนานรอบโลก', 42: 'ไทยและเพื่อนบ้านในเอเชีย ชุดสอง', 50: 'โยไคชุดสาม', 55: 'ตำนานรอบโลก ชุดสอง', 62: 'ไทยและเพื่อนบ้านในเอเชีย ชุดสาม', 70: 'โยไคชุดสี่', 76: 'ตำนานรอบโลก ชุดสาม'}
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
r='';n=0
for i in range(1,82):
    d=f'{R}/{i:02d}'
    e=open(d+'/episode.js').read();t=(re.search(r"title:'([^']+)'",e) or re.search(r"E_\(\d+,'([^']+)'",e)).group(1)
    if i in G:r+=f'| | **{G[i]}** | | | |\n'
    v=f'{d}/ghost-{i:02d}.mp4'
    if os.path.exists(v) and os.path.exists(d+'/script.md'):
        s=re.search(r'ความยาว ([\d.]+)',open(d+'/script.md').read()).group(1);n+=1
        r+=f'| {i} | {t} | {float(s):.0f} วิ | [ดูคลิป]({i:02d}/ghost-{i:02d}.mp4) | [บท]({i:02d}/script.md) · [โน้ต]({i:02d}/notes.md) |\n'
    else:r+=f'| {i} | {t} | กำลังทำ | | |\n'
p=R+'/README.md';s=open(p).read()
a=s.index('## สารบัญ');b=s.index('## ตัวละคร')
s=s[:a]+f'## สารบัญ\n\nเสร็จแล้ว {n} ตอน โน้ตบอกว่าเป็นผีชาติไหนและคล้ายกับผีชาติใด ส่วนที่เทียบกับชาติอื่นไม่ได้พูดในคลิป ยกเว้นตอน 1\n\n| ตอน | เรื่อง | ยาว | วิดีโอ | บทพากย์ แคปชัน แฮชแท็ก |\n|---|---|---|---|---|\n{r}\n'+s[b:]
open(p,'w').write(s);print(n)
