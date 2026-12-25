"""No scheduler is installed. Called by a private runner only after approval."""
import os
from datetime import timezone

DAYS = {0, 2, 4, 6}  # Monday, Wednesday, Friday, Sunday


def enabled(provider, now, env=None):
    env = os.environ if env is None else env
    return (
        provider in {"AMAZON", "EBAY"}
        and env.get("NEVAFIND_REFRESH") == "1"
        and env.get(provider + "_PRODUCTION_APPROVED") == "1"
        and now.tzinfo is not None
        and now.astimezone(timezone.utc).weekday() in DAYS
    )


def due(last, now):
    return (last.tzinfo is not None and last <= now and
            last.astimezone(timezone.utc).date() < now.astimezone(timezone.utc).date())
