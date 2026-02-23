filepath = "web/templates/base.html"
with open(filepath, "r") as f:
    lines = f.readlines()

new_lines = []
skip = False
for line in lines:
    if '<header class="w-full bg-teal-600 dark:bg-teal-800' in line:
        skip = True
    if skip and '</header>' in line:
        skip = False
        continue
    
    if not skip:
        new_lines.append(line)

with open(filepath, "w") as f:
    f.writelines(new_lines)
print("Removed large block.")
