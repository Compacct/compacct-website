"""Extract page / post text from the WordPress (UpdraftPlus) database backup into JSON.

Usage:  python -I tools/extract_content.py <path-to-backup-db-file> <output-dir>

Only public page text is written (headings, paragraphs, lists, FAQs, image file names).
No users, e-mail addresses, form entries or settings are read or written.
"""
import html as htmllib
import json
import os
import re
import sys

DB, OUT = sys.argv[1], sys.argv[2]
SQL = open(DB, encoding='utf-8', errors='replace').read()
ESC = {'n': '\n', 'r': '\r', 't': '\t', '0': '\0', 'Z': '\x1a'}
TOK = re.compile(r"'((?:[^'\\]+|\\.|'')*)'|(NULL)|([^,()'\s]+)", re.S)


def columns(t):
    m = re.search(r'CREATE TABLE `%s` \((.*?)\n\)' % re.escape(t), SQL, re.S)
    return re.findall(r'^\s*`([^`]+)`', m.group(1), re.M) if m else []


def unesc(s):
    return re.sub(r"\\(.)|''", lambda e: ESC.get(e.group(1), e.group(1)) if e.group(1) else "'", s, flags=re.S)


def rows(t):
    cols, out = columns(t), []
    for m in re.finditer(r'INSERT INTO `%s`[^\n]*?VALUES\s*' % re.escape(t), SQL):
        i = m.end()
        while True:
            while SQL[i] in ' \r\n\t':
                i += 1
            if SQL[i] != '(':
                break
            i += 1
            row = []
            while True:
                while SQL[i] in ' \r\n\t,':
                    i += 1
                if SQL[i] == ')':
                    i += 1
                    break
                k = TOK.match(SQL, i)
                i = k.end()
                row.append(unesc(k.group(1)) if k.group(1) is not None else (None if k.group(2) else k.group(3)))
            out.append(dict(zip(cols, row)))
            while SQL[i] in ' \r\n\t':
                i += 1
            if SQL[i] == ',':
                i += 1
                continue
            break
    return out


# ---------------------------------------------------------------- text fixes
FIXES = [
    (r'\bE-Brocure\b', 'E-Brochure'), (r'\bMicrosft\b', 'Microsoft'), (r'\bComapcct\b', 'Compacct'),
    (r'\bCompacer\b', 'Compacct'), (r'\bCompacet\b', 'Compacct'), (r'\bCompaa?cct\b', 'Compacct'),
    (r'\bCompaact\b', 'Compacct'), (r'\bCOMPACT\b', 'COMPACCT'),
    (r'\bCompact(?=\s+(?:ERP|CRM|POS|software|Software|system|System|Cloud|solution|Solution))', 'Compacct'),
    (r'\bopeartions\b', 'operations'), (r'\bcanmanage\b', 'can manage'), (r'\breduceall\b', 'reduce all'),
    (r'\bhard word\b', 'hard work'), (r'\bcomparision\b', 'comparison'), (r'\bRegardless to say\b', 'Needless to say'),
    (r'\bruns of the cloud\b', 'runs on the cloud'), (r'\bin in the\b', 'in the'),
    (r'\binteresting and investing\b', 'interested in investing'), (r'\ba change to access\b', 'a chance to access'),
    (r'\bon-campus ERP\b', 'on-premise ERP'), (r'\bDusshera\b', 'Dussehra'), (r'\btakes cares\b', 'takes care'),
    (r'\bROl\b', 'ROI'), (r'\blf\b', 'If'), (r'\band well as\b', 'and as well as'), (r'\bthan ever possible\b', 'than ever'),
    (r'\benough substances\b', 'enough resources'), (r'\bman-force\b', 'manpower'),
    (r'\bthe investment the goes\b', 'the investment that goes'), (r'\bStared\b', 'Started'),
    (r'\bavalable\b', 'available'), (r'\bOpenAl\b', 'OpenAI'), (r'\bChaterjee\b', 'Chatterjee'),
    (r'\bConfectionaries\b', 'Confectioners'), (r'\bconfectionaries\b', 'confectioneries'), (r'\bis provide with\b', 'is provided with'),
    (r'\bThis modules\b', 'This module'), (r'\bto records all\b', 'to record all'), (r'\bOne think\b', 'One thing'),
    (r'\bdifferent is approach\b', 'different in approach'),
    (r'follows Waterfall software development approach is one of the earliest ones', 'follows the Waterfall software development approach, which is one of the earliest ones'),
    (r'\bhumble adobe\b', 'humble abode'), (r'\bsolely believe is merits\b', 'solely believe in merit'),
    (r'\bFount End\b', 'Front End'), (r'\bIts a fully cloud based system\b', 'It is a fully cloud based system'),
    (r'\bis or flagship product\b', 'is our flagship product'), (r'\bMicrosoft Dynamics\b', 'Microsoft Dynamics'),
]
APPLIED = {}


