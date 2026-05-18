"""
Scraper de resultats FCF - Extreu partits de cada jornada i els guarda a Excel.

Ús:
    python scraper_fcf.py

Configura BASE_URL i NUM_JORNADES a la secció de configuració.
"""

import re
import requests
from bs4 import BeautifulSoup
import pandas as pd

# ── CONFIGURACIÓ ─────────────────────────────────────────────────────────────
BASE_URL = "https://www.fcf.cat/resultats/2526/futbol-7/segona-divisio-alevi-s12/grup-15/jornada-{}"
NUM_JORNADES = 30          # Nombre maxim de jornades a intentar
OUTPUT_FILE = "resultats_fcf.xlsx"
# ─────────────────────────────────────────────────────────────────────────────

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0 Safari/537.36"
    )
}


def get_soup(url):
    try:
        r = requests.get(url, headers=HEADERS, timeout=15)
        if r.status_code != 200:
            return None
        return BeautifulSoup(r.text, "html.parser")
    except requests.RequestException as e:
        print("  Error de connexio: {}".format(e))
        return None


def parse_score(text):
    """Retorna (gols_local, gols_visitant) o ('', '') si no troba resultat."""
    m = re.search(r"(\d+)\s*-\s*(\d+)", text)
    if m:
        return m.group(1), m.group(2)
    return "", ""


def scrape_jornada(jornada):
    url = BASE_URL.format(jornada)
    print("Jornada {:>2} - {}".format(jornada, url))
    soup = get_soup(url)
    if soup is None:
        print("  Pagina no disponible, aturant.")
        return []

    partits = []

    # Cada fila de partit es un <tr class="linia">
    files = soup.find_all("tr", class_="linia")

    if not files:
        print("  Sense partits (jornada buida o URL incorrecta).")
        return []

    for tr in files:
        # Equips: <td class="resultats-w-equip">  (n'hi ha 2 per fila)
        equip_tds = tr.find_all("td", class_="resultats-w-equip")
        if len(equip_tds) >= 2:
            equip_local = equip_tds[0].get_text(strip=True)
            equip_visitant = equip_tds[1].get_text(strip=True)
        else:
            equip_local, equip_visitant = "?", "?"

        # Resultat: <td class="resultats-w-resultat"> — només si l'acta esta tancada
        resultat_td = tr.find("td", class_="resultats-w-resultat")
        gols_local, gols_visitant, resultat = "", "", "Pendent"
        if resultat_td and "ACTA TANCADA" in resultat_td.get_text():
            text = resultat_td.get_text(" ", strip=True)
            gols_local, gols_visitant = parse_score(text)
            if gols_local != "":
                resultat = "{} - {}".format(gols_local, gols_visitant)

        partits.append({
            "Jornada": jornada,
            "Equip Local": equip_local,
            "Gols Local": gols_local,
            "Gols Visitant": gols_visitant,
            "Equip Visitant": equip_visitant,
            "Resultat": resultat,
        })

    print("  {} partits extrets.".format(len(partits)))
    return partits


def main():
    tots_els_partits = []

    for jornada in range(1, NUM_JORNADES + 1):
        partits = scrape_jornada(jornada)
        tots_els_partits.extend(partits)

    if not tots_els_partits:
        print("\nNo s'han trobat partits. Revisa BASE_URL i NUM_JORNADES.")
        return

    df = pd.DataFrame(
        tots_els_partits,
        columns=["Jornada", "Equip Local", "Gols Local", "Gols Visitant", "Equip Visitant", "Resultat"],
    )

    with pd.ExcelWriter(OUTPUT_FILE, engine="openpyxl") as writer:
        # Full resum amb tots els partits
        df.to_excel(writer, sheet_name="Tots els partits", index=False)

        # Un full per jornada
        for jornada, grup in df.groupby("Jornada"):
            full_nom = "Jornada {}".format(jornada)
            grup.drop(columns="Jornada").to_excel(
                writer, sheet_name=full_nom, index=False
            )

        # Format: amplada automatica de columnes
        for sheet in writer.sheets.values():
            for col in sheet.columns:
                max_len = max(
                    len(str(cell.value)) if cell.value else 0 for cell in col
                )
                sheet.column_dimensions[col[0].column_letter].width = max_len + 4

    print("\nFitxer guardat: {}".format(OUTPUT_FILE))
    print("Total partits: {}".format(len(df)))
    print("Jornades: {}".format(df["Jornada"].nunique()))


if __name__ == "__main__":
    main()
