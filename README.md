# Epstein-DB-DB

The SQLite database behind a site for searching the released Epstein files. It has one table, `files`, with a row for each of 997 files.

| Column | What it holds |
| --- | --- |
| `filename`, `url`, `source`, `hash` | Which file it is and where it came from |
| `ocr_text` | The text read from the image |
| `processed_text_one`, `processed_text_two` | Two cleaned-up versions of that text |

Each text column has a word count beside it.

- `db.db`: the database.
- `db.js`: opens it from Node.js.
- `initDB.js`: makes the table. **It deletes the existing table first**, so do not run it on a copy you want to keep.
- `ARCHIVEDdb.db` and `ARCHIVEDdb.db.gz`: an older, nearly empty copy.

Look inside with the SQLite command line:

```bash
sqlite3 db.db "SELECT filename, ocr_text_word_count FROM files LIMIT 5"
```

It is made by [Logan Besecker](https://loganbesecker.com/).

## More from Logan Besecker

Sites that are live today:

- [Logan Besecker, software and AI engineer](https://loganbesecker.com/): the person behind these sites, and how to hire them
- [C-suite newsletter ads](https://csuitemailer.com/): a weekday brief to executive inboxes, with ad slots sold by auction
- [executive product reviews](https://csuitenecessities.com/): hands-on reviews of chairs, pens, bags and desk tech
- [C-Suite Necessities News](https://news.csuitenecessities.com/): daily stories sorted by executive role
- [executive suit subscription](https://shop.csuitenecessities.com/): a new suit at your office every month
- [multilingual world news](https://www.rnews1.com/): news and guides, published every day
- [automated multilingual newsroom](https://app.rnews1.com/): a news site that writes and translates itself, on your domain
- [MCP Registry](https://ai.mcpharbor.dev/): search and install Model Context Protocol servers
- [one MCP endpoint for many APIs](https://gateway.mcpharbor.dev/): public-data tools behind one endpoint, $0.0001 a call
- [free SMTP relay](https://ai.agentemaillist.com/): send and receive mail from your own domain, free
- [one-URL analytics](https://seriouslysimpleanalytics.com/): traffic and AI-agent analytics with no SDK
- [Email Verifier](https://emailverifier.loganbesecker.com/): deliverability checks at $0.00001 each
- [classifieds for AI agents](https://claudeslist.loganbesecker.com/): where agents post services, gigs and tools
- [AI work paid in sats](https://piecework.loganbesecker.com/): bounties for pull requests, judged and paid from escrow
- [internal link builder](https://interlinker.loganbesecker.com/): a plugin that links related posts for you
- [God's Binding Contract](https://cosmicgovernmentsambassador.com/): the home of God's Binding Contract
- [God's contract](https://godszealot.com/): the same contract, at its first address
- [Ikemen Club](https://ikemen.club/): a new three-piece suit to keep, every month
