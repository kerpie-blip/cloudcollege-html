#!/bin/bash
# Download all images from cloudcollege.co homepage
# Run this script from the html-build directory

mkdir -p images

# Logo/Nav images
curl -sL "https://framerusercontent.com/images/wRKFnTvFMSA0eqNlVUM79uWw8.png" -o images/logo-light.png
curl -sL "https://framerusercontent.com/images/o5aflGTdUIhj9qKQAjRPURlY4o.png" -o images/logo-dark.png

# Hero section images
curl -sL "https://framerusercontent.com/images/E5eIz3DYMqaie7cwE9qz8GLZXUQ.jpg" -o images/hero-bg.jpg
curl -sL "https://framerusercontent.com/images/rwb3ZNPgAfwAev5TRvW858kio.webp" -o images/hero-portrait.webp

# Background/texture images
curl -sL "https://framerusercontent.com/images/lk7XLyksTxJPYh4xoK9lcBNLiQ.webp" -o images/bg-image.webp

# Section content images (graduation caps, students, etc.)
curl -sL "https://framerusercontent.com/images/RbVbtlFjoqL3WHAkNQW8jhSeN9s.webp" -o images/cap-1.webp
curl -sL "https://framerusercontent.com/images/n0CP3qlC2vrEyKVs1MHbi44.webp" -o images/cap-2.webp
curl -sL "https://framerusercontent.com/images/rDXBAqi1qsacPc9bIyk8FB8O8.webp" -o images/cap-3.webp
curl -sL "https://framerusercontent.com/images/dh0U0Kb4eVpLtaTOeDWRVh25g.webp" -o images/photo-small-1.webp
curl -sL "https://framerusercontent.com/images/CaWE3FupHBNdQnGJCFmakjb44qU.webp" -o images/photo-small-2.webp

# Decorative vectors
curl -sL "https://framerusercontent.com/images/CN3tCpmNPVa8IQRuL5DXPTBTeY.png" -o images/vector-decoration.png

# Eiffel tower / illustration
curl -sL "https://framerusercontent.com/images/cdMQtsdbdBZTb9GG3ZJfdyGhzaE.webp" -o images/eiffel-illustration.webp

# More content images
curl -sL "https://framerusercontent.com/images/RpIOlrN3tPhqtfM2uA2HaChUJ0.webp" -o images/content-photo-1.webp
curl -sL "https://framerusercontent.com/images/qCl38tKQPH3VidMl7BcVBost1ME.webp" -o images/content-photo-2.webp

# Bottom illustration/image
curl -sL "https://framerusercontent.com/images/ZpMdWT3VDH42yLuzJWuX1e4iGQ.png" -o images/footer-illustration.png

# Videos (webm format)
curl -sL "https://framerusercontent.com/assets/DHUAFwQxC9qSe1BZHW9l57Uo.webm" -o images/video-1.webm
curl -sL "https://framerusercontent.com/assets/rMBllxpAvISAtr6VuhbDiYhKrhQ.webm" -o images/video-2.webm
curl -sL "https://framerusercontent.com/assets/fEhSXyoGCzsw4ZLZ56nPWNTG5Y.webm" -o images/video-3.webm
curl -sL "https://framerusercontent.com/assets/tT6VhusExfbnI7Jc8hJj53UFCs.webm" -o images/video-4.webm
curl -sL "https://framerusercontent.com/assets/vxxDTakrom5zC1RZl3SY3JLukAk.webm" -o images/video-5.webm
curl -sL "https://framerusercontent.com/assets/wmjachYV9jLn5xIh6ybGZibwZQ.webm" -o images/video-6.webm
curl -sL "https://framerusercontent.com/assets/FInoOXoFajmP3GvxXx5HSRhiHw.webm" -o images/video-7.webm

echo "Done! Downloaded all images and videos."
