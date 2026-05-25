import glob
import os
from PIL import Image

def remove_bg_floodfill(image_path, output_path):
    print(f"Processing {image_path}...")
    img = Image.open(image_path).convert("RGBA")
    
    # Do a flood fill from the corner to find all background pixels
    # We use a set to keep track of visited pixels
    width, height = img.size
    pixels = img.load()
    
    # Background color is white (or very close to it)
    # We'll consider pixels with RGB > 240 as white background
    
    visited = set()
    queue = [(0, 0), (width-1, 0), (0, height-1), (width-1, height-1)]
    
    for start_node in queue:
        if start_node not in visited:
            if pixels[start_node[0], start_node[1]][0] > 240:
                q = [start_node]
                while q:
                    x, y = q.pop(0)
                    if (x, y) in visited:
                        continue
                    visited.add((x, y))
                    
                    r, g, b, a = pixels[x, y]
                    if r > 240 and g > 240 and b > 240:
                        pixels[x, y] = (255, 255, 255, 0) # Make transparent
                        
                        # Add neighbors
                        if x > 0: q.append((x-1, y))
                        if x < width - 1: q.append((x+1, y))
                        if y > 0: q.append((x, y-1))
                        if y < height - 1: q.append((x, y+1))

    # To soften edges (optional, simple anti-aliasing)
    # Just save for now to see if the crop is fixed
    img.save(output_path)
    print(f"Saved {output_path}")

input_dir = r"C:\Users\Asus\.gemini\antigravity\brain\1634e9a7-4685-4584-860c-93b9b1ae137a"
output_dir = r"d:\web ai anime\otarecom\public"

# Mapping from original names to public names
mappings = {
    "char_frieren_1779558139241.png": "char_frieren.png",
    "char_edward_1779558156236.png": "char_edward.png",
    "char_okabe_1779558171166.png": "char_okabe.png",
    "char_gintoki_1779558197267.png": "char_gintoki.png",
    "char_eren_1779558213666.png": "char_eren.png",
    "char_gon_1779558243362.png": "char_gon.png",
    "char_ichigo_1779558273541.png": "char_ichigo.png",
    "char_luffy_1779558288068.png": "char_luffy.png",
}

for orig, dest in mappings.items():
    in_path = os.path.join(input_dir, orig)
    out_path = os.path.join(output_dir, dest)
    if os.path.exists(in_path):
        remove_bg_floodfill(in_path, out_path)
    else:
        print(f"Missing {in_path}")