def fix(text):
    for pat, rep in FIXES:
        text, n = re.subn(pat, rep, text)
        if n:
            APPLIED[pat] = APPLIED.get(pat, 0) + n
    return text


ACR = {'erp': 'ERP', 'crm': 'CRM', 'pos': 'POS', 'compacct': 'Compacct', 'saas': 'SaaS', 'gst': 'GST', 'mis': 'MIS', 'roi': 'ROI',
       'iconwizard': 'Iconwizard', 'kolkata': 'Kolkata', 'india': 'India', 'azure': 'Azure', 'microsoft': 'Microsoft',
       'covid': 'COVID', 'sdlc': 'SDLC', 'sme': 'SME', 'api': 'API', 'ai': 'AI', 'faq': 'FAQ', 'e-brochure': 'E-Brochure'}


def sentence_case(t):
    letters = [c for c in t if c.isalpha()]
    if not letters or sum(c.isupper() for c in letters) / len(letters) < 0.6:
        return t
    low = t.lower()
    low = re.sub(r"[a-z][a-z'-]*", lambda m: ACR.get(m.group(0), m.group(0)), low)
    return low[:1].upper() + low[1:]


# ---------------------------------------------------------------- parsing
ATTR = re.compile(r'(\w+)="([^"]*)"')
SC = re.compile(r'\[(/?)(\w[\w-]*)((?:\s[^\]]*)?)\]')


def attrs(s):
    return {k: htmllib.unescape(v) for k, v in ATTR.findall(s or '')}


def autop(h):
    """Wrap loose text (WordPress auto-paragraphs) in <p>, keep existing block tags."""
    out, pos = [], 0
    for m in re.finditer(r'<(ul|ol)\b.*?</\1>|<h[2-5]\b.*?</h[2-5]>|<p\b.*?</p>', h, re.S):
        out.append(('t', h[pos:m.start()]))
        out.append(('b', m.group(0)))
        pos = m.end()
    out.append(('t', h[pos:]))
    res = []
    for kind, seg in out:
        if kind == 'b':
            res.append(seg)
        else:
            for part in re.split(r'\n\s*\n', seg):
                part = part.strip()
                if part and re.sub(r'<[^>]+>|\s', '', part):
                    res.append('<p>%s</p>' % part.replace('\n', ' '))
    return ''.join(res)


def clean_html(h):
    h = htmllib.unescape(h).replace('\xa0', ' ')
    h = re.sub(r'<(/?)(strong|b|em|i|ul|ol|li|h[2-5]|br|p)\b[^>]*>', r'<\1\2>', h)
    h = re.sub(r'<a\b[^>]*?href="([^"]*)"[^>]*>', r'<a href="\1">', h)
    h = re.sub(r'href="https?://(?:www\.)?compacct\.cloud(/[^"]*)?"', lambda m: 'href="%s"' % (m.group(1) or '/'), h)
    for old, new in (('/compacct-pos-2/', '/compacct-pos/'), ('/erp-software-kolkata/', '/erp-software-in-kolkata/')):
        h = h.replace('href="%s"' % old, 'href="%s"' % new)
    h = re.sub(r'<(?!/?(?:strong|b|em|i|ul|ol|li|h[2-5]|br|p|a)\b)[^>]+>', '', h)
    h = h.replace('<b>', '<strong>').replace('</b>', '</strong>')
    h = re.sub(r'<p>\s*(?:&nbsp;|\s)*</p>', '', h)
    h = autop(h)
    h = re.sub(r'\s*\n\s*', ' ', h)
    h = re.sub(r'>\s+<', '><', h)
    return fix(h.strip())


