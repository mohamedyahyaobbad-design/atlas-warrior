# Génère les pages publiques du site à partir d'un gabarit commun (en-tête, menu, pied de page).
# Usage : python3 outils/generer_pages.py   puis   node outils/bake.mjs *.html
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

NAV = [('/', 'Accueil'), ('/concept', 'Le concept'), ('/programme', 'Programme'),
       ('/formules', 'Formules'), ('/acces', 'Accès'), ('/sponsors', 'Sponsors')]

def head(title, desc, cms_title=False):
    t = f'<title data-cms="seo_titre"></title>' if cms_title else f'<title>{title}</title>'
    d = ('<meta name="description" data-cms-content="seo_description" content="">' if cms_title
         else f'<meta name="description" content="{desc}">')
    return f'''<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  {t}
  {d}
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{desc}">
  <meta property="og:image" content="https://atlas-warrior.pages.dev/assets/img/visuels/og-image.jpg">
  <meta property="og:type" content="website">
  <meta name="theme-color" content="#0B0B0B">
  <link rel="icon" type="image/png" href="/assets/img/monogramme-aw.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/style.css">'''

JSONLD = '''
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    "name": "Atlas Warrior 2027",
    "description": "Course d'obstacles urbaine sur quatre jours : compétition hommes et femmes, Warrior Open, Kids Warrior, challenge entreprises et soirée de clôture.",
    "startDate": "2027-10-15",
    "endDate": "2027-10-18",
    "eventStatus": "https://schema.org/EventScheduled",
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "Place Nevada",
      "address": { "@type": "PostalAddress", "streetAddress": "Boulevard Rachidi", "addressLocality": "Casablanca", "addressCountry": "MA" }
    },
    "organizer": { "@type": "Organization", "name": "Atlas Warrior" }
  }
  </script>'''

def header(active):
    links = '\n'.join(
        f'      <a href="{href}"{" aria-current=\"page\"" if href == active else ""}>{label}</a>' for href, label in NAV)
    return f'''</head>
<body>
  <a class="skip" href="#contenu">Aller au contenu</a>

  <header class="site-header">
    <a class="brand" href="/">
      <img src="/assets/img/monogramme-aw.png" alt="" width="48" height="42">
      <span>Atlas Warrior</span>
    </a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="menu" aria-label="Ouvrir le menu">
      <span></span><span></span><span></span>
    </button>
    <nav id="menu" class="nav" aria-label="Menu principal">
{links}
      <a class="btn btn-red" href="/inscription">S'inscrire</a>
    </nav>
  </header>
'''

FOOTER = '''
  <footer class="site-footer">
    <div class="footer-top">
      <p class="footer-brand"><img src="/assets/img/monogramme-aw.png" alt="" width="40" height="35"><span data-cms="footer_slogan"></span></p>
      <nav class="footer-nav" aria-label="Pied de page">
        <a href="/concept">Le concept</a><a href="/programme">Programme</a><a href="/formules">Formules</a>
        <a href="/acces">Accès</a><a href="/sponsors">Sponsors</a><a href="/devenir-sponsor">Devenir sponsor</a>
      </nav>
    </div>
    <div class="footer-bottom">
      <div class="social" data-cms-list="social"></div>
      <p>© 2027 Atlas Warrior</p>
    </div>
  </footer>

  <script src="/assets/js/main.js" defer></script>
</body>
</html>
'''

def page_hero(title_key, subtitle, image, crumb):
    return f'''    <section class="page-hero" style="--hero-bg: url('{image}')">
      <div class="container">
        <p class="crumb"><a href="/">Accueil</a> <span aria-hidden="true">/</span> {crumb}</p>
        <h1 data-cms="{title_key}"></h1>
        <p class="page-hero-sub">{subtitle}</p>
      </div>
    </section>
'''

CTA = '''    <section class="cta-band">
      <div class="container cta-inner">
        <p class="cta-title" data-cms="hero_titre2"></p>
        <div class="actions">
          <a class="btn btn-light btn-lg" href="/inscription?formule=solo" data-cms="hero_bouton1"></a>
          <a class="btn btn-outline btn-lg" href="/formules">Voir les formules</a>
        </div>
      </div>
    </section>
'''

