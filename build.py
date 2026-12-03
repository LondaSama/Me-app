#!/usr/bin/env python3
# Assemble index.html: inject Clash font (data URL) + IC icon dict + app JS into app_src.html
import re, sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
PROTO = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', 'cap_extracted', 'cap', 'prototype', 'index.html')

proto = open(PROTO, encoding='utf-8').read()
m = re.search(r'src:url\((data:font/ttf;base64,[A-Za-z0-9+/=]+)\)', proto)
if not m:
    sys.exit('font not found in prototype')
font = m.group(1)

# IC icon dict: text from 'const IC=' up to 'function svg('
i = proto.index('const IC=')
j = proto.index('function svg(', i)
ic_literal = proto[i:j].strip()        # ends with '};'

appjs = open(os.path.join(HERE, 'me_app.js'), encoding='utf-8').read()
full_js = ic_literal + '\n' + appjs

src = open(os.path.join(HERE, 'app_src.html'), encoding='utf-8').read()
out = src.replace('__FONT__', font).replace('__APP_JS__', full_js)
open(os.path.join(HERE, 'index.html'), 'w', encoding='utf-8').write(out)
print('index.html written:', len(out), 'chars (font', len(font), 'js', len(full_js), ')')
if '__FONT__' in out or '__APP_JS__' in out:
    sys.exit('placeholder left unreplaced!')