def blocks_of(content, att):
    out, pos = [], 0
    toks = list(SC.finditer(content))
    i = 0
    while i < len(toks):
        m = toks[i]
        close, name, a = m.group(1), m.group(2), attrs(m.group(3))
        i += 1
        if close:
            continue
        if name == 'vc_custom_heading':
            t = re.split(r'<br\s*/?>|\n', a.get('text', ''))
            t = [fix(x.strip()) for x in t if x.strip()]
            if t:
                out.append({'t': 'h', 'text': sentence_case(t[0]), 'sub': sentence_case(' '.join(t[1:])) if len(t) > 1 else ''})
        elif name == 'vc_column_text':
            end = next((x for x in toks[i:] if x.group(1) and x.group(2) == 'vc_column_text'), None)
            inner = content[m.end():end.start()] if end else ''
            h = clean_html(inner)
            if h:
                out.append({'t': 'html', 'html': h})
        elif name == 'vc_tta_accordion':
            end = next((x for x in toks[i:] if x.group(1) and x.group(2) == 'vc_tta_accordion'), None)
            block = content[m.end():end.start()] if end else ''
            items = []
            for sec in re.finditer(r'\[vc_tta_section([^\]]*)\](.*?)\[/vc_tta_section\]', block, re.S):
                q = fix(attrs(sec.group(1)).get('title', ''))
                body = re.sub(r'\[/?vc_column_text[^\]]*\]', '', sec.group(2))
                items.append({'q': q, 'a': clean_html(body)})
            out.append({'t': 'faq', 'items': items})
            i = toks.index(end) + 1 if end else i
        elif name == 'vc_single_image':
            iid = a.get('image')
            if iid and iid in att:
                out.append({'t': 'img', 'file': att[iid]})
        elif name == 'vc_btn':
            out.append({'t': 'btn', 'title': a.get('title', ''), 'link': a.get('link', '')})
    return out


def li_items(h):
    return [re.sub(r'<[^>]+>', '', x).strip() for x in re.findall(r'<li>(.*?)</li>', h, re.S)]


def structure(blocks):
    """Split blocks into hero / article / features / benefits / faq."""
    res = {'title': '', 'subtitle': '', 'article': [], 'features': None, 'benefits': None, 'faq': [], 'brochure': False, 'image': None}
    last_h = ''
    first = True
    for b in blocks:
        if b['t'] == 'h':
            if first:
                res['title'], res['subtitle'] = b['text'], b['sub']
                first = False
                last_h = ''
                continue
            last_h = b['text']
            if re.search(r'frequently asked|want to know more', b['text'], re.I):
                continue  # the page template adds these two sections itself
            res['article'].append({'t': 'h', 'text': b['text']})
        elif b['t'] == 'html':
            has_list = '<ul>' in b['html'] and len(li_items(b['html'])) >= 5
            if has_list and re.search(r'feature', last_h, re.I) and not res['features']:
                intro = b['html'].split('<ul>')[0]
                res['features'] = {'title': last_h, 'intro': intro, 'items': li_items(b['html'])}
                res['article'] = [x for x in res['article'] if not (x['t'] == 'h' and x['text'] == last_h)]
            elif has_list and re.search(r'benefit|advantage', last_h, re.I) and not res['benefits']:
                res['benefits'] = {'title': last_h, 'items': li_items(b['html'])}
                res['article'] = [x for x in res['article'] if not (x['t'] == 'h' and x['text'] == last_h)]
            else:
                res['article'].append(b)
            if first:
                first = False
        elif b['t'] == 'faq':
            res['faq'] = b['items']
        elif b['t'] == 'btn':
            res['brochure'] = True
        elif b['t'] == 'img' and not res['image']:
            res['image'] = b['file']
    return res


