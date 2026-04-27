import os
import re

logos_dir = "/Users/tim/Desktop/Iris Suite Projects/design-library/assets/Logos"
data = {}

# Product normalization map
norm = {
    "iris central": "Iris Central",
    "iris connect": "Iris Connect",
    "iris energy": "Iris Energy",
    "iris fleet": "Iris Fleet",
    "iris network": "Iris Network",
    "iris r-one": "Iris R-one",
    "iris sense": "Iris Sense",
    "iris steam-a": "Iris Steam-A",
    "iris-steam-a": "Iris Steam-A"
}

for filename in os.listdir(logos_dir):
    if not filename.endswith(".svg"):
        continue
        
    # Extract product name
    base = filename.split(" - ")[0].split("- White")[0].split("- Dark")[0].split("- dark")[0].strip()
    if "Iris-Steam-A" in filename:
        base = "Iris Steam-A"
        
    p_name = norm.get(base.lower(), base)
    
    if p_name not in data:
        data[p_name] = {"Dark Theme (White Logo)": None, "Light Theme (Dark Logo)": None}
    
    theme = "Light Theme (Dark Logo)"
    if "White" in filename or "Dark-Mode" in filename: # User said "White is Dark theme"
        theme = "Dark Theme (White Logo)"
    elif "Dark" in filename and "Gradient" in filename: # "Dark is light theme"
        theme = "Light Theme (Dark Logo)"
    elif "Light-Mode" in filename:
        theme = "Light Theme (Dark Logo)"
        
    filepath = os.path.join(logos_dir, filename)
    with open(filepath, "r") as f:
        content = f.read()
        colors = re.findall(r'stop-color="(#[0-9a-fA-F]{6})"', content)
        if colors:
            data[p_name][theme] = colors

for p_name, themes in sorted(data.items()):
    print(f"## {p_name}")
    for theme, colors in themes.items():
        if colors:
            print(f"### {theme}")
            print(f"- Primary: {colors[0]}")
            if len(colors) > 1: print(f"- Secondary: {colors[1]}")
            if len(colors) > 2: print(f"- Tertiary: {colors[2]}")
    print("\n---\n")
