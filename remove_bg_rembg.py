import glob
from rembg import remove
from PIL import Image
import os

for img_path in glob.glob(r"d:\web ai anime\otarecom\public\char_*.png"):
    print(f"Processing {img_path}...")
    try:
        input_image = Image.open(img_path)
        output_image = remove(input_image)
        output_image.save(img_path)
        print(f"Successfully processed {img_path}")
    except Exception as e:
        print(f"Error processing {img_path}: {e}")

print("Background removal complete!")