def main():
    posts = rows('n2w_posts')
    meta = {}
    for m in rows('n2w_postmeta'):
        meta.setdefault(m['post_id'], {})[m['meta_key']] = m['meta_value']
    att = {p['ID']: (meta.get(p['ID'], {}).get('_wp_attached_file') or '') for p in posts if p['post_type'] == 'attachment'}
    os.makedirs(OUT, exist_ok=True)

    def title_of(p):
        return fix(htmllib.unescape(p['post_title']).strip())

    industries = ['retail-industry', 'medicine-retail-and-wholesale', 'bakery-retail', 'manufacturing-industry', 'project-management',
                  'warehousing-logistics', 'support-and-service', 'financial-service', 'education', 'clinic-management', 'medical-equipment-industry']
    data = {}
    for p in posts:
        if p['post_status'] != 'publish':
            continue
        if p['post_type'] == 'page' and p['post_name'] in industries:
            s = structure(blocks_of(p['post_content'], att))
            s['slug'], s['pageTitle'] = p['post_name'], title_of(p)
            data.setdefault('industries', {})[p['post_name']] = s
        elif p['post_type'] == 'stm_works':
            b = blocks_of(p['post_content'], att)
            s = structure(b)
            s['slug'] = p['post_name']
            raw = title_of(p)
            small = {'of', 'and', 'the'}
            proper = ' '.join(w.lower() if w.lower() in small else (w if re.match(r'^[A-Z]\.$', w) else w[:1].upper() + w[1:].lower()) for w in raw.replace('’', "'").split())
            proper = proper.replace("Dr. Paul's", 'Dr. Paul’s').replace('Indian Institute Of Metals', 'Indian Institute of Metals')
            s['name'] = proper
            core = re.sub(r'\.$', '', proper)
            def namefix(t):
                return re.sub(re.escape(core), core, t, flags=re.I) if core else t
            s['title'] = namefix(s['title'])
            s['article'] = [dict(b, text=namefix(b['text'])) if b['t'] == 'h' else b for b in s['article']]
            # split the final list (modules used) from the story text
            for b in s['article']:
                if b['t'] == 'html' and '<ul>' in b['html']:
                    head, _, rest = b['html'].rpartition('<ul>')
                    paras = re.findall(r'<p>.*?</p>', head)
                    s['modulesTitle'] = re.sub(r'<[^>]+>', '', paras[-1]) if paras else ''
                    s['modules'] = li_items('<ul>' + rest)
                    b['html'] = head.replace(paras[-1], '') if paras else head
                    break
            th = meta.get(p['ID'], {}).get('_thumbnail_id')
            s['logo'] = att.get(th, '') if th else ''
            data.setdefault('cases', {})[p['post_name']] = s
        elif p['post_type'] == 'post':
            b = blocks_of(p['post_content'], att)
            th = meta.get(p['ID'], {}).get('_thumbnail_id')
            cats = []
            data.setdefault('posts', {})[p['post_name']] = {
                'slug': p['post_name'], 'title': sentence_case(title_of(p)).replace(' ?', '?'), 'date': p['post_date'][:10],
                'cover': att.get(th, '') if th else '', 'blocks': b,
            }
        elif p['post_type'] == 'page' and p['post_name'] in ('career', 'our-partner', 'methodology', 'tech-we-use', 'privacy-policy', 'terms-and-conditions'):
            b = blocks_of(p['post_content'], att)
            if not b:  # plain-text pages (terms, privacy): keep the text as it is
                b = [{'t': 'html', 'html': clean_html(re.sub(r'\[/?[a-zA-Z_][^\]]*\]', '', p['post_content']))}]
            data.setdefault('pages', {})[p['post_name']] = {'slug': p['post_name'], 'title': title_of(p), 'blocks': b}

    # categories for posts
    terms = {t['term_id']: fix(htmllib.unescape(t['name'])) for t in rows('n2w_terms')}
    tax = {t['term_taxonomy_id']: t for t in rows('n2w_term_taxonomy')}
    by_id = {p['ID']: p for p in posts}
    cats = {}
    for r in rows('n2w_term_relationships'):
        t = tax.get(r['term_taxonomy_id'])
        p = by_id.get(r['object_id'])
        if t and p and t['taxonomy'] == 'category' and p['post_type'] == 'post':
            cats.setdefault(p['post_name'], []).append(terms[t['term_id']])
    for slug, post in data.get('posts', {}).items():
        post['categories'] = cats.get(slug, [])

    for key, items in data.items():
        with open(os.path.join(OUT, key + '.json'), 'w', encoding='utf-8') as f:
            json.dump(items, f, ensure_ascii=False, indent=1)
        print(key, len(items))
    print('text fixes applied:', json.dumps(APPLIED, ensure_ascii=False))


main()
