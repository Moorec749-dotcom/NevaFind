import unittest
from catalog import *
class DryRun(unittest.TestCase):
    def test_drafts(self):
        now=datetime.now(timezone.utc)
        def fixture(p,c,category='games'):
            n=str(100000000000+list(PLATFORMS).index(p))
            row=dict(title=p+' offline fixture',itemId='v1|'+n+'|0',itemLocation={'country':'US'},
                listingMarketplaceId='EBAY_US',price={'currency':'USD'},conditionId='1000',
                leafCategoryIds=[CATEGORIES[category]],buyingOptions=['FIXED_PRICE'],
                itemCreationDate=now.isoformat(),itemEndDate=(now+timedelta(days=2)).isoformat(),
                itemAffiliateWebUrl='https://www.ebay.com/itm/'+n+'?campid='+c)
            return [row,row]
        with tempfile.TemporaryDirectory() as d:
            path=Path(d)/'queue'
            c='0000000000'
            refresh(path,now,c,fixture)
            self.assertEqual(len(fresh(path,now)),3)
            self.assertEqual(refresh(path,now,c,fixture),'not due')
            self.assertEqual(fresh(path,now+timedelta(days=1)),[])
            for platform in PLATFORMS:
                category={'Gaming desktop':'desktops','Gaming laptop':'laptops'}.get(platform,'consoles')
                candidate=fixture(platform,c,category)[0]
                self.assertIsNotNone(validate(candidate,platform,c,now,category),platform)
                self.assertIsNone(validate(candidate,platform,c,now,'games'))
                self.assertIsNone(validate({**candidate,'title':platform+' pirated ROM'},platform,c,now,category))
            original=path.read_bytes()
            with self.assertRaises(ValueError):refresh(path,now+timedelta(days=1),c,lambda p,c,k:[])
            self.assertEqual(original,path.read_bytes())
            row=fixture('PS5',c)[0]
            for key,bad in dict(conditionId='3000',listingMarketplaceId='EBAY_GB',title='PS4',price={'currency':'GBP'},itemAffiliateWebUrl='https://example.org',itemEndDate=now.isoformat()).items():
                self.assertIsNone(validate({**row,key:bad},'PS5',c,now))
            self.assertIsNone(validate(row,'PS5','1111111111',now))
unittest.main()
