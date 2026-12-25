import unittest
import tempfile
import json
from datetime import datetime, timedelta, timezone
from pathlib import Path
from amazon_lookup import check
from cadence import enabled, due

MON = datetime(2026, 1, 5, 12, tzinfo=timezone.utc)


class Cadence(unittest.TestCase):
    def test_disabled_requires_separate_approvals(self):
        for provider in ("EBAY", "AMAZON"):
            flag = provider + "_PRODUCTION_APPROVED"
            for env in ({}, {flag:"1"}, {"NEVAFIND_REFRESH":"1"}):
                self.assertFalse(enabled(provider, MON, env))
            env = {flag:"1", "NEVAFIND_REFRESH":"1"}
            self.assertEqual([i for i in range(7) if enabled(provider, MON + timedelta(days=i), env)], [0,2,4,6])
            other = "EBAY" if provider=="AMAZON" else "AMAZON"
            self.assertFalse(enabled(other, MON, env))

    def test_utc_date_boundary_and_rollback(self):
        self.assertTrue(due(MON-timedelta(hours=13),MON))
        self.assertFalse(due(MON-timedelta(hours=1),MON))
        self.assertFalse(due(MON+timedelta(days=1),MON))


class Amazon(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.path = Path(tmp.name)/"check.json"
        self.target = {"ps5-digital-edition":"TEST000000"}
        self.tag = "offline-20"
        self.row = {"asin":"TEST000000","detailPageURL":"https://www.amazon.com/dp/TEST000000?tag=offline-20","itemInfo":{"title":"fixture"}}

    def verify(self, rows, now=MON):
        return check(self.path,now,self.target,self.tag,lambda *_: {"itemsResult":{"items":rows}})

    def test_deduplication_and_retention(self):
        self.verify([self.row])
        record = self.path.read_text()
        self.assertNotIn(self.tag,record)
        self.assertNotIn("fixture",record)
        self.assertNotIn("https",record)
        self.assertEqual(datetime.fromisoformat(json.loads(record)["expires"]), MON+timedelta(hours=24))
        self.assertEqual(self.verify([]),"not due")
        with self.assertRaises(ValueError):
            self.verify([],MON+timedelta(days=2))
        self.assertEqual(record,self.path.read_text())

    def test_wrong_item_market_tag_or_ambiguous_url(self):
        for rows in ([],[self.row,self.row],[dict(self.row,asin="TEST000001")]):
            with self.assertRaises(ValueError):self.verify(rows)
        for old,new in (("TEST000000","TEST000001"),(".com",".ca"),("offline","wrong"),("https:","http:"),("offline-20","offline-20&tag=")):
            with self.assertRaises(ValueError):
                self.verify([dict(self.row,detailPageURL=self.row["detailPageURL"].replace(old,new))])
        self.assertFalse(self.path.exists())

    def test_invalid_or_ambiguous_targets_never_fetch(self):
        for targets in ({},{"category":"TEST000000"},{"ps5-digital-edition":"invalid"},{"ps5-digital-edition":"TEST000000","switch":"TEST000000"}):
            with self.assertRaises(ValueError):check(self.path,MON,targets,self.tag,lambda *_:self.fail("unexpected network"))


if __name__=="__main__":
    unittest.main()
