# Draws the app icon (stylised quad drone) and writes png, ico and icns.
import math
from PIL import Image, ImageDraw, ImageFilter
S=2048
img=Image.new('RGBA',(S,S),(0,0,0,0))
bg=Image.new('RGBA',(S,S))
d=ImageDraw.Draw(bg)
for y in range(S):
    t=y/S; c=(int(8+18*t),int(22+20*(1-t)),int(44+16*(1-t)),255); d.line([(0,y),(S,y)],fill=c)
mask=Image.new('L',(S,S),0); ImageDraw.Draw(mask).rounded_rectangle([90,90,S-90,S-90],radius=420,fill=255)
img.paste(bg,(0,0),mask)
glow=Image.new('RGBA',(S,S),(0,0,0,0)); g=ImageDraw.Draw(glow)
cx=cy=S//2
g.ellipse([cx-700,cy-700,cx+700,cy+700],outline=(95,227,255,120),width=40)
glow=glow.filter(ImageFilter.GaussianBlur(40)); img=Image.alpha_composite(img,glow)
d=ImageDraw.Draw(img)
d.ellipse([cx-700,cy-700,cx+700,cy+700],outline=(95,227,255,255),width=22)
arm=470
for k in range(4):
    a=math.pi/4+k*math.pi/2; x=cx+math.cos(a)*arm; y=cy+math.sin(a)*arm
    d.line([(cx,cy),(x,y)],fill=(26,31,38,255),width=90)
    ov=Image.new('RGBA',(S,S),(0,0,0,0));ImageDraw.Draw(ov).ellipse([x-250,y-250,x+250,y+250],fill=(160,220,255,55));img=Image.alpha_composite(img,ov);d=ImageDraw.Draw(img)
    d.ellipse([x-250,y-250,x+250,y+250],outline=(223,246,255,255),width=26)
    d.ellipse([x-55,y-55,x+55,y+55],fill=(26,31,38,255))
    b=k*0.6; d.line([(x-math.cos(b)*230,y-math.sin(b)*230),(x+math.cos(b)*230,y+math.sin(b)*230)],fill=(223,246,255,230),width=36)
d.ellipse([cx-300,cy-190,cx+300,cy+190],fill=(43,212,255,255))
d.ellipse([cx-80,cy-120,cx+200,cy+120],fill=(10,20,32,255))
d.polygon([(cx+300,cy),(cx+430,cy-60),(cx+430,cy+60)],fill=(255,84,112,255))
img=img.resize((1024,1024),Image.LANCZOS)
img.save('build/icon.png')
img.save('build/icon.ico',sizes=[(16,16),(24,24),(32,32),(48,48),(64,64),(128,128),(256,256)])
img.save('build/icon.icns')
print('icon ok')
