#!/usr/bin/env python3
"""Genera los datos semilla de LECTUCLUB desde los CSV de reseñas del club.

Lee ../lectuclub/resenas-*.csv y escribe:
  - src/seedData.js          (datos para el modo lectura sin Supabase)
  - supabase/seed-reviews.sql (INSERT de las 38 reseñas, textos exactos)

Uso: python3 scripts/generate-seed.py
"""
import csv
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSV_DIR = ROOT.parent / "lectuclub"

BOOKS = [
    {
        "id": "11111111-1111-4111-8111-111111111111",
        "title": "Yo que nunca supe de los hombres",
        "author": "Jacqueline Harpman",
        "status": "read",
        "month": "2026-10",
        "proposed_by": "Carmen Soto",
        "cover_url": "/covers/yo-que-nunca-supe-de-los-hombres.jpg",
        "csv": "resenas-yo-que-nunca-supe-de-los-hombres.csv",
    },
    {
        "id": "22222222-2222-4222-8222-222222222222",
        "title": "Dorayaki",
        "author": "Durian Sukegawa",
        "status": "read",
        "month": "2026-11",
        "proposed_by": "Laura París",
        "cover_url": "/covers/dorayaki.jpg",
        "csv": "resenas-dorayaki.csv",
    },
    {
        "id": "33333333-3333-4333-8333-333333333333",
        "title": "Starside",
        "author": "Alex Aster",
        "status": "selected",
        "month": "2026-12",
        "proposed_by": "Carmen Saltares",
        "cover_url": "/covers/starside.jpg",
        "csv": None,
    },
]

FILES = [
    {"book": 0, "file_name": "Yo que nunca supe de los hombres - Jacqueline Harpman.epub",
     "format": "EPUB", "language": "Español",
     "storage_path": "libros/yo-que-nunca-supe-de-los-hombres-es.epub", "size_bytes": 316304},
    {"book": 1, "file_name": "Dorayaki - Durian Sukegawa.epub",
     "format": "EPUB", "language": "Español",
     "storage_path": "libros/dorayaki-es.epub", "size_bytes": 282748},
    {"book": 2, "file_name": "Starside - Alex Aster.epub",
     "format": "EPUB", "language": "Español",
     "storage_path": "libros/starside-es.epub", "size_bytes": 701871},
    {"book": 2, "file_name": "Starside - Alex Aster (EN).epub",
     "format": "EPUB", "language": "Inglés",
     "storage_path": "libros/starside-en.epub", "size_bytes": 3994507},
]


def parse_timestamp(raw):
    # "2026/11/06 1:59:45 p. m. CET" -> "2026-11-06T13:59:45+01:00"
    m = re.match(r"(\d{4})/(\d{2})/(\d{2})\s+(\d{1,2}):(\d{2}):(\d{2})\s*([ap])\.", raw)
    if not m:
        return None
    y, mo, d, h, mi, s, ap = m.groups()
    h = int(h) % 12 + (12 if ap == "p" else 0)
    return f"{y}-{mo}-{d}T{h:02d}:{mi}:{s}+01:00"


def fix_date(raw):
    raw = (raw or "").strip()
    if raw.startswith("0026-"):
        raw = "2026-" + raw[5:]
    return raw or None


def sql_str(value):
    if value is None:
        return "null"
    return "'" + str(value).replace("'", "''") + "'"


def main():
    reviews = []
    for book in BOOKS:
        if not book["csv"]:
            continue
        with open(CSV_DIR / book["csv"], encoding="utf-8-sig", newline="") as fh:
            for row in csv.DictReader(fh):
                rating = float(row["Del 1 al 5, ¿qué puntuación le das?"].replace(",", "."))
                reviews.append({
                    "book_id": book["id"],
                    "book_title": book["title"],
                    "member_name": row["Nombre lectumiembro"],
                    "start_date": fix_date(row["Fecha inicio lectura"]),
                    "end_date": fix_date(row["Fecha fin lectura"]),
                    "rating": rating,
                    "body": row["De forma breve, ¿qué te ha parecido el libro? Hazme una pequeña reseñita"],
                    "quote": row["Si tuvieras que elegir una frase/cita del libro sería:"],
                    "created_at": parse_timestamp(row["Marca temporal"]),
                })

    seed = {
        "books": [{k: b[k] for k in ("id", "title", "author", "status", "month", "proposed_by", "cover_url")} for b in BOOKS],
        "events": [{
            "id": "44444444-4444-4444-8444-444444444444",
            "event_date": "2026-10-05",
            "title": "Primera lectura del club",
            "description": "«Yo que nunca supe de los hombres» de Jacqueline Harpman, propuesta ganadora de Carmen Soto.",
        }],
        "drawHistory": [
            {"month": b["month"], "book_id": b["id"], "title": b["title"], "author": b["author"],
             "proposed_by": b["proposed_by"], "cover_url": b["cover_url"]}
            for b in BOOKS
        ],
        "files": [
            {"id": f"55555555-5555-4555-8555-55555555555{i}", "book_id": BOOKS[f["book"]]["id"],
             "file_name": f["file_name"], "format": f["format"], "language": f["language"],
             "storage_path": f["storage_path"], "size_bytes": f["size_bytes"]}
            for i, f in enumerate(FILES)
        ],
        "reviews": reviews,
    }

    (ROOT / "src" / "seedData.js").write_text(
        "// Datos reales del club, generados con scripts/generate-seed.py desde los CSV\n"
        "// de reseñas. Se usan en modo lectura cuando no hay Supabase conectado.\n"
        "export const seedData = " + json.dumps(seed, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )

    lines = ["-- Reseñas del club (38), generadas con scripts/generate-seed.py. Textos exactos."]
    for r in reviews:
        lines.append(
            "insert into public.reviews (book_id, member_name, start_date, end_date, rating, body, quote, created_at) values ("
            + ", ".join([
                sql_str(r["book_id"]), sql_str(r["member_name"]), sql_str(r["start_date"]),
                sql_str(r["end_date"]), str(r["rating"]), sql_str(r["body"]),
                sql_str(r["quote"]), sql_str(r["created_at"]),
            ]) + ") on conflict do nothing;"
        )
    (ROOT / "supabase" / "seed-reviews.sql").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"{len(reviews)} reseñas generadas")


if __name__ == "__main__":
    main()