FORMULES = '''        <div class="cards-3">
          <article class="card card-border">
            <h3 data-cms="formule_solo_nom"></h3>
            <p class="price" data-cms="formule_solo_prix"></p>
            <p data-cms="formule_solo_texte"></p>
            <a class="btn btn-outline" href="/inscription?formule=solo" data-cms="formule_solo_bouton"></a>
          </article>
          <article class="card card-featured">
            <p class="badge badge-green" data-cms="formule_equipe_badge" data-cms-hide-if-empty="formule_equipe_badge"></p>
            <h3 data-cms="formule_equipe_nom"></h3>
            <p class="price" data-cms="formule_equipe_prix"></p>
            <p data-cms="formule_equipe_texte"></p>
            <a class="btn btn-red" href="/inscription?formule=equipe" data-cms="formule_equipe_bouton"></a>
          </article>
          <article class="card card-border">
            <h3 data-cms="formule_spectateur_nom"></h3>
            <p class="price" data-cms="formule_spectateur_prix"></p>
            <p data-cms="formule_spectateur_texte"></p>
            <a class="btn btn-outline" href="/inscription?formule=spectateur" data-cms="formule_spectateur_bouton"></a>
          </article>
        </div>
'''

V = '/assets/img/visuels/'
PAGES = {}

PAGES['index.html'] = head("Atlas Warrior – Course d'obstacles urbaine à Casablanca", "La course d'obstacles urbaine de Casablanca : 4 jours à la Place Nevada, du 15 au 18 octobre 2027.", cms_title=True) + JSONLD + header('/') + f'''
  <main id="contenu">
    <section id="accueil" class="hero hero-photo" data-cms-bg="hero_fond" style="--hero-bg: url('{V}hero-mur-nuit.jpg')">
      <span class="deco deco-tl" aria-hidden="true"></span>
      <span class="deco deco-br" aria-hidden="true"></span>
      <div class="container hero-grid">
        <div class="hero-text">
          <div class="badges">
            <span class="badge badge-green" data-cms="hero_badge1"></span>
            <span class="badge badge-light" data-cms="hero_badge2"></span>
          </div>
          <h1><span data-cms="hero_titre1"></span><br><span class="red" data-cms="hero_titre2"></span></h1>
          <p class="lead" data-cms="hero_texte"></p>
          <ul class="facts">
            <li>
              <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>
              <span data-cms="hero_dates"></span> <span class="muted" data-cms="hero_dates_note" data-cms-hide-if-empty="hero_dates_note"></span>
            </li>
            <li>
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>
              <span data-cms="hero_lieu"></span>
            </li>
          </ul>
          <div class="actions">
            <a class="btn btn-red btn-lg" href="/inscription?formule=solo" data-cms="hero_bouton1"></a>
            <a class="btn btn-outline btn-lg" href="/inscription?formule=equipe" data-cms="hero_bouton2"></a>
          </div>
        </div>
      </div>
    </section>

    <section class="stats" aria-label="Chiffres clés">
      <div class="container stats-grid" data-cms-list="stats"></div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <h2 data-cms="concept_titre"></h2>
          <a class="link-arrow" href="/concept">Découvrir le concept →</a>
        </div>
        <div class="cards-3" data-cms-list="concept"></div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container">
        <div class="section-head">
          <h2 data-cms="galerie_titre"></h2>
          <a class="link-arrow" href="/concept#galerie">Voir toute la galerie →</a>
        </div>
        <div class="gallery gallery-3" data-cms-list="galerie_apercu"></div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container">
        <h2>Tout savoir</h2>
        <div class="tiles">
          <a class="tile" href="/programme" style="--tile-bg: url('{V}mur-nuit.jpg')"><span class="tile-label">Programme</span><span class="tile-text">4 jours, du 15 au 18 octobre</span></a>
          <a class="tile" href="/formules" style="--tile-bg: url('{V}haies-casa.jpg')"><span class="tile-label">Formules</span><span class="tile-text">Solo, équipe ou spectateur</span></a>
          <a class="tile" href="/acces" style="--tile-bg: url('{V}poutres-equilibre.jpg')"><span class="tile-label">Accès</span><span class="tile-text">Place Nevada, centre-ville</span></a>
          <a class="tile" href="/sponsors" style="--tile-bg: url('{V}parcours-place.jpg')"><span class="tile-label">Sponsors</span><span class="tile-text">Associez votre marque</span></a>
        </div>
      </div>
    </section>

''' + CTA + '''  </main>
''' + FOOTER

