from PIL import Image
import glob

def remove_white_bg(image_path):
    print(f"Processing {image_path}...")
    img = Image.open(image_path).convert("RGBA")
    data = img.getdata()
    
    new_data = []
    for item in data:
        # Check if color is close to white
        if item[0] > 230 and item[1] > 230 and item[2] > 230:
            new_data.append((255, 255, 255, 0)) # Transparent
        else:
            new_data.append(item)
            
    img.putdata(new_data)
    img.save(image_path, "PNG")

for f in glob.glob(r"d:\web ai anime\otarecom\public\char_*.png"):
    remove_white_bg(f)

print("Done thresholding!")
