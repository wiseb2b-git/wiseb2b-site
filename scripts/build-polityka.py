"""Generuje src/pages/polityka-prywatnosci.astro z .knowledge/teksty/polityka-prywatnosci.md."""
import html, re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
md = (root / '.knowledge/teksty/polityka-prywatnosci.md').read_text()
md = re.sub(r'^---.*?---\s*', '', md, flags=re.S)
md = re.sub(r'<!--.*?-->', '', md, flags=re.S)
out, lst = [], []
def flush():
    if lst:
        out.append('<ul class="pp-list kv-text">' + ''.join(f'<li>{x}</li>' for x in lst) + '</ul>'); lst.clear()
for block in [b.strip() for b in md.split('\n\n') if b.strip()]:
    for line in block.split('\n'):
        t = html.escape(line[2:] if line.startswith('- ') else line.lstrip('# '), quote=False)
        t = t.replace('kontakt@wiseb2b.eu', '<a href="mailto:kontakt@wiseb2b.eu">kontakt@wiseb2b.eu</a>')
        if line.startswith('- '): lst.append(t); continue
        flush()
        if line.startswith('## '): out.append(f'<h2 class="pp-h kv-h3">{t}</h2>')
        elif line.startswith('### '): out.append(f'<h3 class="pp-t kv-title">{t}</h3>')
        else: out.append(f'<p class="kv-text">{t}</p>')
flush()
body = '\n              '.join(out)
page = f'''---
// PLIK GENEROWANY: edytuj .knowledge/teksty/polityka-prywatnosci.md i uruchom: python3 scripts/build-polityka.py
export const prerender = true;
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="Polityka prywatności" description="Polityka prywatności serwisu WiseB2B. Kto przetwarza dane osobowe, w jakim celu, jak długo i jakie prawa Ci przysługują." noindex={{true}}>

<section class="page-hero kv-on-dark">
  <div class="container">
    <div class="row">
      <div class="col-lg-8 offset-lg-2 text-center">
        <h1 class="kv-h1">Polityka prywatności</h1>
      </div>
    </div>
  </div>
</section>

<div id="content" role="main" class="pp kv-section">
  <div class="container">
    <div class="row">
      <div class="col-lg-10 offset-lg-1 col-xl-8 offset-xl-2">
        <article class="page-entry-content">
              {body}
        </article>
      </div>
    </div>
  </div>
</div>

</BaseLayout>
'''
(root / 'src/pages/polityka-prywatnosci.astro').write_text(page)
print('ok', len(out), 'bloków')