PAGES['concept.html'] = head("Le concept – Atlas Warrior 2027", "Compétition hommes et femmes, Warrior Open, Kids Warrior, challenge entreprises : découvrez le concept et les épreuves d'Atlas Warrior.") + header('/concept') + '''
  <main id="contenu">
''' + page_hero('concept_titre', "Une course d'obstacles urbaine, courte et spectaculaire, ouverte à tous les niveaux.", V + 'parcours-place.jpg', 'Le concept') + '''
    <section class="section">
      <div class="container">
        <div class="cards-3" data-cms-list="concept"></div>
      </div>
    </section>

    <section id="epreuves" class="section section-tight">
      <div class="container">
        <h2 data-cms="epreuves_titre"></h2>
        <ul class="icons" data-cms-list="epreuves"></ul>
      </div>
    </section>

    <section id="galerie" class="section section-tight">
      <div class="container">
        <h2 data-cms="galerie_titre"></h2>
        <p class="section-lead" data-cms="galerie_texte"></p>
        <div class="gallery" data-cms-list="galerie"></div>
      </div>
    </section>

''' + CTA + '''  </main>
''' + FOOTER

PAGES['programme.html'] = head("Programme – Atlas Warrior 2027", "Le programme des quatre jours d'Atlas Warrior, du 15 au 18 octobre 2027 à la Place Nevada, Casablanca.") + header('/programme') + '''
  <main id="contenu">
''' + page_hero('programme_titre', '<span data-cms="hero_dates"></span> · <span data-cms="hero_lieu"></span>', V + 'mur-nuit.jpg', 'Programme') + '''
    <section class="section section-light">
      <div class="container">
        <div data-cms-list="programme"></div>
        <p class="note" data-cms="programme_note"></p>
      </div>
    </section>

''' + CTA + '''  </main>
''' + FOOTER

PAGES['formules.html'] = head("Formules et inscription – Atlas Warrior 2027", "Solo, équipe ou spectateur : choisis ta formule pour Atlas Warrior 2027 et inscris-toi en ligne.") + header('/formules') + '''
  <main id="contenu">
''' + page_hero('formules_titre', 'Inscris-toi en quelques minutes. L\'équipe te recontacte ensuite pour confirmer ta place.', V + 'haies-casa.jpg', 'Formules') + '''
    <section class="section">
      <div class="container">
''' + FORMULES + '''      </div>
    </section>
  </main>
''' + FOOTER

PAGES['acces.html'] = head("Accès – Atlas Warrior 2027", "Comment venir à Atlas Warrior : Place Nevada (place Rachidi), boulevard Rachidi, centre-ville de Casablanca.") + header('/acces') + '''
  <main id="contenu">
''' + page_hero('acces_titre', '<span data-cms="hero_lieu"></span>', V + 'poutres-equilibre.jpg', 'Accès') + '''
    <section class="section section-dark">
      <div class="container split">
        <div class="split-text">
          <p class="strong" data-cms="acces_lieu"></p>
          <p data-cms="acces_texte"></p>
          <a class="btn btn-outline" data-cms-href="acces_lien_maps" href="#" target="_blank" rel="noopener">Ouvrir dans Google Maps</a>
        </div>
        <div class="placeholder map" data-cms-img="acces_plan" data-cms-alt="Plan du site de l'événement">[Plan du site : parcours, échauffement, scène, village, food court]</div>
      </div>
    </section>
  </main>
''' + FOOTER

PAGES['sponsors.html'] = head("Sponsors – Atlas Warrior 2027", "Partenaire officiel, Gold, Silver ou Bronze : associez votre marque à Atlas Warrior 2027 à Casablanca.") + header('/sponsors') + '''
  <main id="contenu">
''' + page_hero('sponsors_titre', '<span data-cms="sponsors_texte"></span>', V + 'corde-nuit.jpg', 'Sponsors') + '''
    <section class="section">
      <div class="container center">
        <div class="tiers" data-cms-list="sponsors"></div>
        <a class="btn btn-red btn-lg" href="/devenir-sponsor" data-cms="sponsors_bouton"></a>
      </div>
    </section>
  </main>
''' + FOOTER

for name, html in PAGES.items():
    with open(os.path.join(ROOT, name), 'w', encoding='utf-8') as f:
        f.write(html)
    print('écrit', name)
