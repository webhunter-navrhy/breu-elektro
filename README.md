# Zdeněk Breu – elektro, zabezpečení, revize

    python3 build.py            # _data/*.json + src/*.html + img/ + static/ + admin/  ->  dist/
    python3 build.py --serve    # + server na http://localhost:8765/
    ./deploy.sh [--bez-qa]      # push main -> GitHub Action (Pages build_type=workflow), čeká na version.json, qa.py

Cesty jsou relativní (žádné /breu-elektro/), stejný build tedy funguje na webhunter-navrhy.github.io/breu-elektro/
i na zdenekelektro.cz. Výjimka: 404.html má absolutní `site.url`.

Obsah: `_data/texty.json` (úvod, pruh značek, zóny, revizní zpráva, kontakt, SEO), `sluzby.json`, `realizace.json`
(fotky – sekce + položka menu se ukážou až s první fotkou), `cenik.json` (totéž s první položkou), `site.json` (kontakty, logo, formulář).

Administrace: `/admin/` (backend webhunter-admin, id `breu-elektro`, heslo zpočátku `admin`). Ukládá `_data/*.json`
a `img/uploads/…` jedním commitem, Action web přegeneruje (~1 min). Formulář posílá JSON na
`webhunter-admin…/api/breu-elektro/form` -> e-mail zbreu@centrum.cz + uložení do „Poptávky z webu“.

Doména zdenekelektro.cz: `~/wh-navrhy-ops/tools/hlidac_domen.py` (launchd na M1) čeká, až DNS na WEDOS míří na GitHub,
pak přepne site.json (url, domena, navrh=false), nastaví Pages cname a https. Ručně: `hlidac_domen.py prepni breu-elektro`.
