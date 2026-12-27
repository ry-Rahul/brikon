"""
Makes the room photos for the colour catalogue preview: one 640x480 WebP per shade in
public/colour-rooms/ named after the shade (e.g. living-room-sage-garden-wall.webp), by repainting the walls of a base room photo
in each shade from lib/colours.ts. Light and shadow from the photo are kept.

Run from the project root after adding or changing shades:
    python3 -m venv .venv && .venv/bin/pip install pillow numpy scipy
    .venv/bin/python scripts/generate-colour-rooms.py

The wall mask is tuned for public/services/interior-painting.webp. A different base photo
needs new wall/arch shapes below.
"""
import os, re
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.path.join(ROOT, "public", "services", "interior-painting.webp")
OUT = os.path.join(ROOT, "public", "colour-rooms")

im = Image.open(BASE).convert("RGB")
im = im.resize((960, round(im.height * 960 / im.width)), Image.LANCZOS)
a = np.asarray(im).astype(np.float32) / 255
h,w,_=a.shape
# How far each pixel's colour is from the original wall colour (sampled from plain wall spots)
pts = [(int(h * .25), int(w * .62)), (int(h * .3), int(w * .3)), (int(h * .2), int(w * .15))]
ref = np.median(np.concatenate([a[y-5:y+5, x-5:x+5].reshape(-1, 3) for y, x in pts]), 0)
n_ = a / (a.sum(-1, keepdims=True) + 1e-6)
dist = np.sqrt(((n_ - ref / ref.sum()) ** 2).sum(-1))

V=a.max(-1); S=(a.max(-1)-a.min(-1))/(a.max(-1)+1e-6)
from PIL import ImageDraw
# Where walls can be: everything above the skirting, minus the arch opening and its trim
poly=Image.new('L',(w,h),0); d=ImageDraw.Draw(poly)
d.polygon([(0,0),(w,0),(w,575),(0,575)],fill=255)
d.ellipse((247,123,461,338),fill=0); d.rectangle((247,230,461,600),fill=0)
area=np.asarray(poly)>0
cand=area&(dist<0.085)&(V>0.1)&(S>0.1)
lab,n=ndi.label(cand); sizes=ndi.sum(cand,lab,range(1,n+1))
md=ndi.mean(dist,lab,range(1,n+1))
# small pieces only count as wall under the two side tables (else they are cushions, vases...)
cx=np.array(ndi.center_of_mass(cand,lab,range(1,n+1)))
side=(cx[:,1]<100)|(cx[:,1]>860)
keep=1+np.where((sizes>4000)|((sizes>120)&(np.array(md)<0.05)&side))[0]
big=np.isin(lab,keep)
filled=ndi.binary_fill_holes(big); holes=filled&~big
hl,hn=ndi.label(holes); hs=ndi.sum(holes,hl,range(1,hn+1))
small=np.isin(hl,1+np.where(hs<400)[0])
mask=ndi.binary_opening(big|small,iterations=1)
# close thin seams at wall edges (next to the arch trim, corners)
mask|=ndi.binary_dilation(mask,iterations=3)&area&(dist<0.12)&(S>0.08)
m=Image.fromarray((mask*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
M=np.asarray(m).astype(np.float32)/255
# recolour keeping light and shadow
lin=lambda c: np.where(c<=0.04045,c/12.92,((c+0.055)/1.055)**2.4)
srgb=lambda c: np.where(c<=0.0031308,c*12.92,1.055*np.clip(c,0,None)**(1/2.4)-0.055)
L=(lin(a)*[0.2126,0.7152,0.0722]).sum(-1)
Lref=np.median(L[mask])
shade=np.clip(L/Lref,0,1.6)[...,None]
def paint(hexc):
    t=np.array([int(hexc[i:i+2],16) for i in (1,3,5)],np.float32)/255
    tl=lin(t)
    # soften highlights for very light colours so they don't blow out
    out=srgb(np.clip(tl*shade,0,1))
    res=a*(1-M[...,None])+out*M[...,None]
    img=Image.fromarray((np.clip(res,0,1)*255).round().astype(np.uint8))
    img=img.crop((0,70,960,790)).resize((640,480),Image.LANCZOS)
    return img

if __name__ == "__main__":
    src = open(os.path.join(ROOT, "lib", "colours.ts")).read()
    os.makedirs(OUT, exist_ok=True)
    count = 0
    for m in re.finditer(r'family\("([^"]+)",.*?,\s*(\d+),\s*\[(.*?)\n  \]\)', src, re.S):
        base = int(m.group(2))
        for i, (name, hexc) in enumerate(re.findall(r'\["([^"]+)",\s*"(#[0-9a-fA-F]{6})"', m.group(3))):
            paint(hexc).save(os.path.join(OUT, "living-room-" + re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-") + "-wall.webp"), "WEBP", quality=80, method=6)
            count += 1
    print(f"Saved {count} room photos to public/colour-rooms/")
