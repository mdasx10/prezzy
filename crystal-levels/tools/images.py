"""Crops the Smithsonian photographs (media/img) from the originals in SRC."""
import sys
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
src = sys.argv[1]
def go(name, out, box, width):
    im = Image.open(f'{src}/NMNH-{name}.jpg').convert('RGB'); W, H = im.size
    im = im.crop([int(box[0] * W), int(box[1] * H), int(box[2] * W), int(box[3] * H)])
    im.resize((width, round(im.size[1] * width / im.size[0])), Image.LANCZOS).save(f'../media/img/{out}.jpg', quality=88); print(out, im.size)
go('95-40475', 'ruby', (.02, .04, .98, .97), 1300)
go('502021', 'emerald', (.02, .04, .97, .99), 1300)
go('502039', 'emerald-glow', (.03, .02, .80, .99), 1500)
