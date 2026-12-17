"""Install the user's original intro APNG/animated image as a repeating frame sequence."""
import argparse,json
from pathlib import Path
from PIL import Image,ImageSequence
p=argparse.ArgumentParser(description=__doc__);p.add_argument('source',type=Path);a=p.parse_args()
root=Path(__file__).resolve().parents[1];im=Image.open(a.source);n=getattr(im,'n_frames',1)
if n<2: raise SystemExit('애니메이션 프레임이 1장뿐입니다. 미리보기에서 여러 프레임이 보이는 원본 PNG를 선택하세요.')
folder=root/'assets'/'intro-frames';folder.mkdir(parents=True,exist_ok=True);frames=[]
for i,frame in enumerate(ImageSequence.Iterator(im)):
 if i==0 and im.info.get('default_image'):continue
 duration=max(30,round(frame.info.get('duration',150) or 150));f=frame.convert('RGBA');f.thumbnail((900,900),Image.Resampling.LANCZOS);name=f'frame-{i:03}.webp';f.save(folder/name,lossless=True,method=6);frames.append({'src':f'assets/intro-frames/{name}','duration':duration})
(root/'intro-frames.js').write_text('window.YARINI_INTRO_FRAMES='+json.dumps(frames,ensure_ascii=False)+';\n',encoding='utf-8')
print(f'{len(frames)}개 원본 프레임 적용 완료. GitHub에 assets/intro-frames와 intro-frames.js를 올리세요.')
