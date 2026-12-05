#!/usr/bin/env python3
"""
Bundles /home/antigravity/treasure-hunt into a compact, CSP-safe, zero-dependency
self-contained HTML file (inlining CSS, JS, and WebP-compressed base64 images).
"""

import base64
import io
import re
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent
DEFAULT_OUT = ROOT / 'dist' / 'treasure_hunt_standalone.html'


def webp_data_uri(rel_path: str, max_size: tuple[int, int], quality: int, keep_alpha: bool) -> str:
    im = Image.open(ROOT / rel_path)
    im = im.convert('RGBA' if keep_alpha else 'RGB')
    im.thumbnail(max_size, Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, format='WEBP', quality=quality, method=6)
    b64 = base64.b64encode(buf.getvalue()).decode('ascii')
    return f'data:image/webp;base64,{b64}'


def binary_data_uri(rel_path: str, mime: str) -> str:
    raw = (ROOT / rel_path).read_bytes()
    b64 = base64.b64encode(raw).decode('ascii')
    return f'data:{mime};base64,{b64}'


def strip_es_module_syntax(js: str) -> str:
    js = re.sub(r'^\s*import\s+[\s\S]*?from\s+[\'"][^\'"]+[\'"];?\s*$', '', js, flags=re.MULTILINE)
    js = re.sub(r'^\s*export\s+(?=(?:function|const|let|var|class)\b)', '', js, flags=re.MULTILINE)
    return js


