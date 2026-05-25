from PIL import Image, ImageDraw
import glob

def remove_white_bg(image_path):
    print(f"Processing {image_path}...")
    img = Image.open(image_path).convert("RGBA")
    rgb_img = img.convert("RGB")
    
    target_color = (255, 0, 255)
    
    # Flood fill from the 4 corners
    ImageDraw.floodfill(rgb_img, (0, 0), target_color, thresh=30)
    ImageDraw.floodfill(rgb_img, (img.width-1, 0), target_color, thresh=30)
    ImageDraw.floodfill(rgb_img, (0, img.height-1), target_color, thresh=30)
    ImageDraw.floodfill(rgb_img, (img.width-1, img.height-1), target_color, thresh=30)
    
    data = img.getdata()
    rgb_data = rgb_img.getdata()
    
    new_data = []
    for i in range(len(data)):
        if rgb_data[i] == target_color:
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(data[i])
            
    img.putdata(new_data)
    img.save(image_path, "PNG")

for f in glob.glob(r"d:\web ai anime\otarecom\public\char_*.png"):
    remove_white_bg(f)

print("Done!")
