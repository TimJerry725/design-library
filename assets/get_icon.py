import json
import os

def get_icon(category, name):
    """
    Helper to fetch Font Awesome icon name from the design system catalog.
    """
    base_path = os.path.dirname(__file__)
    json_path = os.path.join(base_path, 'icons.json')
    
    try:
        with open(json_path, 'r') as f:
            icons = json.load(f)
            return icons.get(category, {}).get(name, "question-circle")
    except Exception:
        return "question-circle"

if __name__ == "__main__":
    # Example usage
    print(get_icon("actions", "add"))
