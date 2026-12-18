from PIL import Image
import os

inputDir = os.getcwd() 
outputDir = "converted"

os.makedirs(outputDir, exist_ok=True)

TARGET_WIDTH = 960
TARGET_HEIGHT = 540 

for filename in os.listdir(inputDir):
    if not filename.lower().endswith((".png", ".jpg", ".jpeg")):
        continue

    imgPath = os.path.join(inputDir, filename)
    img = Image.open(imgPath).convert("RGBA")

    width, height = img.size

    scale = min(TARGET_WIDTH / width, TARGET_HEIGHT / height)
    newWidth = int(width * scale)
    newHeight = int(height * scale)

    img = img.resize((newWidth, newHeight), Image.LANCZOS)

    result = Image.new("RGBA", (TARGET_WIDTH, TARGET_HEIGHT), (0, 0, 0, 0))

    x = (TARGET_WIDTH - newWidth) // 2
    y = (TARGET_HEIGHT - newHeight) // 2

    result.paste(img, (x, y), img)

    out_path = os.path.join(outputDir, os.path.splitext(filename)[0] + ".png")
    result.save(out_path)

print("Done")