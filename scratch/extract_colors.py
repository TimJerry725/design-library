import os
import re

logos_dir = "/Users/tim/Desktop/Iris Suite Projects/design-library/assets/Logos"
results = {}

for filename in os.listdir(logos_dir):
    if filename.endswith(".svg"):
        # Match product name
        match = re.match(r"(Iris [^-&]+|Iris-Steam-A)", filename, re.IGNORECASE)
        if not match:
            continue
            
        product_name = match.group(1).strip()
        if product_name.lower() == "iris-steam-a":
             product_name = "Iris Steam-A"
        
        if product_name not in results:
            results[product_name] = []
            
        filepath = os.path.join(logos_dir, filename)
        with open(filepath, "r") as f:
            content = f.read()
            # Find all stop-color hex values
            colors = re.findall(r'stop-color="(#[0-9a-fA-F]{6})"', content)
            if colors:
                # We only need one set of colors per product (they should be the same in both dark/light versions)
                if not results[product_name]:
                    results[product_name] = colors

for product, colors in sorted(results.items()):
    if colors:
        print(f"### {product}")
        print(f"- Primary: {colors[0]}")
        if len(colors) > 1:
            print(f"- Secondary: {colors[1]}")
        if len(colors) > 2:
            print(f"- Tertiary: {colors[2]}")
        print()
