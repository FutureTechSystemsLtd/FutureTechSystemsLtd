#!/bin/bash
# convert-images-to-webp.sh
# Converts all PNG/JPG/JPEG images to WebP (same folder, same name)

find "$(pwd)" -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' \) | while read -r file; do
    output="${file%.*}.webp"
    if [ -f "$output" ]; then
        echo "Skipping (already exists): $output"
        continue
    fi
    echo "Converting: $file → $output"
    magick "$file" -quality 90 "$output"
done

echo "✅ Conversion complete!"
