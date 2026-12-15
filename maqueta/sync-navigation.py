"""Keep the static local pages in sync with navigation.html (no runtime fetch)."""
from pathlib import Path
import re
import sys

root = Path(__file__).resolve().parent
fragment = (root / 'navigation.html').read_text().rstrip()
shared = '  <!-- Shared navigation:start -->\n' + fragment + '\n  <!-- Shared navigation:end -->'
pattern = re.compile(r'(?:  <!-- Shared navigation:start -->\n)?  <aside class="offer-banner".*?  </header>(?:\n  <!-- Shared navigation:end -->)?', re.S)
check_only = '--check' in sys.argv
outdated = []

for name in ('solutions.html', 'resources.html', 'pricing.html'):
    path = root / name
    current = path.read_text()
    updated, count = pattern.subn(lambda _: shared, current)
    if count != 1:
        raise SystemExit(f'{name}: expected exactly one navigation block')
    if updated != current:
        outdated.append(name)
        if not check_only:
            path.write_text(updated)

if check_only and outdated:
    raise SystemExit('Navigation needs syncing: ' + ', '.join(outdated))
print('Navigation matches on Solutions, Resources, and Pricing.' if not outdated or check_only else 'Updated navigation: ' + ', '.join(outdated))
