# Car Battery Xpress website

    npm install      # first time only
    npm run dev      # preview at http://localhost:4321
    npm run phone    # builds the site and gives a Network address to open on a phone on the same Wi-Fi
    npm run build    # creates the finished site in dist/ and lists what is still missing

- `src/data/site.ts`: phone, WhatsApp, hours, address, map, stats, areas, delivery facts, exchange values, reviews
- `src/data/products.csv`: the real product list, see below. Samples show while it is empty
- `src/data/categories.ts`: text and filters on the category pages
- `src/data/policies.ts`: warranty, returns and privacy text. Draft until the client approves it
- `src/data/makes.ts`: car makes and models
- `src/assets/photos/`: stock photos
- `src/assets/shop/`: `shopfront.jpg`, `team.jpg` and `counter.jpg`. They appear on their own
- `src/assets/products/`: product photos, named brand, model, number: `exide-abc-35-1.jpg`, `exide-abc-35-2.jpg`. For combos, `exide-abc-900-combo-1.jpg`. They appear on their own

Search for `PLACEHOLDER` to find content still to be supplied.
Price filters and price sorting appear once a category has prices.
Car search shows matches once products list the cars they fit (`fits`).

To go live, follow [LAUNCH.md](LAUNCH.md).

## Product list

The client fills in `../Car Battery Xpress product list.xlsx`. Open its Products sheet, save it as "CSV UTF-8", and replace `src/data/products.csv` with that file.
You can also edit `products.csv` directly with the short column names below.
The row order is the "Most popular" order. If something is wrong, `npm run build` names the row.

| Column | What to enter |
|---|---|
| type | car, inverter, ups or combo |
| brand, model | As on the battery |
| kind | UPS only: Battery only or Full system |
| ah, va, volts, months | Numbers only. months is the warranty |
| terminal | Car only: Left side or Right side, for the positive terminal |
| size, weight | As text, for example 197 × 129 × 227 mm and 10 kg |
| price | Without exchange, in rupees |
| exchange_price | With the old battery |
| fits | Car only: `Hyundai: Creta, i20; Kia: Seltos`. Names as in `makes.ts` |

Changing a brand or model name changes that product's web address.
