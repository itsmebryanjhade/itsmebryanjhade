import json
import os
import urllib.request
from pathlib import Path

QUERY = """query($login:String!) { user(login:$login) { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { contributionCount date } } } } } }"""
LOGIN = "itsmebryanjhade"
TOKEN = os.environ["GITHUB_TOKEN"]

request = urllib.request.Request(
    "https://api.github.com/graphql",
    data=json.dumps({"query": QUERY, "variables": {"login": LOGIN}}).encode(),
    headers={"Authorization": f"Bearer {TOKEN}", "Content-Type": "application/json", "User-Agent": "profile-readme"},
)
with urllib.request.urlopen(request) as response:
    payload = json.load(response)

if payload.get("errors"):
    raise RuntimeError(payload["errors"])

calendar = payload["data"]["user"]["contributionsCollection"]["contributionCalendar"]
weeks = calendar["weeks"][-53:]
counts = [day["contributionCount"] for week in weeks for day in week["contributionDays"]]
maximum = max(counts, default=0)

def level(count):
    if count == 0 or maximum == 0:
        return 0
    ratio = count / maximum
    if ratio <= .2:
        return 1
    if ratio <= .45:
        return 2
    if ratio <= .7:
        return 3
    return 4

colors = ["#1a1a1d", "#3a3a40", "#6b6b73", "#a1a1aa", "#f4f4f5"]
cells = []
for column, week in enumerate(weeks):
    for row, day in enumerate(week["contributionDays"]):
        x, y = 37 + column * 16, 92 + row * 16
        delay = (column + row) * .012
        cells.append(
            f'<rect x="{x}" y="{y}" width="11" height="11" rx="3" fill="{colors[level(day["contributionCount"])]}" '
            f'style="opacity:0;animation:cell .35s ease-out {delay:.3f}s forwards"><title>{day["date"]}: {day["contributionCount"]} contributions</title></rect>'
        )

SERIF = "'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif"
MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace"
legend = "".join(f'<rect x="{744 + i * 16}" y="226" width="11" height="11" rx="3" fill="{c}"/>' for i, c in enumerate(colors))
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="920" height="270" viewBox="0 0 920 270" role="img" aria-labelledby="title desc">
<title id="title">GitHub contribution activity</title><desc id="desc">{calendar["totalContributions"]} contributions in the last year.</desc>
<style>@keyframes cell{{from{{opacity:0;transform:translateY(5px)}}to{{opacity:1;transform:translateY(0)}}}}@media(prefers-reduced-motion:reduce){{rect{{animation:none!important;opacity:1!important}}}}</style>
<defs><linearGradient id="rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".4" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".03"/></linearGradient></defs>
<rect x=".75" y=".75" width="918.5" height="268.5" rx="20" fill="#0c0c0d" stroke="url(#rim)" stroke-width="1.5"/>
<text x="36" y="54" fill="#f4f4f5" font-family="{SERIF}" font-size="26">Activity</text>
<text x="884" y="52" text-anchor="end" fill="#85858f" font-family="{MONO}" font-size="11" letter-spacing="2">LAST 12 MONTHS</text>
<path d="M36 70H884" stroke="#222226"/>
{''.join(cells)}
<text x="36" y="238" fill="#f4f4f5" font-family="{SERIF}" font-size="26" font-style="italic">{calendar["totalContributions"]}</text>
<text x="{48 + len(str(calendar["totalContributions"])) * 14}" y="236" fill="#85858f" font-family="{MONO}" font-size="11" letter-spacing="2">CONTRIBUTIONS · CONSISTENCY OVER VANITY</text>
<text x="734" y="236" text-anchor="end" fill="#85858f" font-family="{MONO}" font-size="11">Less</text>{legend}<text x="830" y="236" fill="#85858f" font-family="{MONO}" font-size="11">More</text>
</svg>'''
Path("assets/contributions.svg").write_text(svg, encoding="utf-8")
