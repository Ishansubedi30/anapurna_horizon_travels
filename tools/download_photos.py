"""Save the Wikimedia Commons photos into images/photos/. Run: python tools/download_photos.py"""
import pathlib, re, shutil, time, urllib.parse, urllib.request

root = pathlib.Path(__file__).resolve().parent.parent
media = (root / "js/data/media.js").read_text(encoding="utf-8")
output = root / "images" / "photos"
output.mkdir(parents=True, exist_ok=True)
for key, name in re.findall(r'^\s+(\w+):\["([^"]+)"', media, re.M):
    url = "https://commons.wikimedia.org/wiki/Special:FilePath/" + urllib.parse.quote(name.replace(" ", "_")) + "?width=" + ("1920" if key == "hero" else "960")
    request = urllib.request.Request(url, headers={"User-Agent": "AnnapurnaHorizonWebsite/1.0"})
    try:
        with urllib.request.urlopen(request, timeout=30) as response, open(output / f"{key}.jpg", "wb") as out:
            shutil.copyfileobj(response, out)
        print("saved", key)
    except OSError as error:
        print("FAILED", key, name, error)
    time.sleep(1)
