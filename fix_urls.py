import re
import os

filepath = "web/templates/base.html"
with open(filepath, "r") as f:
    content = f.read()

# Find all {% url 'something' ... %}
# We'll use a regex that matches the whole tag
pattern = r"{%\s*url\s+['\"]([^'\"]+)['\"][^%]*%}"

def replace_url(match):
    url_target = match.group(1)
    if url_target.startswith("virtual_lab"):
        return match.group(0) # Keep virtual lab urls
    return "#"

new_content = re.sub(pattern, replace_url, content)

with open(filepath, "w") as f:
    f.write(new_content)
print("Replaced broken urls in base.html")
