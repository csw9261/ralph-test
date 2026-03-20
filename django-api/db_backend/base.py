"""Custom SQLite backend using pysqlite3 (newer SQLite bundled)."""
import sys

import pysqlite3

# Inject pysqlite3 as sqlite3 before Django's sqlite3 backend loads
sys.modules["sqlite3"] = pysqlite3
sys.modules["sqlite3.dbapi2"] = pysqlite3

from django.db.backends.sqlite3.base import *  # noqa: E402, F401, F403
from django.db.backends.sqlite3.base import DatabaseWrapper  # noqa: E402, F401
