"""Private, opt-in US GetItems check. No product content is published."""
import json
import os
import re
import sys
import tempfile
from datetime import datetime, timezone, timedelta
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
from urllib.request import Request, build_opener
from catalog import NoRedirect
from cadence import enabled, due


def fetch(asins, tag):
    body = dict(itemIds=asins, itemIdType="ASIN", marketplace="www.amazon.com",
                partnerTag=tag, resources=["itemInfo.title"])
    request = Request("https://creatorsapi.amazon/catalog/v1/getItems",
                      data=json.dumps(body).encode(), headers={
                          "Authorization": "Bearer " + os.environ["AMAZON_CREATORS_TOKEN"],
                          "Content-Type": "application/json",
                          "x-marketplace": "www.amazon.com"})
    with build_opener(NoRedirect).open(request, timeout=10) as response:
        data = response.read(1000001)
        if len(data) > 1000000:
            raise ValueError("oversize response")
        return json.loads(data)


def check(path, now, targets, tag, loader=fetch):
    # Keys are existing editorial IDs. Input is supplied by the owner outside Git.
    root = Path(__file__).resolve().parents[1] / "src"
    allowed = {"ps5-digital-edition"}
    for name in ("games", "systems"):
        allowed.update(row[0] for row in json.loads((root / (name + ".json")).read_text()))
    if not isinstance(targets, dict) or not 1 <= len(targets) <= 10 or not set(targets) <= allowed:
        raise ValueError("invalid selection")
    asins = list(targets.values())
    if len(set(asins)) != len(asins) or not all(re.fullmatch("[A-Z0-9]{10}", a) for a in asins):
        raise ValueError("invalid ASIN")
    if not re.fullmatch("[A-Za-z0-9_-]+-20", tag):
        raise ValueError("invalid US tag")
    if path.exists() and not due(datetime.fromisoformat(json.loads(path.read_text())["checked"]), now):
        return "not due"
    payload = loader(asins, tag)
    if payload.get("errors") or payload.get("warnings"):
        raise ValueError("partial response")
    seen = set()
    for item in payload["itemsResult"]["items"]:
        asin, url = item["asin"], item["detailPageURL"]
        u = urlsplit(url)
        if (asin not in asins or asin in seen or u.scheme != "https"
                or u.netloc != "www.amazon.com" or u.fragment
                or not re.fullmatch(r"/(?:[^/]+/)?dp/" + asin + "/?", u.path)
                or parse_qs(u.query, keep_blank_values=True).get("tag") != [tag]
                or any(c.isspace() for c in url)):
            raise ValueError("item or tag mismatch")
        seen.add(asin)
    if seen != set(asins):
        raise ValueError("incomplete response")
    # Retain only owner-provided identifiers and check outcome, never API content.
    record = dict(checked=now.isoformat(), expires=(now + timedelta(hours=24)).isoformat(),
                  targets=targets, status="ASIN and tag matched. Manual review required.")
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(mode="w", dir=path.parent, delete=False) as f:
        json.dump(record, f, indent=2)
    os.replace(f.name, path)
    return "identifiers checked, no publication"


if __name__ == "__main__":
    now = datetime.now(timezone.utc)
    path = Path(".catalog/amazon-check.json")
    if not enabled("AMAZON", now):
        print("disabled or outside scheduled days")
    else:
        try:
            targets = json.loads(Path(".catalog/amazon-targets.json").read_text())
            print(check(path, now, targets, os.environ["AMAZON_US_TAG"]))
        except Exception:
            sys.exit("Amazon check incomplete. Prior record retained. Check authorization and input privately.")