def build(output_file: Path = DEFAULT_OUT, initial_stage: str | None = None) -> Path:
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    css = (ROOT / 'styles.css').read_text(encoding='utf-8')

    # Strip external Google Fonts links (blocked by sandbox CSP; CSS has clean system fallbacks)
    html = re.sub(r'^\s*<link[^>]*(?:fonts\.googleapis\.com|fonts\.gstatic\.com)[^>]*>\s*$', '', html, flags=re.MULTILINE)

    bg_uri = webp_data_uri('assets/bamboo-bg.jpg', (1040, 585), 72, False)
    kitchen_bg_uri = webp_data_uri('assets/kitchen-bg.jpg', (1040, 585), 72, False)
    livingroom_bg_uri = webp_data_uri('assets/livingroom-bg.jpg', (1040, 585), 74, False)
    panda_uri = webp_data_uri('assets/panda-head.png', (300, 326), 82, True)
    lucka_uri = webp_data_uri('assets/lucka.png', (340, 322), 82, True)
    franta_uri = webp_data_uri('assets/franta.png', (260, 420), 82, True)
    ifet_uri = webp_data_uri('assets/ifet-head.png', (320, 300), 84, True)
    marta_uri = webp_data_uri('assets/marta-head.png', (320, 460), 84, True)
    lucka_head_uri = webp_data_uri('assets/lucka-head.png', (320, 340), 84, True)
    franta_head_uri = webp_data_uri('assets/franta-head.png', (300, 340), 84, True)
    honza_head_uri = webp_data_uri('assets/honza-head.png', (320, 440), 84, True)
    martin_head_uri = webp_data_uri('assets/martin-head.png', (320, 460), 84, True)
    marek_head_uri = webp_data_uri('assets/marek-head.png', (280, 340), 84, True)
    tereza_head_uri = webp_data_uri('assets/tereza-head.png', (280, 340), 84, True)
    tatiana_head_uri = webp_data_uri('assets/tatiana-head.png', (300, 300), 84, True)
    richard_head_uri = webp_data_uri('assets/richard-head.png', (300, 310), 84, True)
    jana_head_uri = webp_data_uri('assets/jana-head.png', (300, 310), 84, True)
    zdenek_head_uri = webp_data_uri('assets/zdenek-head.png', (260, 320), 84, True)
    kumzak_head_uri = webp_data_uri('assets/kumzak-head.png', (280, 340), 84, True)
    mulet_uri = webp_data_uri('assets/mulet.jpg', (420, 430), 80, False)
    photopea_uri = webp_data_uri('assets/photopea.jpg', (420, 420), 80, False)
    morse_audio_uri = binary_data_uri('assets/morse-ifet.mp3', 'audio/mpeg')

    tinder_photo_paths = [
        'assets/tinder/girl-01-dog.jpg',
        'assets/tinder/girl-02-lotr.jpg',
        'assets/tinder/girl-03-tattoo.jpg',
        'assets/tinder/girl-04-lipstick.jpg',
        'assets/tinder/girl-05-dyedhair.jpg',
        'assets/tinder/girl-06-nocook.jpg',
        'assets/tinder/girl-07-kids.jpg',
        'assets/tinder/girl-08-haschild.jpg',
        'assets/tinder/girl-09-bike.jpg',
        'assets/tinder/girl-10-snowboard.jpg',
        'assets/tinder/girl-11-spd.jpg',
        'assets/tinder/girl-12-perfect.jpg',
    ]
    tinder_uris = {
        rel: webp_data_uri(rel, (520, 700), 78, False)
        for rel in tinder_photo_paths
    }

    css = css.replace("url('assets/bamboo-bg.jpg')", f"url('{bg_uri}')")
    css = css.replace("url('assets/kitchen-bg.jpg')", f"url('{kitchen_bg_uri}')")
    css = css.replace("url('assets/livingroom-bg.jpg')", f"url('{livingroom_bg_uri}')")

    js_order = [
        'js/sound.js',
        'js/stage1-panda.js',
        'js/stage2-goulash.js',
        'js/stage3-ifet.js',
        'js/stage4-classroom.js',
        'js/stage5-stardance.js',
        'js/stage6-tinder.js',
        'js/stages.js',
        'js/admin.js',
        'js/app.js',
    ]
    bundled_js_parts = []
    if initial_stage:
        bundled_js_parts.append(f'window.__INITIAL_STAGE__ = {initial_stage!r};')
    for rel in js_order:
        src = (ROOT / rel).read_text(encoding='utf-8')
        src = src.replace('assets/panda-head.png', panda_uri)
        src = src.replace('assets/lucka-head.png', lucka_head_uri)
        src = src.replace('assets/lucka.png', lucka_uri)
        src = src.replace('assets/franta-head.png', franta_head_uri)
        src = src.replace('assets/franta.png', franta_uri)
        src = src.replace('assets/ifet-head.png', ifet_uri)
        src = src.replace('assets/marta-head.png', marta_uri)
        src = src.replace('assets/honza-head.png', honza_head_uri)
        src = src.replace('assets/martin-head.png', martin_head_uri)
        src = src.replace('assets/marek-head.png', marek_head_uri)
        src = src.replace('assets/tereza-head.png', tereza_head_uri)
        src = src.replace('assets/tatiana-head.png', tatiana_head_uri)
        src = src.replace('assets/richard-head.png', richard_head_uri)
        src = src.replace('assets/jana-head.png', jana_head_uri)
        src = src.replace('assets/zdenek-head.png', zdenek_head_uri)
        src = src.replace('assets/kumzak-head.png', kumzak_head_uri)
        src = src.replace('assets/mulet.jpg', mulet_uri)
        src = src.replace('assets/photopea.jpg', photopea_uri)
        src = src.replace('assets/morse-ifet.mp3', morse_audio_uri)
        for t_rel, t_uri in tinder_uris.items():
            src = src.replace(t_rel, t_uri)
        bundled_js_parts.append(f'// --- {rel} ---\n' + strip_es_module_syntax(src))

    bundled_js = '(function () {\n"use strict";\n' + '\n\n'.join(bundled_js_parts) + '\n})();'

    html = html.replace('<link rel="stylesheet" href="styles.css" />', f'<style>\n{css}\n</style>')
    html = html.replace(
        '<script type="module" src="js/app.js"></script>',
        f'<script>\n{bundled_js}\n</script>',
    )

    output_file.parent.mkdir(parents=True, exist_ok=True)
    output_file.write_text(html, encoding='utf-8')
    print(f'Built standalone bundle: {output_file} ({len(html) / 1024:.1f} KB)')
    return output_file


if __name__ == '__main__':
    out = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_OUT
    stage = sys.argv[2] if len(sys.argv) > 2 else None
    build(out, stage)
