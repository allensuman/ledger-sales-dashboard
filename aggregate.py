import csv,sys,zipfile,io,json
from collections import Counter
totals=Counter()
with zipfile.ZipFile(sys.argv[1]) as z:
 for file in z.namelist():
  if file=='FMCG_2022_2024.csv':
   for row in csv.DictReader(io.TextIOWrapper(z.open(file))):
    totals[row['date'][:7]]+=int(row['units_sold'])
assert len(totals)==36
json.dump(dict(sorted(totals.items())),open('app/months.json','w'),indent=2)
