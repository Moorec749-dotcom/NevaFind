"""Private review queue only. Never writes to the storefront."""
from cadence import enabled, due
import json, os, re, sys, tempfile
from pathlib import Path
from datetime import datetime, timezone, timedelta
from urllib.parse import urlencode, urlsplit, parse_qs
from urllib.request import Request, build_opener, HTTPRedirectHandler

PLATFORMS = {'PS5':r'\b(?:PS5|PlayStation 5)\b','PS4':r'\b(?:PS4|PlayStation 4)\b','Xbox Series':r'\bXbox Series\b'}
DEFAULT=tuple(PLATFORMS)
PLATFORMS.update({
 'Nintendo Switch':r'\bNintendo Switch\b(?!\s*2)',
 'Nintendo Switch 2':r'\bNintendo Switch 2\b',
 'Steam Deck':r'\bSteam Deck\b',
 'PS1':r'\b(PS1|PlayStation 1)\b','PS2':r'\b(PS2|PlayStation 2)\b','PS3':r'\b(PS3|PlayStation 3)\b',
 'Original Xbox':r'\bOriginal Xbox\b','Xbox 360':r'\bXbox 360\b','Xbox One':r'\bXbox One\b',
 'NES':r'\bNES\b','SNES':r'\bSNES\b','Nintendo 64':r'\b(Nintendo 64|N64)\b',
 'GameCube':r'\bGameCube\b','Wii':r'\bWii\b(?!\s*U\b)',
 'Nintendo DS':r'\bNintendo DS\b','Nintendo 3DS':r'\bNintendo 3DS\b',
 'Sega Genesis':r'\bSega Genesis\b','Dreamcast':r'\bDreamcast\b',
 'Gaming desktop':r'\bGaming desktop\b','Gaming laptop':r'\bGaming laptop\b'})
CATEGORIES={'games':'139973','consoles':'139971','desktops':'179','laptops':'177'}
def supported(platform,category):
    pc={'Gaming desktop':'desktops','Gaming laptop':'laptops','Steam Deck':'consoles'}
    return platform in PLATFORMS and (category==pc[platform] if platform in pc else category in ('games','consoles'))

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self,*args):
        return None

def fetch(platform, campaign, category):
    params = urlencode(dict(q=platform,category_ids=CATEGORIES[category],sort='newlyListed',limit=25,
        filter='itemLocationCountry:US,conditions:{NEW},buyingOptions:{FIXED_PRICE}'))
    req = Request('https://api.ebay.com/buy/browse/v1/item_summary/search?'+params,headers={
        'Authorization':'Bearer '+os.environ['EBAY_BROWSE_TOKEN'],
        'X-EBAY-C-MARKETPLACE-ID':'EBAY_US',
        'X-EBAY-C-ENDUSERCTX':'affiliateCampaignId='+campaign})
    with build_opener(NoRedirect).open(req,timeout=10) as response:
        payload=json.loads(response.read(1000001))
    if payload.get('errors') or payload.get('warnings'):
        raise ValueError('review API response')
    return payload['itemSummaries'][:25]

def validate(item,platform,campaign,now,category='games'):
    if not supported(platform,category):return
    try:
        title=item['title'].strip()
        if not title or len(title)>100 or re.search(r'code only|case only|account|manual only|pre.?order|empty|bootleg|replica|reproduction|roms?\b|jailbreak|modded|emulator|parts only|console box only',title,re.I):
            return
        if [p for p,rx in PLATFORMS.items() if re.search(rx,title,re.I)] != [platform]:
            return
        if (item['listingMarketplaceId']!='EBAY_US' or item['itemLocation']['country']!='US'
            or item['price']['currency']!='USD' or item['conditionId']!='1000'
            or 'FIXED_PRICE' not in item['buyingOptions'] or CATEGORIES[category] not in item['leafCategoryIds']):
            return
        url=item['itemAffiliateWebUrl']
        u=urlsplit(url)
        if u.scheme!='https' or u.netloc not in ('www.ebay.com','ebay.com') or parse_qs(u.query,keep_blank_values=True).get('campid')!=[campaign]:
            return
        ident=item['itemId'].split('|')[1]
        if u.fragment or any(c.isspace() for c in url) or not re.fullmatch('[0-9]{9,15}',ident) or not re.fullmatch(r'/itm/(?:[^/]+/)?'+ident+'/?',u.path):
            return
        created=datetime.fromisoformat(item['itemCreationDate'].replace('Z','+00:00'))
        end=datetime.fromisoformat(item['itemEndDate'].replace('Z','+00:00'))
        if not now-timedelta(days=7)<=created<=now<end:
            return
        return dict(id=ident,title=title,category=category,platform=platform,url=url,listed=created.isoformat(),
            expires=min(end,now+timedelta(hours=24)).isoformat(),source='eBay Browse EBAY_US',condition='New')
    except (ValueError,KeyError,IndexError,TypeError,AttributeError):
        return

def fresh(path,now):
    if not path.exists():return []
    return [r for r in json.loads(path.read_text())['rows'] if datetime.fromisoformat(r['expires'])>now]

def refresh(path,now,campaign,loader=fetch,platforms=DEFAULT,category="games"):
    if not 1<=len(platforms)<=3 or len(set(platforms))!=len(platforms) or not all(supported(p,category) for p in platforms):raise ValueError("unsupported batch")
    if not re.fullmatch('[0-9]{6,15}',campaign):
        raise ValueError('invalid settings')
    if path.exists():
        last=datetime.fromisoformat(json.loads(path.read_text())['checked'])
        if not due(last,now):return 'not due'
    rows={}
    for platform in platforms:
        valid=[r for i in loader(platform,campaign,category)[:25] if (r:=validate(i,platform,campaign,now,category))]
        if not valid or any(r['id'] in rows for r in valid):raise ValueError('incomplete or ambiguous refresh')
        rows.update({r['id']:r for r in valid})
    result=sorted(rows.values(),key=lambda r:r['listed'],reverse=True)
    path.parent.mkdir(mode=0o700,parents=True,exist_ok=True)
    with tempfile.NamedTemporaryFile(mode='w',dir=path.parent,delete=False) as f:
        json.dump(dict(checked=now.isoformat(),rows=result),f,indent=2)
    os.replace(f.name,path)
    return 'private drafts refreshed'

if __name__=='__main__':
    category=os.getenv('CATALOG_CATEGORY','games')
    platforms=tuple(os.getenv('CATALOG_PLATFORMS',','.join(DEFAULT)).split(','))
    if category not in CATEGORIES or not 1<=len(platforms)<=3 or not all(supported(p,category) for p in platforms):sys.exit('Invalid catalog selection')
    path=Path('.catalog')/(category+'-'+'-'.join(platforms).replace(' ','_')+'.json')
    now=datetime.now(timezone.utc)
    if '--show' in sys.argv:
        print(json.dumps(fresh(path,now),indent=2))
    elif not enabled('EBAY',now):
        print('disabled or outside scheduled days')
    else:
        try:print(refresh(path,now,os.environ['EPN_CAMPAIGN_ID'],platforms=platforms,category=category))
        except Exception:
            sys.exit('Refresh failed. Prior queue retained. Check access, response fields and settings privately.')
