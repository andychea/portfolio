"""Génère une page HTML par adresse (/about, /projects, /projects/<slug>, /sides/<slug>…)
à partir d'index.html, pour que chaque URL existe sur GitHub Pages et ait son propre titre.

Usage (depuis la racine du dépôt) : python3 scripts/build-pages.py
À relancer après avoir ajouté, renommé ou supprimé un projet dans script.js.
"""
import html, os, re, shutil

SITE_URL = "https://www.andychea.com"
SITE = "Andy Chea — Product Designer"

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
template = open(os.path.join(root, "index.html"), encoding="utf-8").read()
js = open(os.path.join(root, "script.js"), encoding="utf-8").read()

start_projects, start_sides = js.index("const projects = ["), js.index("const sides = [")
entry = re.compile(r'slug:\s*"([^"]+)",\s*title:\s*"([^"]+)"')
projects = entry.findall(js[start_projects:start_sides])
sides = entry.findall(js[start_sides:js.index("];", start_sides)])


# Ces pages n'existent que sur le site en ligne : <base> en dur (plus rapide que le script d'index.html)
static_template = re.sub(r"<script>/\* Site en ligne.*?</script>", '<base href="/">', template, count=1, flags=re.S)


def page(path, title, description):
    out = static_template
    out = re.sub(r"<title>.*?</title>", f"<title>{html.escape(title)}</title>", out, count=1)
    out = re.sub(r'<meta name="description" content="[^"]*">',
                 f'<meta name="description" content="{html.escape(description)}">', out, count=1)
    url = SITE_URL + path
    out = out.replace("</head>", f'  <link rel="canonical" href="{url}">\n</head>', 1)
    return out


def write(rel_dir, content):
    d = os.path.join(root, rel_dir)
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(content)


# On repart de zéro pour ne pas garder les pages de projets supprimés
for folder in ("about", "projects", "sides"):
    shutil.rmtree(os.path.join(root, folder), ignore_errors=True)

write("about", page("/about", f"About — {SITE}", "About Andy Chea, product designer: background and experiences."))
write("projects", page("/projects", SITE, "Selected product design projects by Andy Chea."))
write("sides", page("/sides", f"Sides — {SITE}", "Side projects by Andy Chea: illustration, 3D, posters and data visualisation."))
for section, items in (("projects", projects), ("sides", sides)):
    for slug, title in items:
        write(f"{section}/{slug}", page(f"/{section}/{slug}", f"{title} — Andy Chea, Product Designer",
                                        f"{title}: a project by Andy Chea, product designer."))

# Adresse inconnue : GitHub Pages sert 404.html, le script affiche alors la liste des projets
open(os.path.join(root, "404.html"), "w", encoding="utf-8").write(static_template)

print(f"{len(projects)} projets, {len(sides)} sides : {3 + len(projects) + len(sides)} pages générées")
