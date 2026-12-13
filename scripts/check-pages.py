"""Vergleicht öffentliche Seiten und Assets mit web/, auch bei gzip-Aushandlung."""

import gzip
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from http.client import HTTPException
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, urlopen


def published_paths(root):
    paths = {}
    for file in sorted(root.rglob("*")):
        if not file.is_file() or any(part.startswith(".") for part in file.relative_to(root).parts):
            continue
        path = file.relative_to(root).as_posix()
        paths[path.removesuffix("index.html") if file.name == "index.html" else path] = file
        if file.suffix == ".html":
            # Im HTML stehen zusätzliche URLs mit Inhaltsversion, auch für SQL-Daten.
            for url in re.findall(r'["\'](?:\.\./)*((?:css|js|data|vendor)/[^"\'\s?]+\?v=[0-9a-f]+)', file.read_text()):
                paths[url] = root / url.partition("?")[0]
    return paths


def check(file, url, encoding):
    expected = file.read_bytes()
    request = Request(url, headers={"Accept-Encoding": encoding})
    try:
        with urlopen(request, timeout=15) as response:
            data = response.read()
            if response.headers.get("Content-Encoding", "").lower() == "gzip":
                data = gzip.decompress(data)
        if data != expected:
            return f"{url} ({encoding}): {len(data)} Bytes, erwartet {len(expected)} Bytes mit identischem Inhalt"
    except (OSError, EOFError, HTTPException) as error:
        return f"{url} ({encoding}): {error}"


if __name__ == "__main__":
    paths = published_paths(Path("web"))
    base_url = sys.argv[1].rstrip("/") + "/"
    with ThreadPoolExecutor(max_workers=6) as pool:
        checks = [pool.submit(check, file, base_url + quote(path, safe="/?="), encoding)
                  for path, file in paths.items() for encoding in ("identity", "gzip")]
        errors = [error for task in checks if (error := task.result())]
    print(f"{len(paths)} Adressen geprüft mit identity und gzip. {len(errors)} Abweichungen.")
    for error in errors:
        print(error)
    sys.exit(bool(errors))
