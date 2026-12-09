@AGENTS.md

# Project rules (set by the owner – follow them on every task)

YourHome.asia – property portal for Cambodia (Phnom Penh first): rent, buy and rooms. Live at https://yourhome.asia
(www redirects to it). Vercel project `yourhome-asia` (team eleon / study-and-work), plain static site, no build step.
Data lives in the shared Supabase project "eleon" (same as the Study and Work portal) in `yh_`-prefixed tables only –
never touch the Study tables. When a new standing rule is agreed with the owner, add it here.

## Working style
- SPEED (2026-11-27, owner: Facebook-ad visitors left before the page showed): Leaflet loads ASYNC (index.html) and its CSS non-blocking
  (media=print onload) – a map waits for it with needL() in app.js (search map view, post form); never make leaflet.js blocking again.
  vercel.json "regions": ["fra1"] – the functions run next to the Supabase database (eu-central-1).
- JS CACHE (2026-11-27): index.html loads /app.js?v=… (script + modulepreload, same value) – raise it when app.js changes in a way phones must see.
- PAGE CACHE (owner, 2026-11-27 "chrome-ban nem frissül"): api/page.js sends the browser Cache-Control 'public, max-age=0, must-revalidate'
  (NEVER stale-while-revalidate there – Chrome then shows the old page); the edge cache lives only in Vercel-CDN-Cache-Control.
- CSS CACHE: index.html loads styles.css / header.css / fonts.css with ?v=… – RAISE the version of every CSS file you change in the
  same commit (lesson 2026-11-27: phones kept the old styles and the owner saw no change).
- The owner writes in Hungarian; answer in Hungarian. Cambodia offers 8 languages (owner, 2026-11-26 13:30: German, Czech, Polish, Hungarian taken off, Vietnamese added; 13:34 Japanese taken off; 2026-11-27 13:30: THAI OFF, JAPANESE BACK – "Legyen a japán!"): English, Khmer, Chinese, French, Japanese, Russian, Vietnamese, Korean (i18n.js T + NL + T.vi; agents.js TX; bot api/_tgx.js T). The de/cs/pl/hu/th texts stay in the files for the later European portals but are not offered here (a stored de/cs/pl/hu/th choice falls back to English; the bot still answers Thai Telegram users in Thai). A NEW text key needs all 8 – a missing one falls back to English.
- The owner tests live: finished work goes straight to production on yourhome.asia – no temporary preview links.
- Design is approved: never change layout, classes or styles unless asked. Copy changes keep the design.
- Everything must work over HTTPS (SSL is automatic on Vercel).

## Design (owner, 2026-11-24)
- Structure copies vietrent.net (portal look), but in Cambodian flag colours: royal blue #032EA1 (main), red #E00025
  (accents: TOP badge, prices, Post buttons), white background.
- LOGO = IMAGE (owner, 2026-11-26: "Logo – rakd fel"): header AND footer show /logo.png (the owner's YourHome.asia CAMBODIA logo,
  transparent background, 420×157; replaced by the owner's new version 2026-11-27) as img.brand-img – header 46px tall (phones 38px, ≤379px 34px, ≤339px 29px – owner 2026-11-27: "picivel nagyobb"), footer 58px
  (phones 50px); sizes at the end of fonts.css. Phones: .hdr .logo keeps the OLD logo width (min-width 146px) so the Menu button stays as wide as before (owner 10:36: "a menüt nem kell ennyire széthúzni"). MENU BUTTON = FIXED 64px on phones (56px under hfit1), the button group right-aligned – it never stretches to fill the row (owner 2026-11-26 16:17: "miért ekkora böszme nagy most a menü gomb?" – it had grown to 99px after the flag left the language button; end of header.css). Favicon / app icons = the roof from that logo: favicon.ico, icon-192.png,
  icon-512.png, apple-touch-icon.png (manifest.json); schema Organization logo = /logo.png. This REPLACES the drawn SVG house +
  "www.yourhome.asia / CAMBODIA" text logo described in the next line (kept only as history).
- Header: small white header like the Study portal – NO coloured top strip. (Old) Logo = house in Cambodian blue/red/blue inside a white rounded square + TWO lines centred vertically next to it: "www.yourhome.asia" (menu-name type 13px / 500, phones 12px / 600) and under it red "CAMBODIA" in spaced capitals 11px / 700 (phones 10px), CENTRED under line 1 (owner 20:37 / 20:39; .brand .b1 + em, end of fonts.css), header AND footer (owner, 2026-11-24; header.css + fonts.css .brand; phones: 12px text, 26px house – owner 21:12), language button
  (flag + code; see LANGUAGE PICKER below), round icons (contact, account), red "+ Post listing" button, "Menu" button with a dropdown (the word "Menu" shows on phones too – owner 21:29).
  PHONES (owner, 2026-11-25 11:09: "told az ikonokat balra, legyen a menügomb nagyobb… a csíkok helyére írd ki, hogy menü"): the header
  buttons start right after the logo and the Menu button fills the rest of the row, showing ONLY the word "Menu" (no three-line
  icon, never hidden by hfit2); the header Account icon is hidden on phones (end of header.css).
  Language pill: own small chevron close to the code with room after it (owner, 2026-11-24). "Become a partner" (white pill,
  → #/partners) sits right before Menu on screens over 980px; narrower screens have it in the Menu list (owner, 2026-11-24).
  "New projects" (white pill → #/projects) sits before it on screens over 1180px, and is the 2nd Menu item + a footer link.
- HEADER SLOGAN = HOME LINK (owner, 2026-12-09: "szlogenre kattintva home oldal, mármint kambodzsai"): the .hdr-tag slogan next to the
  logo (PC/tablet) is an <a href="/"> to the Cambodian homepage, same look (grey text, no underline).
- FOOTER = STUDY PORTAL FOOTER (owner, 2026-11-24: "profi lábléc… Terms and Conditions… Facebook, Telegram, WhatsApp, Viber…
  mint a Study portálon"): index.html footer.yft – brand column (logo, one line, phone +855 96 306 8590, info@yourhome.asia,
  Phnom Penh, reply line) · Find a home (incl. New projects) · For advertisers (Become a partner → #/partners) · "Chat with us" (brand-coloured pills Telegram t.me/+855963068590,
  WhatsApp wa.me/855963068590, Facebook + red Post listing; NO VIBER anywhere on the site – owner, 2026-11-27: "vedd már ki a vibert!!!!!")
  FOLLOW ROW (owner, 2026-11-27 09:48: "pont hogy egy sorban kéne lennie… szöveget, ami kitölti a sor szélességét"): the "Follow us on
  Facebook" + "Join us on Telegram" pills are NOT in the brand column any more – own full-width pale-blue band (.yft-folrow, inside a .wrap)
  under the link columns, above Popular areas: title "Never miss a new home" + one line (ft_folT / ft_folS, 9 languages) on the left, the
  two pills side by side on the right; phones: text above, pills under it. styles.css "FOLLOW ROW". · bottom row © · Terms and Conditions · Privacy Policy ·
  Support + safety line. The same number is the owner's Telegram and WhatsApp. Facebook shows "coming soon" until
  its page link is filled in (href + remove data-soon). The Support page reuses the chat pills. Texts: FT block in i18n.js;
  styles "FOOTER" in styles.css, sizes at the end of fonts.css; phones: link columns two side by side.
  RICHER (owner, 2026-11-24 20:18: "about us… profi portáltervezők, profi ingatlanosok… study stílusra"): + "Follow us" round
  brand icons (Facebook, Telegram channel, Instagram, TikTok, YouTube – "coming soon" bubble until a link is filled in) and a
  → FOLLOW = FACEBOOK + TELEGRAM (owner, 2026-11-27 13:56: "vedd ki az 5 ikont, csak a Facebookot… Follow us on Facebook… alá a Telegramot"):
  the five round icons are gone; .yft-fol = a full-width blue "Follow us on Facebook" row (facebook.com/yourhomeasia, logo) with the
  "Join us on Telegram" row UNDER it ([data-tgch] card). Keys ft_followFb / ft_joinTg (i18n.js FOL). The Chat-with-us Facebook pill is live too.
  ONE ROW (owner, 2026-11-27 14:02: "a két gomb egy sorba legyen… ne legyen sok üres hely"): the two pills share one row (max 440px),
  text wraps to two lines in a narrow column; on PC (>1100px) the brand column is wider (1.75fr) so they fit. End of styles.css.
  TWO-LINE PILLS (owner, 2026-11-27 14:10): each pill only as wide as its text, ~20% taller with room above/below the text: line 1
  "Follow us" (ft_fl1), line 2 "on Facebook" / "on Telegram" (ft_onFb / ft_onTg, i18n.js FOL2); the Telegram pill's line 1 is "Join us" (ft_tg1, owner 14:14) – .yft-fl-t b / em.
  Company column: About us (#/about), How it works (#/how), Safety tips (#/safety), FAQ (#/faq), Contact us, Terms, Privacy.
  Those pages are PAGES in app.js (English, no invented numbers), styles .ab-* (kicker, H1 with a red word, cards, blue CTA band).
  FOOTER LINKS LIKE MVP VIETNAM (owner, 2026-11-26: "mehet"): SIX columns on PC – brand (+ "Popular areas" district pills under the
  contacts) · For rent · For sale · For advertisers · Company · Chat with us (chat pills one per row on PC). The For rent / For sale
  type links (Apartments, Condos, Hotels…) and the district pills are filled by api/page.js footerLinks() from the LIVE listings
  (markers <!--ft:rent/sale/areas--> in index.html, cached 2 min) – only landing pages that have listings, max 12 pills, most listings
  first; a pill opens rent, else buy / rooms / daily. Labels ftp_<type> / ft_forRent… in i18n.js (FT2). "Saved listings" and
  Styles: "FOOTER LINKS LIKE MVP" block in styles.css.
  POPULAR AREAS = OWN ROW (owner, 2026-11-26 07:32: "legyen kicsit sötétebb… és egy sorban"): not in the brand column any more –
  div.yft-pop under the link columns (above the © row): "Popular areas" + the pills on ONE line, darker pills (border #AEB9CF,
  text #0F172A, 500); they wrap only when they no longer fit (phones: title above, pills wrap). styles.css "POPULAR AREAS" block.
  POPULAR SEARCHES (owner, 2026-11-26: "több link… rent apartment in Phnom Penh… mehet"): row div.yft-ps under Popular areas –
  "Popular searches" + up to 12 small grey keyword links ("Apartments for rent in Phnom Penh", "Homes for rent in BKK1", "Property for
  sale in Chroy Changvar"…) with dots between them; ONLY landing pages with live listings (type pages of Phnom Penh first, then
  districts, then other cities; most listings first) – api/page.js footerLinks() fills <!--ft:ps-->. Translated in the browser:
  data-ps = template ps_* in i18n.js FT2 ({x} = ftp_<type>, {p} = place), applied next to data-i18n in app.js. A wrapped line never
  starts with a dot (clipped 19px). styles.css "POPULAR SEARCHES" block.
  → REPLACED BY THE FOR SALE | FOR RENT GRID (owner, 2026-11-26 07:46, realestate.com.kh footer: "mehet"): the .yft-ps row now holds
  tabs "Real estate for sale | for rent", type tabs (sale: All · Apartments · Condos · Houses · Villas · Commercial property · Land;
  rent: … · Studios instead of Land) and a grid of keyword links ("Apartments for sale in BKK1"; PC 4 columns, tablet 3, phones 1,
  max 24). PURE-CSS TABS (radio inputs .sxr + labels; every link is in the server HTML so Google sees them all). Cities Phnom Penh ·
  Siem Reap · Sihanoukville · Kampot · Battambang always (+ any city with listings); districts only with live listings – UNTIL
  FULL_AT = 100 REAL (non-demo) LISTINGS, then every Phnom Penh district (app.js DISTRICTS) shows (owner 07:47: "változzon meg amikor
  lesz 100+ hirdetésünk"; a weekly scheduled task also checks it). A link = its landing page when it has listings, else the deal page
  filtered (?city=&type= / &q=). NEW LANDING LEVEL /<deal>/<city>/<district>/<type> (e.g. /buy/phnom-penh/bkk1/apartment –
  landings(), api/page.js, router.js toPath/toHash, sitemap). Texts sx_* + ps_* in i18n.js FT2. styles.css "FOR SALE | FOR RENT GRID".
  EVERY LINK COLUMN = 8 ROWS (owner, 2026-11-26: "egészítsd ki… legyen egységes – mehet a commercial is"): For rent = Apartments ·
  Condos · Houses · Villas · Commercial property · Rooms for rent · Daily rentals · All rentals; For sale = Condos · Apartments ·
  Houses · Villas · Land · Commercial property · New projects · All properties for sale; For advertisers = Post a listing – free ·
  Post your project · Become a partner · Agents & agencies · Get verified · My dashboard · Telegram alerts · Help & support;
  Company 8 as before. The type rows are FIXED: landing page when it has live listings, else /<deal>?type=<type> (canonical =
  the deal page). COMMERCIAL = office + shophouse (COMMERCIAL in app.js and api/_seo.js; type=commercial filter, landing
  /rent|buy/<city>/commercial "Commercial property", router TYPE_SLUGS).
- Bottom menu = the Study portal's bottom bar (owner, 2026-11-24: "legyen olyan mint a study portálon + gomb a posztoláshoz
  akármikor"), EVERY screen (phone, tablet, PC), every page: centred, max 400px, rounded top, pale-blue bar, labels 11px / 600,
  icons 21px; six equal columns Home · Saved · Telegram · Post (red plus, red label – always visible) · Map · Account (order since owner, 2026-12-09: "Home ikonnal kezdődjön… utána save, utána Tg")
  (owner, 2026-11-24 17:37: "kellene egy telegram gomb – amivel fel tud iratkozni a yourhome.asia csatornára" – Telegram replaced
  Experts, which stays in the menu/footer). Telegram (and the footer Telegram icon, [data-tgch]) opens the small card "Join our
  Telegram channel" + "Join on Telegram" (app.js TG_CHANNEL = the channel's username; empty = "coming soon"; once set, the card
  also opens by itself once per visitor, 3 s after load, for 7 s – localStorage yh_tgch); texts TC in i18n.js, styles .tgch; While the map is open (#/search?view=map) the Map button
  turns into grid icon + "Listing" and leads back to the same search as a list (owner, 2026-11-25: "ha mapre kattint, váltson át
  listing ikonra – így egyértelmű"; route() in app.js); the round
  blue Search button floats above the middle with no label (→ #/search). ALWAYS VISIBLE (owner, 2026-11-24: "az alsó menü mindig
  látható legyen") – from the first second, never hidden at the top of a page or on scroll (unlike the Study portal's fade-in). index.html .bnav, styles.css "Bottom menu" block.
- Homepage category blocks are UNIFORM (owner, 2026-11-24: "minden kategória legyen egységes – nincs két nagy kép, sem egy"):
  every block shows at most 4 equal cards in one row on PC/tablet, never stretched or scrolling, then a
  "<category> · See all" button (.row4 / .block-more). Dashboard big cards are all the same white card (no red one).
- FONT SIZES = STUDY PORTAL – BASE RULE (owner, 2026-11-24: "betűk túl nagyok – legyenek olyanok, mint a study portálon"):
  no text larger than 13px anywhere; headings and bold text 13px / 600, letter-spacing -.025em; other text max 13px / 400;
  buttons 13px / 500 (phones 600). Only the homepage hero H1 and icon glyphs/emoji/initials keep their size. Card price =
  white pill on the photo (like the Study cards). fonts.css is loaded LAST and enforces it – new components add their
  classes there; no inline font-size above 13px or weight 700/800 in app.js/agents.js.
- HOTEL · HOSTEL (owner, 2026-11-26: "az elejére a kereső részbe… a hotelt és hostelt is"): the row is now 12 items –
  Rent · Daily · Buy · Rooms · Projects | Hotel · Hostel · Apartment · Condo · Studio · Villa · House. PC one row; tablets AND
  phones TWO rows of six (owner 09:11: "nem fér el 2 sorban?"): Rent · Daily · Buy · Rooms · Projects · Hotel / House · Condo ·
  Studio · Villa · Apartment · Hostel (Hotel over Hostel; phones: columns as wide as their longest word, spread evenly) – last block
  of styles.css. Hotel/Hostel = property_type 'hotel'/'hostel' (STAY_CATS in app.js) and open as Daily (Buy stays Buy).
- OFFICE · COMMERCIAL (owner, 2026-11-26: "legyen külön portál a commercialra?" → no, a category on this site; "mehet"): the row is
  14 items – Rent · Daily · Buy · Rooms · Projects | Hotel · Hostel · Office · Commercial · Apartment · Condo · Studio · Villa · House.
  PC one row (6px side room per word); tablets AND phones TWO rows of SEVEN, 4px gaps. SIMILAR WIDTHS STACKED (owner, 2026-11-26
  06:54: "egymás fölött hasonló terjedelmű szavak… az alja zsúfolt, teteje szabadabb") – order measured per language (CSS order,
  last block of styles.css): EN/ZH/TH Rent · Daily · Buy · Rooms · Projects · Apartment · Hotel / House · Office · Villa · Condo ·
  Studio · Commercial · Hostel; FR … Hôtel · Bureau / Studio · Condo · Maison · Auberge · Appartement · Villa · Local; KM … Commercial ·
  Hotel / Condo · Apartment · House · Office · Studio · Villa · Hostel. Office =
  property_type 'office'; Commercial = search-only type 'commercial' = shophouse + office (COMMERCIAL in app.js, also in
  api/tg-sync.js alerts and api/_seo.js landings). Both open as Rent (Buy stays Buy; from Daily/Rooms they switch to Rent – BIZ_CATS).
  Row labels t_office_s / t_comm_s (short: FR "Local", KM "អូហ្វីស" / "ហាង"); full name t_commercial. Landing pages
  /rent/phnom-penh/commercial and /rent/phnom-penh/office ("Commercial spaces" / "Offices for rent" in the Menu after Listings;
  the footer has its own "Commercial property" link). fitRows() checks the category row against its OWN box, not only the screen.
- SEARCH ROW (owner, 2026-11-24): Rent · Daily · Buy · Rooms · Projects | Apartment · Condo · Studio · Villa · House –
  10 items, phones 5 + 5 in equal centred columns (owner: "egymás alatt… egyenlő távolság"); Projects → #/projects;
  phones row 2 = House · Condo · Studio · Villa · Apartment (House under Rent, Apartment under Projects – CSS order)
  (French: Maison · Condo · Studio · Appartement · Villa – the long word gets the wider middle slot, owner 20:45)
  NO divider lines in these two rows on phones (owner, 2026-11-24 20:45: "akár ki is veheted itt a vonalakat").
  (DAILY RENT, owner 2026-11-24: "egyből látható legyen" – Daily = deal_type 'rent' with price_period 'day'; deal=daily in the
  URL; post form "Daily rent"; homepage block "Daily rentals & short stays" after Rooms; phones: 5 + 5) (CATS in
  app.js; Condo = 8th item, owner 2026-11-24). TEXT WITH DIVIDERS like the Study search-type tabs (owner, 2026-11-24 screenshot:
  "ne legyen begombozva"): no box, grey text, thin 1px dividers, the picked one a light pink patch with RED 600 text; phones
  4 per row (styles.css "CATEGORY ROW = TEXT WITH DIVIDERS"). On phones the row, the chips and the project tabs
  WRAP centred – never sideways scrolling (owner: "nem lehet sor elcsúszva jobbra"). Search card on phones/tablets: City | District
  side by side (District = a real list: Any + DISTRICTS; on phones/tablets every search-card select opens OUR small list in the middle
  of the screen – about 20% free top and bottom, 16% at the sides, with an X at the very top, never the phone's full-screen picker (picker.js, .ypk); every search-card select has a small FILLED triangle arrow, no outline chevron), Type | Budget under them, fields ~5% lower, every label and value centred, select arrows inside with room after them (styles.css last blocks);
  FILTERS = TWO ROWS (owner, 2026-11-24: "ne gombozd be… csak két sor"): under the card row 1 = quick filters as text with
  thin dividers, tight (phones: 1+ bed · 2+ beds · 3+ beds · Furnished on ONE line – the quick amenities and Owner only move
  into More filters, .q-x / .mp-q), row 2 = More filters | ▦ Listings | 🗺 Map (LIST / MAP SWITCH – owner: "nagyon fontos";
  viewSwitch() inside chipRow() in app.js). No boxes anywhere; the picked one = pink patch with red 600 text;
  a category opens the results at once (deal of the active tab; Studio = bedrooms 0). The results page (#/search) shows
  EXACTLY the homepage top – title, lead, the row, the search card and the chips – with the results under it (owner,
  2026-11-24: "pont ugyanolyan legyen és ha bármire kattintok ne tűnjön el"; hero() in app.js; active tab + category
  highlighted, a second click on a category clears it).
  Hero "Cambodia": bold (800), red, with EXACTLY the Georgia site underline (hero-x.mjs path M2 7 C 30 2, 70 2, 98 6,
  left -2%, width 104%) but RED #E00025 and thicker: stroke 5.5, bottom -.2em, height .3em (owner, 2026-11-24: "kék vonal fos – legyen piros és vastagabb"); title size = Georgia one-line hx-one
  clamp(26px,3.7vw,46px)
  (owner, 2026-11-24; fonts.css .hero h1 em::after). Under the card: filter chips
  1+ bed · 2+ beds · 3+ beds · … · More filters – no bed icon, no Studio chip.
- FILTERS PANEL (owner, 2026-11-24 20:22 Tbilisi: NO × any more – the "Filters" word itself turns red with the pink patch while
  the panel is open and closes it again; no empty row above the panel. AMENITIES (20:23): short panel labels (s_<key> in i18n.js via sl() in app.js: Pets OK,
  Owner, EDC power, Wi-Fi, Cleaning, Utilities, Air-con, Washer, Photos…), tight spacing – 3 lines on phones, so the open panel is
  4 rows in all (selects + 3). Earlier 17:27: no Reset / Close row; a wrapped amenity line
  never starts with a divider – markLineStarts() in app.js; its four selects – and the search-card selects and Newest – open OUR rounded list (picker.js) on EVERY screen, a 300px card on PC; owner: "legyen egységesen szép"). Earlier (20:11): no white box – full width; Bathrooms · Min. size · Rental term · Listed within in
  ONE row of four columns (grey label, borderless value + small chevron, thin dividers); amenities and Reset | Close as grey
  words with thin dividers like the quick filters (picked = pink patch). No buttons, no outlines – only the thin strips. A round × top-right closes it; Pool/Gym (row 1) are not repeated.
- PC SEARCH AREA (owner, 2026-11-24 evening): the search card is 972px wide and ~10% lower; the 10 categories above it and the
  filters under it are exactly as WIDE AS THE CARD, on PC the quick filters (owner 17:28: EQUAL GAPS between the words, space-between – not equal columns) and More filters |
  Listing | Map | Subscribe | Newest share ONE full-width line (styles.css "PC: the rows around the search card").
  The card is ~5% taller again (owner: "túl szűk"). The four fields are EQUAL, label + value centred, the small filled triangle right after the value (owner: "lélegezzen, de ne ennyire").
- SHOP INSTEAD OF COMMERCIAL (owner, 2026-11-26 07:41: "Commercial helyett legyen Shop"): the category row's Commercial item is now
  "Shop" (t_shop_s; FR Boutique, KM ហាង) = property_type 'shophouse', same place in the 2 × 7 order (CSS data-cat=shophouse); opens as
  Rent like Office (BIZ_CATS). The search-only type 'commercial' (office + shophouse) stays for the footer, landings and the Type list.
- TOP ROW = RENT · SELL · BUY · ROOMS · PROJECTS (owner, 2026-11-26 07:11: "Sell-t… felülre… a daily-t kivenni… a rent termnél lesz a
  daily"): Daily is no tab any more – Sell (→ #/post?deal=sale) took its place, same 14 items / 2 × 7 on phones. Daily = the rental term
  "Daily" (lease=day in More filters) of Rent: picking it switches the results to deal=daily, and deal=daily (URLs, /daily landings,
  Hotel / Hostel, homepage Daily block) shows Rent as the picked tab with the term "Daily" selected (viewSearch / viewHome in app.js).
- RENT · SELL · BUY FIELD (owner, 2026-11-26 07:08: "plusz mező, rent - sell - buy és legyen alapból a renten"; a two-row tab
  version was tried and reverted – "túl sok"): the FIRST field of the PC search card (#wantSel, label "I want to", wantTo / sell in
  i18n.js WANT), default Rent (Buy when the page's deal is sale). Buy = sale search, Rent = rent (Daily / Rooms tabs stay), Sell + Search
  → #/post?deal=sale&type=<type> (goSell(); viewPost presets deal + type). Synced with the deal tabs. EVERY screen (owner 07:10 "mobilon???"): PC five
  equal fields; tablets the field spans the row above City | District; phones FIVE fields in the one row, short label "I want" (wantShort).
- MORE · RESET · SEARCH (owner, 2026-11-30: "More filters kiírás hosszú, nem kell, legyen egy reset gomb pluszban More - Reset - Search";
  picked "in the card, without Post"): the search card ends with white More (opens / closes the filters panel, "(n)" = active panel
  filters, pink while open) · white Reset (every field and filter back to the start – /search keeps only view=map; the homepage redraws
  in place so the free-listing card does not open) · blue Search. The card's "+ Post listing" button is GONE (replaces the old
  "Post listing before Search" rule; posting stays in the header, bottom menu and strips). The "More filters" / "Filters" word in the
  filter row is hidden – its button stays in the DOM as the panel switch (sbMoreBtn() + document click handler in app.js; sbMore /
  sbReset in i18n.js SB, 8 languages; styles "MORE · RESET · SEARCH" at the end of styles.css). Phones/tablets: three buttons in one row.
- CATEGORY STRIP = STUDY DESTINATION TILES (owner, 2026-12-09: "a kategória szalagot… olyanra, mint a Study and Work portál… benne
  kép, és alatta, hogy mi ez. Nem kell zoom effekt"): the nine categories (Hotel · Hostel · Office · Shop · Apartment · Condo · Studio ·
  Villa · House) are no longer words in the row – catTiles() in app.js draws them as white photo tiles (Study .hxd-c look: photo on
  top, 12px / 600 name under it, soft shadow, no border ring) ABOVE the Rent · Sell · Buy · Rooms · Projects row (which keeps only those
  five words: PC centred, phones/tablets one row of five). PC: one centred row as wide as the search card; phones/tablets: one
  sideways-scrolling row (snap, no scrollbar) – the owner's request overrides the old "never sideways scrolling" rule for this strip.
  Picked = red name. Photos: free Unsplash (CAT_PH, sized by imgSrc 260/520w). NO zoom yet – the Study zoom (middle tile 1.10, others
  0.88) is the planned next step. The old per-language CSS order rules for .dt-cat stay in styles.css but no longer match anything.
- ALL CATEGORIES AS TILES + NO TYPE FIELD + CITY "ANY" (owner, 2026-12-09 10:24–10:26: "tedd ki az összes kategóriát abba a sorba…
  egyszer… vedd ki azt az egy sort" / "nem more, hanem… filters… a type-ot… vedd ki, mivel… fönt képekkel" / "a city-re… any-nel,
  Phnom Penhnel kezdődjön"): the tile strip = Rooms · Projects · Hotel · Hostel · Office · Shop · Apartment · Condo · Studio · Villa ·
  House (TILE_EXTRA + CATS in app.js; Rooms = deal room, Projects → #/projects). The Rent · Sell · Buy · Rooms · Projects word row is
  HIDDEN (#dealTabs stays in the DOM, display:none – it keeps the current deal; Rent / Sell / Buy = the "I want" field). The search
  card has four fields – I want · City · District · Budget – and Filters · Reset · Search (sbMore now reads "Filters", 8 languages);
  the Type field is gone (a hidden input name=type keeps the type picked by a tile). City list starts with "Any" (= all Cambodia,
  the default), then Phnom Penh and the other cities – replaces "Phnom Penh is the default" in CITIES below for the search card
  (the post form still defaults to Phnom Penh).
- TILE ORDER + MORE TILE (owner, 2026-12-09 06:31: "miért nincs… az összes ingatlan típus? vagy more gombra előugorjon a többi, land…
  a sorrend fos! Legyen Apartman - House - Villa - Studio - stb"): tiles = Apartment · House · Villa · Studio · Condo · Rooms · Hotel ·
  Hostel · Office · Shop · Projects · More (TILE_ORDER in app.js). "More" (grid + plus icon, moreTypes in i18n.js, 13 languages) opens the
  FULL grouped type list (Homes · Rooms & stays · Land · Business) in our small list – hidden select#typeMore, picker.js window.yhPickOpen;
  a picked type works like a tile, and on the results page the More tile turns pink with that type's name (viewSearch cat = any type).
- PC TILES FULL WIDTH + HIGHER TITLE (owner, 2026-12-09 06:33: "miért nem annyira szélesek a kategóriák, mint az alatta lévő tartalom?
  Szlogent feljebb"): on PC the tile strip spans the whole content width (1200px, like the listing rows); hero padding-top 18px, title
  8px above the slogan (end of styles.css). The search card itself stays 972px.
- QUICK FILTER ROW OUT (owner, 2026-12-09 10:28: "az aljából vedd ki azt a sort… one bed, two bed, three bed, gym, pool, maradjon a
  listing, a map view"): under the search card only Listing · Map · Subscribe · Newest stays (PC centred, not spread). The quick
  filters 1+ / 2+ / 3+ beds · Furnished (Buy: Foreigners) · Pool · Gym are the first row of the Filters panel (.mp-qk in chipRow), and
  every amenity + Owner shows in the panel on every screen; the Filters "(n)" counts every active filter. Replaces "Row 1 on EVERY
  screen" in FILTERS = TWO ROWS below (.qrow stays in the DOM, hidden).
- FILTERS + BUDGET = BOXES LIKE THE CITY LIST (owner, 2026-12-09 10:30: "a filters új ablakban nyíljon meg… mindent bepipálni… a
  büdzsét… új ablak… sáv, amiben tud gépelni… alatta csúszka… $0 – 50 millió… ne alá nyíljon le tartalom… mint a város… close gomb"):
  NOTHING opens below the card any more. Filters (search-card button) = the .more-panel drawn as a centred box over a dim backdrop
  (chipRow in app.js: .mp-bg / .mp-box / .mp-head with "Filters" + drawn × / .mp-body / .mp-foot Reset · Done – on the homepage the
  button reads Search and runs it): the four lists 2 per row, then every filter as a tick pill (beds, furnished/foreigners, pool, gym,
  every amenity, owner, photos, agent; picked = pink + ✓); ×, backdrop and Escape close it. Budget (#maxSel data-range) opens picker.js
  openRange(): typed amount ($ field) + cubic slider 0 … RMAX (rent 20,000 · daily 2,000 · room 3,000 · sale 50,000,000 – RMAX in app.js),
  Any · Done; a typed amount becomes its own option. New keys done / maxPrice (i18n.js SB, 8 languages). Styles: end of styles.css.
- FILTERS BOX IN GROUPS (owner, 2026-12-09 07:59: "összevissza van, legyen rendezettebb, nehéz bármit megtalálni"): under the four lists
  the pills are in titled sections, fixed order, left-aligned: Bedrooms (1+ · 2+ · 3+) · Features & facilities (Furnished / Foreigners,
  AC, Kitchen, Washer, Balcony, Elevator, Pool, Gym, Parking, Pets OK; Rooms: + private bath, women only) · Services & utilities (EDC power,
  Generator, Wi-Fi, Utilities, Cleaning, Security) · Listing (Owner, Agent, Photos). Keys fg_* (end of i18n.js), styles "FILTERS IN GROUPS"
  at the end of styles.css (replaces the one mixed pill cloud .mp-qk / .mp-am).
- FILTERS BOX = MAXIMUM OPTIONS, COMPACT LISTS (owner, 2026-12-09 11:42: "miért az első 4 gomb böszme nagy? … bedrooms 4, 5, 5+ … maximum
  legyen mindenhol! profi"): the four lists are small grey fields (PC/tablets one row of four, phones 2 × 2, box 620px on PC). Bedrooms =
  Studio · 1+ · 2+ · 3+ · 4+ · 5+ (no Studio for Rooms; the database stores 5 = "5 or more", so 5+ is the top); Bathrooms 1+ … 5+; Min. size
  20 … 1,000 m² (13 steps); Rental term Daily · 1 week · 1 month · 3 months · 6 months · 1 year (FLEASE in app.js – the post form keeps LEASE);
  Listed within 24 h · 3 · 7 · 14 · 30 · 90 days; Furnished + Unfurnished (furn=0; Buy: Foreigners + Furnished). Keys unfurnished / l_week /
  l_3m / d_3 / d_14 / d_90 (end of i18n.js). Styles "FILTERS BOX – COMPACT LISTS" at the end of styles.css.
- FILTERS BOX ON TOP (owner, 2026-12-09 11:40): while it is open #chipBox gets z-index 2600, so hovered cards, hearts and the bottom menu
  never show through it (end of styles.css).
- HERO TITLE OFF (owner, 2026-12-09 07:14 Chisinau: "Vedd le a nagy betűs szlogent"): the big "Find your home in Cambodia" H1 is
  visually hidden on every screen (still in the HTML for SEO / screen readers – end of styles.css); the small heroSub line stays.
  Replaces the visible-title parts of "Hero Cambodia", HERO TITLE = ONE LINE / WEIGHT and "higher title" above.
- SEARCH CARD 5% LOWER (owner, 2026-12-09 06:41 Chisinau): the card is ~5% lower on every screen (last block of styles.css). Its PC
  width STAYS 972px – a full content-width (1200px) card was tried and reverted (owner 06:44: "állítsd vissza a szélességét, így nem
  néz ki jól"); don't widen it again without the owner's OK.
- FIRST BLOCK CLOSE UNDER THE SEARCH AREA (owner, 2026-12-09 06:46 Chisinau: "hatalmas a hely a kártyák és a felette lévő tartalom
  közt"): PC/tablets – .hero padding-bottom 6px + the first #blocks block margin-top 16px (~22px gap under Listing · Map instead of ~56px).
- TOOLS IN THE FIRST HEADING ROW (owner, 2026-12-09 06:58 Chisinau: "csináld vissza és inkább ide rakd be, középre" – replaces the
  06:55 tools-inside-the-card version, which was undone; the search card is 972px again): on the HOMEPAGE, PC + tablets ≥901px, the
  Listing · Map view · Subscribe · Newest row sits centred in the first block's heading row, between "Recommended for you" and
  "See all" (#chipBox absolute under .hero, no transform, only its buttons catch clicks). Phones and the results page keep the row
  under the card. End of styles.css.
- CATEGORY TILE PHOTOS 5% BIGGER (owner, 2026-12-09 11:30: "a kép nagyobb, mert túl nagy a hely a szövegnek – kezdjünk 5% nagyobb
  képpel"): 11:32 "még 10% nagyobb": 11:33 "még 10%": strip tile photos PC 79px (was 62), phones/tablets 73px (was 56); 11:34 "nem kell növelni a box méretét… csak a kép nagyobb!": the tile keeps its original height (PC 108px, phones 102px) – the photo fills the space above the name, no reserved second text line; the More tile box the same (end of styles.css).
- TILE NAME AREA (owner, 2026-12-09 11:37: "alsó része, ahol a szöveg van 2px nagyobb, ne mozdítsd el, csak a szöveget rakd középre"): photo
  fixed (PC 79px, phones 73px), box 6px taller in all ("még 2px… és ennyi" – final: PC 114px, phones 108px), the name centred both ways in the 31px white area (end of styles.css).
- CATEGORY TILE HOVER (owner, 2026-12-09 11:48: "on hover effekt a kategóriákra pl: zoom in 35% és árnyék jöjjön elő"): mouse screens ≥901px –
  the strip tile (and the More box tiles) grows 15% in place over its neighbours with a deep soft blue shadow (.25s); not on touch (end of styles.css).
  11:50 "sok a 35%, legyen 15%… a more box legyen nagyobb… férjen el az effekt", 11:51 "legyen 10%": zoom 10% (box size kept); More box PC 780px / tablets 680px with 14–26px room
  around the grid and 16px gaps, so a zoomed tile is never clipped (end of styles.css).
  NO SCROLLING (owner 11:51: "nincs görgő, görgetés"): the More box has no inner scrollbar – sized to its content, photos shrink with the
  screen height (clamp), phones 4 per row with smaller photos (replaces "phones 3 per row, scrolls inside" in MORE = PHOTO BOX).
- PHONE CARD CONTACT ICONS SMALLER (owner, 2026-12-09 11:34: "az alsó 4 ikon kicsúszik, legyenek kisebbek"): on phones the card's
  Call · WhatsApp · Telegram · 📷 N are 26px (≤359px 24px) with 5px gaps – the four always fit in a half-width card (end of styles.css).
- FADE OUT, THEN IN (owner, 2026-12-09 07:38: "fade out… letűnik, nincs áttetsző effekt… kijön a no listing"): on a category / filter
  change the old cards fade out completely (.2s, never a dimmed see-through state), then the new cards or "No listings" fade in (.3s)
  (viewSearch res-wait / res-in; replaces the .55 dimming of the no-flicker rule; end of styles.css).
- CARD CONTACT TOOLTIPS (owner, 2026-12-09 07:34): on mouse screens hovering a card's Call · WhatsApp · Telegram button shows a small dark
  bubble above the button row: "Call the owner / agent", "Contact the owner / agent on WhatsApp / Telegram" (agent = the listing's agent or
  agency profile, or posted by an agent; else owner). Keys ct_* in i18n.js (8 languages), agentBar() data-tip, styles at the end of styles.css.
- PHONE CARD ICONS SPREAD EVENLY (owner, 2026-12-09: "az alsó 4 ikon… középen van nagyon, húzd szét, legyen egyenlő távolság… ugyanez a felső
  3 ikonra is"): on phones the card's Call · WhatsApp · Telegram · 📷 N row spans the card width with space-evenly (gap between icons = gap
  to the card edges). The bed · bath · area/amenity row (12:12 "kisebb távolságra, túl van húzva", phone AND PC): centred, fixed gaps
  (PC 20px, phones 16px – 12:13 + 12:15 "+2px"), no divider lines (end of styles.css).
- CARD CORNERS (owner, 2026-12-09 12:38: "a kártyák teteje legyen éles… csak az alja legyen lekerekített"): every card has SQUARE top
  corners on every screen, only the bottom corners stay rounded (end of styles.css). The card heart is UNCHANGED (13×11) – the owner's
  12:41 / 12:44 heart and "rounded top" requests were about the LISTING POPUP (12:54: "csak a szív ikont kellett volna bántani – nem a többit").
- BED ICON BIGGER (owner, 2026-12-09 12:39: "az ágy ikon túl pici… alig látható"): ICON.bed is a fuller drawing (headboard, mattress,
  pillow; svg.ic-bed) shown 19px (≤1100px 17px) with a 2.1 line in the card icon row; 12:39 "nagyobbak 5%": every icon of that row scale(1.05) (end of styles.css).
- MORE TILE = PHOTO COLLAGE (owner, 2026-12-09 11:45: "a more gomb képkollázs, három kép, forgatva, egymáson"): the More tile shows three
  small photos (land · warehouse · resort from PX_PH) fanned out and stacked (rotated ±12°, white frame, shadow) instead of the grid icon –
  MORE_IC() in app.js, styles "MORE = PHOTO COLLAGE" at the end of styles.css.
- MORE BOX = ONLY THE MISSING TYPES (owner, 2026-12-09 07:32: "csak az kell ami hiányzik – nem minden!!! … középre … 4-5 box egy sorban …
  nem kellenek kategória kiírások" → 07:32 "maradjon a kategória kiírás"): typeBox() lists only the types with no tile in the strip (20),
  in ONE grid with NO group names (owner, 2026-12-09 11:47: "vedd ki a kategóriák kiírás… rakd egy sorba… egységes" – replaces
  "maradjon a kategória kiírás"), centred rows of 5 on PC, 4 on tablets, 3 on phones (replaces the 8/6-per-row grouped version below).
- RESULTS: SAME SPACE BELOW AS ABOVE (owner, 2026-12-09 07:30): on the results page (PC/tablets ≥721px) the Listing · Map view ·
  Subscribe · Newest row has as much room under it as above it – #res margin-top 9px (end of styles.css).
- MORE = PHOTO BOX (owner, 2026-12-09 07:25: "a more gombra kattintva… ne görgetős listába, hanem boxba képekkel… tabon is, mobilon lehet
  görgetős de ott is 2-3 kategória egy sorban"): the More tile opens typeBox() in app.js – a centred box (dim backdrop, "Property type" +
  drawn ×, Escape / backdrop close) with EVERY type of TYPE_GROUPS as photo tiles like the strip, group names as pale-pink strips; PC 8 per
  row (fits without scrolling), tablets 6, phones 3 (scrolls inside). Picked type framed red. Photos: CAT_PH (Unsplash) + PX_PH (free Pexels,
  images.pexels.com). A new type needs its photo there. Styles "MORE = PHOTO BOX" at the end of styles.css.
- HEADING ROW 2px AIRIER (owner, 2026-12-09: "ezt a részt 2px-el tedd szellősebbre"): homepage PC/tablets ≥901px – the first block's
  heading row (Recommended for you · tools · See all) has 2px more above (margin-top 18px) and below (.bh 18px), the tools row follows
  it (#chipBox top +2px) and its items sit 2px further apart (last block of styles.css).
- PHOTO COUNT = 4th ICON AT THE BOTTOM (owner, 2026-12-09 07:00: "a photo ikont tedd a legaljára – és akkor 4 ikon lesz ott – középre";
  replaces the 06:54 "under the heart" version): every card's contact row = Call · WhatsApp · Telegram · 📷 N, centred (agentBar() .ypc –
  a pill as tall as the round buttons; not a .yab, so a click opens the listing). No camera pill on the photo on any screen.
- NO FLASH ON A CATEGORY CLICK (owner, 2026-12-09 07:16: "amikor a kategóriákra kattintok, villanásszerűen változik az alsó filter box és
  az alatta lévő 4 menü"): viewHome / viewSearch draw through setPageKeepTiles() in app.js – the category strip's DOM (photos) is kept and
  only its changed classes / labels are copied, so the photos are not re-created; the rest of the page is drawn as before.
  RESULTS DON'T FLICKER (owner, 2026-12-09: "beillan néhányszor néhány kártya, utána a megfelelő tartalmat mutatja"): viewSearch keeps the
  OLD result cards (dimmed, .res-wait) until the new list arrives; coming from the homepage the skeleton shows only after 300 ms; the new
  list comes in ONE soft fade (#res.res-in, fade.js skips [data-nofade] – no per-card stagger); searchSeq = a newer click always wins.
- PHONE SEARCH CARD (owner, 2026-11-24 20:08): City · District · Type · Budget in ONE row (City a little wider, short labels),
  then Post listing + Search in the row below.
- POST LISTING RIPPLE (owner, 2026-11-27: "mint a study portálon vibráljon, hullámozzon, de ne nagyon, kellemesen"): the header and
  footer "+ Post listing" buttons stand still while a soft red patch spreads out from behind them and fades (Study Apply Now ripple,
  softer: scale 1.1 × 1.32, opacity .3, 2.8 s) – never a zoom/pulse. End of header.css.
  LABEL (owner, 2026-11-27: "berakni a FREE szót"): header (PC/tablet) and footer button read "+ Post for free" (key fa_go, all 8
  languages: Publier gratuitement, Разместить бесплатно, 免费发布…); PHONES TOO (owner, 2026-11-27 13:23: "azt kell legyen kiírva
  post free, nem csak free" – the FREE corner badge was removed): the phone header button reads "+ Post free" (key postFreeS: Dépôt
  gratuit, Подать бесплатно, 免费发布…). fitRows() checks the header against the logo IMAGE too: hfit1 → hfit2 (button 12px) → hfit3
  (11.5px, tighter gaps, Menu 50px) → only if it still does not fit, hfit4 falls back to "+ Post" (narrow phones in ru / vi / fr).
  English fits from 320px. .hp-pf / .hp-short, end of header.css.
- Posting a listing must always be visible straight away (header button – on phones a compact red "+ Post" before Menu,
  the header account icon then left to the bottom menu (owner, 2026-11-24 20:13) –, bottom menu, banner on the homepage, and a white
  "+ Post listing" button (red text) right before the red Search button in the search card – owner, 2026-11-24; .sbtns, phones two equal buttons in one row).
- Homepage: big title + search box (City · District · Type · Budget · Search, with Rent/Buy/Rooms tabs) →
  category blocks, with the "Want to rent out faster?" banner BETWEEN the first and second block (owner 17:26; phones: ONE compact
  row: NO "+" circle, ONE line of call to action + button pill, vertically centred – owner 2026-11-25; now the random strips below). Blocks: Recommended for you (TOP) · Newest · Cheapest rentals · Rooms · For sale.
- SERVICES + ACCOUNTS STRIP (owner, 2026-11-26, tokki.house screenshot: "ezt át kéne venni… csak módosítani"): right after the FIRST
  homepage block, svcSection() in app.js – "YourHome services" (Recommended → newest · Verified advertisers → /agents · Telegram alerts →
  opens the alert form · Help → FAQ) | "Accounts & dashboards" (Agent or agency → dashboard · Owner → post). White cards with a mini
  picture on top (live listing photo, check rows, Telegram bubble, chat, weekly bars, new message). PC 4 | 2 side by side, tablets
  stacked, phones 2 per row; on PC the "Accounts & dashboards" heading is right-aligned to the page edge (owner 07:37). Texts svc* in i18n.js (SVC, 5 languages), styles "SERVICES + ACCOUNTS STRIP" in styles.css + fonts.css.
- FADE-IN (owner, 2026-11-24: "minden új tartalom fade in effekttel töltődjön – mobilon is, tabon is"): fade.js (loaded before
  app.js) fades every new element in #app and the popup details, staggers cards, fades photos in once loaded; header and
  bottom menu never fade. CSS block "FADE-IN" at the end of styles.css. Keep it when adding new pages.
  PAGE LOAD = ONE SEQUENCE, ONCE (owner, 2026-12-09 08:35: "oldal betöltés – legyen fade in minden egymás után, egyszer"): on the first
  load of a page every on-screen piece fades in ROW BY ROW FROM THE TOP DOWN (owner 11:50: "egyszerre… ne jobbról balra, hanem fentről
  le"): a whole row (header, tile strip, card row…) at the same moment, dropping in from 12px above, the next row 90 ms later, bottom menu last (first block of fade.js; index.html hides them from the first paint with
  html.yh-i-h / yh-i-a, 4.5 s safety). The search area and header DO fade here – only at load. Off for reduce motion and /admin.
  The SEARCH AREA never fades (owner, 2026-11-24 20:49: title, category rows, search card, the two filter rows, filters panel –
  STILL in fade.js); after a category / filter click only the listings fade in.
- NOTHING STICKS OUT ON PHONES, EVERY LANGUAGE – BASE RULE (owner, 2026-11-24 20:26: "semmi sem lóghat ki, semmi!!!"): fitRows()
  in app.js (run with fitCards) – a row of words (quick filters, filter row, deal/category row, panel selects) whose items pass the
  screen first gets smaller letters (down to 11px), then wraps centred (.fitwrap, no divider at a line start); the header first
  tightens (body.hfit1), and only if still too wide drops the "Menu" word (hfit2). Check EN/KM/ZH/FR/TH at 360/390/412 after a change.
- HERO TITLE = ONE LINE IN EVERY LANGUAGE (owner, 2026-11-26 13:22: "kilóg… kicsinyítsd a betűt, hogyha kell"): fitRows() shrinks
  the .hero h1 letters (from the CSS size, min 16px) until the text fits its width – checked in all 12 languages at 360/390/768/1366.
- HERO TITLE WEIGHT (owner, 2026-11-26 16:47, Russian: "ez túl vastag"): Plus Jakarta Sans has no Cyrillic/Khmer/CJK/Thai/Hangul, so
  ru · km · zh · th · ko show a system font – there the hero H1 (and its red word) is 700, not 800 (end of fonts.css). EN/FR/VI keep 800.
- HEADER TEXT INSTEAD OF THE LOGO (owner, 2026-12-09 07:45: the YourHome.asia wordmark was "fos" → picked "csak szöveg, logó nélkül"):
  the HEADER shows NO logo – a.logo.logo-w holds span.brand-s "Property in Cambodia" (key brandTag, 8 languages, end of i18n.js) in the
  SAME letters as the tagline (13px / 500 grey), then the divider + tagline: "Property in Cambodia | Rent, buy and sell property in
  Cambodia." Phones: the text wraps to two lines (12px, max 92px). The footer keeps /logo.png; favicon unchanged. (.brand-t wordmark
  CSS in fonts.css is unused; class .logo-t is taken in styles.css.)
  RED + EVEN DIVIDER (owner, 2026-12-09 07:51): "Property in Cambodia" is red #E00025; the divider sits exactly halfway – 10px to
  each text (hdr-tag margin-left 0, padding-left 10px = the header gap). The slogan (heroSub, every language) has NO full stop at the end.
  PHONES (owner, 2026-12-09 07:52: "két soros de nagyobb betű… középre"): two lines, 15px / 600 red, centred both ways (max 96px;
  ≤379px 13.5px; ru / km 13px – their long words), end of fonts.css.
- CHOOSE COUNTRY (owner, 2026-12-09 08:04: "vedd ki a become a partner gombot… lenyíló Cambodia gomb… alatta Laos, Indonesia, Vietnam…
  az usd és a telegram között… a többi gomb ne legyen kattintható"): the header "Become a partner" pill is GONE (it stays in the Menu list
  and the footer); in its place a "Cambodia" pill with a drawn flag + chevron (#ctyBtn, .cty) sits between the currency select and the
  Telegram icon and drops down "Choose country": Cambodia (link, pink patch) · Laos · Indonesia · Vietnam (greyed, "Soon", not clickable).
  Shown on screens >980px (like the old partner pill). Keys cty_* / ctyChoose / ctySoon (end of i18n.js); flags + toggle after openLangs in
  app.js; styles end of header.css.
- COUNTRY BUTTON INSTEAD OF "PROPERTY IN CAMBODIA" (owner, 2026-12-09 08:09: "a property in cambodia helyett rakd be a gombot az ország
  választósat – nem érdekes a kiírás hanem az ország választás"): the red "Property in Cambodia" text (a.logo.logo-w / .brand-s) is GONE
  from the header; the Choose-country pill (#cty, now div.cty.logo.cty-hd) stands in its place at the start of the header, on EVERY
  screen (phones too – there without the flag, the word only), then the divider + tagline on PC/tablet as before. It is no longer in
  the right-hand buttons. The list opens left-aligned under it. Replaces the placement / ">980px" parts of CHOOSE COUNTRY and the
  header text part of HEADER TEXT INSTEAD OF THE LOGO above. Styles: end of header.css.
- PHONE HEADER SPREAD EVENLY + COUNTRY LETTERS (owner, 2026-12-09 08:12: "szépen rendezve nem balra igazítva… széjjel húzhatod az ikonokat
  mobil nézetben" / "az ország kiírás… betűvel mint a nyelv – ne kisebbel – kezdő betű nagy többi kicsi"): on phones Cambodia · EN ·
  Telegram · Post · Menu are spread with equal gaps across the row (.hdr-r display:contents ≤720px – replaces "button group
  right-aligned" in LOGO above); the country word is 13px / 600 like the language code, "Cambodia" (never capitals). End of header.css.
- HEADER TAGLINE (owner, 2026-12-09: "írd ki ezt a logó mellé és vedd ki a tartalomból pc és tab nézetben"): on PC + tablet (>720px)
  the heroSub line ("Rent, buy and sell property in Cambodia.", 8 languages) sits right after the logo (span.hdr-tag data-i18n,
  thin divider left, 13px / 500 grey, one line on wide screens, wraps to two on tablets) and the hero line under the title is
  hidden there; phones keep it under the title and show no tagline in the header (end of fonts.css).
- HERO LINE under "Find your home in Cambodia" = ONE short line in every language (owner, 2026-11-24 20:29; heroSub in i18n.js,
  nowrap + shrink in fitRows). The filters panel has no "Amenities" heading (owner 20:27).
- DISTRICTS FOR EVERY CITY (owner, 2026-11-24 20:28): the District list (search card and post form) shows the picked city's own
  districts – Phnom Penh DISTRICTS, other cities CITY_DIST in app.js (sangkat names from Wikipedia "List of communes in Cambodia").
- PROPERTY TYPES (owner, 2026-11-24 20:34, realestate.com.kh "All types"): Apartment · Condo · House · Villa · Twin Villa ·
  Link House · Flat House · Flat · Penthouse · (Studio – search only, = 0 bedrooms) · Shophouse · Room · Office · Land
  (TYPES / SEARCH_TYPES in app.js, t_* in i18n.js, yh_listings_property_type_check in the database).
- SEARCH TYPE LIST (owner, 2026-11-26: "filter mobil nézetben… a type-nál az összes ingatlan típus… commercial a végére, előre a
  lakossági"): the search card's Type list = Any · Apartment · Condo · Studio · House · Villa · Twin Villa · Link House · Flat House ·
  Flat · Penthouse · Room · Hotel · Hostel · Land | thin line | Office · Shophouse · Commercial (SEARCH_TYPES in app.js; data-sep on
  Office). On phones/tablets it opens in TWO COLUMNS, as tall as its content, so every type shows without scrolling
  (select[data-all] → .ypk-all, picker.js + last block of styles.css; only this list).
  SMALLER (owner, 2026-11-27 08:24: "lehetne kisebb, az any nem kell… sok a fehér hely… kategóriák pirososak, mint a close menü… 20%-kal
  szűkíteni"): box 70vw (was 88vw), tight rows (12.5px), group names = pale-pink strip + red text like "Close menu", NO "Any" row –
  tapping the picked type again clears it (picker.js); last block of styles.css.
- EVERY FILTER LIST = THE CITY LIST (owner, 2026-11-30: "Lenyiló menük a filterből – ez a design mind ilyen legyen", screenshot of the
  City list): on phones/tablets every picker.js list (I want, City, District, Property type, Budget, the Filters panel lists, Newest…) is
  the SAME box – 20vh from the top, 25% free left/right, header + round X, one column of centred 13px rows, picked = pink patch / red
  text. Short lists end under their last row (no empty white part); long ones scroll inside, ending at most 25vh above the bottom.
  This REPLACES the two-column Property type list (.ypk-all) above – it is now one column like City (group names stay the pale-pink
  strip). Last block of styles.css.
- PROPERTY TYPES IN GROUPS (owner, 2026-11-26 07:43: "land, shop, territory, wood, mi lehet még?… elválasztva, alsó csíkkal, szépen,
  kategória név fent középen, alatta az alkategóriák"): TYPE_GROUPS in app.js, drawn as <optgroup>s by typeOpts() in the search card and
  the post form; picker.js shows each group name centred (royal-blue spaced capitals, .ypk-g) with a thin line under it, its types below.
  Homes: Apartment · Condo · Studio (search) · House · Borey house · Villa · Twin villa · Link house · Flat house · Flat · Penthouse ·
  Serviced apartment | Rooms & stays: Room · Hotel · Hostel · Guesthouse · Resort | Land: Land · Farmland · Plantation · Commercial land |
  Business: All business property (= 'commercial', search) · Shophouse · Retail shop · Office · Warehouse · Factory · Showroom ·
  Restaurant / café · Whole building. New keys borey, serviced, guesthouse, resort, farmland, plantation, comm_land, shop, warehouse,
  factory, showroom, restaurant, building (yh_listings_property_type_check, t_* / g_* in i18n.js PTG, api/_seo.js TYPE_NAME/TYPE_PLURAL,
  router TYPE_SLUGS). COMMERCIAL (app.js, _seo.js, tg-sync.js) = every business type.
- SORTING (owner, 2026-11-24 20:51, tokki.house): Newest · Price: low to high · Price: high to low · Area: largest first ·
  Area: smallest first (#sortSel, SORTS in app.js, so_* in i18n.js; listings without an area come last).
- CURRENCY (owner, 2026-11-24 20:55, realestate.com.kh menu): USD · KHR · THB · CNY · JPY · EUR – always in the Menu list
  (2 columns, .dr-cur), in the header (#cur) only on screens ≥1320px. Prices stay USD in the database; money() converts with
  today's rate (open.er-api.com, cached 12 h in yh_rates); without a live rate it shows USD. Choice saved in yh_cur.
- MENU LIST (owner, 2026-11-24 20:59): on phones/tablets the open Menu is 70% of the screen wide (right side), scrolls if long;
  its first row is a red "✕ Close menu" button (#drClose, closeMenu in i18n.js).
  The menu links sit in TWO COLUMNS (owner 21:02: "menüpontok két sorban"); Close menu and Currency span both (end of header.css).
  HEIGHT (owner, 2026-11-27 11:36: "lehet nagyobb azért, legyen 5px-re a nagyítótól"): on phones/tablets the open menu ends EXACTLY
  5px above the floating Search button – index.html fitH() measures it, sets the height and grows the tiles (--dpy padding) to fill it;
  a screen too short for the menu keeps it scrolling inside (same 5px gap).
  SOFT PINK TILES + PAIRS (owner, 2026-11-27 11:27–11:29): every link and currency button is a borderless very light red
  tile (#fff3f5), tight gaps, NO divider lines or borders anywhere in the menu; on phones it ends above the floating Search
  button (scrolls inside if needed). Rows pair one-word with one-word and two-word with two-word items, all on ONE line:
  Listings | Map · Commercial spaces | Office spaces · New projects | Pre-sale projects · Under construction | Move-in ready ·
  Post listing | Find agents · Saved | Account · Blog | Support · Become a partner (full width) · Currency (menu-only keys
  mn_officeS / mn_presale / mn_ready / mn_agents in i18n.js). The phone menu is as wide as its longest item (min 70%); if a
  language is still too long, fit() in index.html makes every tile two-line (.dr-wrap) so the pairs stay equal.
  WIDER + HEIGHT (owner, 2026-11-27 08:49 Tbilisi: "szélesebb 10% és 2px feljebb a search gombtól"): on phones/tablets fit() makes the
  menu 10% wider than its content needs (max screen − 24px); fitH() lets it reach down to 7px above the floating Search button
  (tiles grow to fill that height).
- CALL-TO-ACTION STRIPS BETWEEN LISTINGS (owner, 2026-11-25): no fixed banner any more – placeCtas() in app.js puts a RANDOM strip
  after every 4–6 listings on phones and every 8–12 on PC/tablet (PC: only after a full row / a whole homepage block), never the same
  kind twice in a row: post a listing · daily rental · sale · spare room · become a partner (#/partners) · post your project
  (#/partners?type=developers) · become a verified advertiser (#/account?tab=settings&v=1). Texts cv_/cvs_ (short phone line)/cvb_
  (button) in i18n.js, 5 languages. Homepage blocks and the results grid.
- MENU LIST: "Become a partner" spans both columns as the last link row (pale blue), the rest two columns; long names wrap
  onto a second line on phones – never "…" (owner, 2026-11-25).
- EVERY DROP-DOWN LIST = OUR SMALL LIST (owner, 2026-11-25 11:23, screenshot of the phone's full-screen list in the post form:
  "sose nézzen ki így a választási menü… legyen olyan, mint a fő oldalon, picibe. Nehogy ilyet meglássak még"): picker.js opens
  the small rounded .ypk list for EVERY <select> on the site, on every screen (post form, dashboard, partner form, agent
  profile, header language/currency…) – never the phone's own full-screen picker. New selects need nothing extra; only
  <select multiple>, size>1 or data-native keep the native one (don't use data-native without the owner's OK).
- ROUND × BUTTONS (owner, 2026-11-25): every close / remove × is a DRAWN X (svg .xic or the popup/picker icons) in the exact
  centre of its circle – never the text character "×" (it sits off-centre).
- SHOP UNDER RENT (owner, 2026-11-26 13:45): on phones/tablets Shop is the first word of the category row's second line, under
  Rent, in every language (last block of styles.css swaps it with the word that stood there).
- Cambodia only for now; every listing has country/city so other countries (Vietnam, Indonesia…) can be added later.
- CITIES (owner, 2026-11-24 20:17 Tbilisi: "legyen az összes nagy város a listában, de a kezdő Phnom Penh"): the search card's
  City select and the post form list every province capital + Poipet and Bavet (CITIES in app.js, 26 cities); Phnom Penh
  is FIRST and the default. Phnom Penh = district list (DISTRICTS); other cities = typed district in the post form and
  "Any" in the search. ?city= filters the results; the post-form map centres on the picked city. yh_listings.city.

- LANGUAGE PICKER (owner, 2026-11-26: flags; 08:02: "pc nézetben lehet 3 sor – felül ne legyen a fejlécben zászló, csak szöveg, ami
  aktív. Mobilon két sávos, kisebb"; 13:30 / 13:34: 8 languages): English · ខ្មែរ · 中文 · Français · 日本語 · Русский · Tiếng Việt · 한국어
  (LANG_LIST / LANG_SHORT / LANG_TITLE / flagSvg in app.js, LANGS in i18n.js, hidden <select id="lang"> keeps the value). Header #langBtn
  = ONLY the active language as text + chevron, NO flag (chevron never touches the code, also under hfit1). It opens .lpk: white cards
  with a drawn flag (never emoji) and the language in its own name; current = pink patch, red text. PC: centred, FOUR per row (2 rows of 4).
  Phones/tablets (≤900px): TWO per row, smaller cards (flag above the name), box 25% from the left, right and bottom. No inner scrollbar.
- EVERY PAGE IN ALL 8 LANGUAGES (owner, 2026-11-26 14:01: "minden egyes oldalt fordíts le… became a partner még mindig nem orosz"):
  short UI texts = i18n.js keys (PJ block: projects pj_*, payment pay_*, missing page miss_*, blog UI bl_* / bk_<kicker>, photo
  labels ph_*). Long texts = tr-pages.js, loaded ONLY when the language is not English: PX = Become a partner page (English text →
  translation, partners.js P()), PG = About / How it works / Safety / FAQ / Terms / Privacy HTML per language (app.js pageHtml();
  Terms + Privacy carry "the English version prevails"). A changed English partner/page text needs its tr-pages.js entries updated
  (else that sentence shows in English). Blog article BODIES stay English (note bl_enOnly) until the listing auto-translation
  pipeline (Claude Haiku batch) exists – then they go through it too.
- LONG LANGUAGES MUST FIT (owner screenshots 2026-11-26 13:23–13:25): fitRows() shrinks the phone search-card labels (min 9px) and picked
  values (min 9px; the "I want" field has extra room), the bottom-menu labels (min 8.5px) and the hero title; Menu word, project stages
  (st_*) and currency names (Intl.DisplayNames) are translated; the popup date follows the page language and its price never wraps.
- BOXES WITHOUT INNER SCROLLING – BASE RULE (owner, 2026-11-26: "sok helyet így kéne megcsinálni a boxokat"): every box / panel /
  popup is sized to its content so it needs no inner scrollbar; items get more compact on short screens instead. Only a genuinely
  long list (dozens of districts) gets a search field / groups rather than a tiny scrolling box.
- TELEGRAM ALERT BOX (owner, 2026-11-27 09:15 screenshot: "a jobb széle teljesen fölösleges… 25-30%-kal szűkebbre, középre"):
  alertModal() form.alm on phones = 72% of the screen (max 320px), centred, buttons share the row equally (end of styles.css).
- NO EMPTY WHITE SPACE (owner, 2026-11-27 04:34: "mi ez a sok üres hely?… itt is mennyi fehér hely, ami nem kell"): /support = a
  520px card, centred, content centred (.page-sup); the Telegram three-choice card is only as wide as its content (.tgch-opts,
  max-content, tighter rows) + ~10% room so the title never runs under the × (owner 09:43 / 09:44: min-width 262px, title padding-right 40px); 09:48 "középre igazítva és picit elnyújtva": title and
  choice texts CENTRED (icon left), min-width 300px, letter-spacing .012em; 09:49 "szűkítsd le 10%": min-width 270px. 09:51 "mint a menünél… fönt az, hogy close": NO round × – a full-width "✕ Close"
  strip on top like the Menu list (.tgch-close, pale red, red text), centred title, the three choices inset 12px each side = the gap under the last one (10:33 "szűkebb szélek, 50%", 10:34 "olyan legyen a két szélén, mint… az alja") (title row 8px; a little
  narrower than the title row); card = max-content width. Boxes are sized to their content – no big empty right side.
- PHONE BOXES = 25% FREE – BASE RULE (owner, 2026-11-26 08:02: "jobbról balról lentről 25% szabad hely kell, ez alap szabály"): on
  phones/tablets a popup box / small list leaves 25% of the screen free on the left, the right and below (language picker; picker.js
  .ypk lists – end of styles.css). Contents get smaller or go two per row to fit. Exception: the two-column Type list (.ypk-all)
  keeps its wider size so every type fits without scrolling.

- CARD HOVER = "B" (owner, 2026-11-26, picked from 4 demos; 2026-12-09 07:01: "ne felfelé mozgó effekt – hanem zoom in!" → the card no longer
  lifts, it grows 3% in place – last block of styles.css; 07:17 "még 25% nagyobb, emelkedjen ki láthatóan" → 3.75% + a deeper blue shadow): on mouse screens the card lifts 4px, a soft royal-blue shadow
  appears, the photo zooms 6.25% inside its frame (.ph>img / .ygal; was 5% – owner 2026-12-09 06:39: "25%-kal nagyobb"), the title turns blue, the "View →" arrow slides 4px right
  (last block of styles.css). Touch screens and "reduce motion" unchanged.

- PHONES = TWO CARDS PER ROW (owner, 2026-12-09: "legyen 2 ingatlanos kártya egy sorba, mobil nézetbe"): under 720px every listing /
  project grid (.row4, .grid, .row-scroll) has TWO equal columns (gap 14/10px); the phone card below is made compact by the LAST block of
  styles.css: square photo, small pills (type/beds pills hidden), price 14px bottom-left on the photo (no date), name 13px/700 and
  address 11px one line each (fitCards() no longer sizes them on phones), icon row bed · bath · one amenity, agent bar = photo + three
  30px round buttons (no name). Skeleton shows 2 cards; both Post filler cards show; CTA strips only after a full row, every 4 or 6 cards.
  PHOTO BOTTOM ROW (owner, 2026-12-09 10:34: "a stúdió legyen kiírva bal oldalra, a pontok középen, az ár jobbra"): left the bedrooms
  (.ydate now holds "Studio" / "1 bed" / "2 beds" = bed1 / bedN without "+"), dots in the middle (placeDots), price right with "/month"
  under it. The icon row shows ONLY the bed icon for a studio (no "Studio" word – em.sp-st hidden on phones).
  → ONE LINE, 15% UP (owner, 2026-12-09 10:52: "följebb… ne írjen bele a pontokba… egy sorba… 15%-kal"): bedrooms left + price "$700/month"
  right on ONE line at bottom:15% of the photo; the dots sit alone under it, centred (placeDots() returns 50% on phones).
  TIGHTER TOP ON PHONES (owner, 2026-12-09 10:38: "minden legyen közelebb… ne pakold egymásra… az árnyékok ne érjék egymást"): title +
  slogan higher and closer, category tiles ~16px above the search card, the row Listing | Map view | Subscribe | Newest as wide as the
  search card (items spread, thin dividers, one line from 360px), first listing block 14px under it (styles.css "TIGHTER HOMEPAGE TOP").
  The Map switch reads "Map view" (mapView in i18n.js, all 13 languages).
  SIX PER ROW ON PC + TABLETS (owner, 2026-12-09 06:17: "legyen 6 kártya egy sorban pc és tab nézetben"): from 721px .row4 / .grid /
  .row-scroll have SIX equal columns; homepage blocks hold 6 cards (fill4 → 6, skeleton 6, seeker newest 6, New projects 6); the card is
  compact (styles.css "SIX CARDS PER ROW"); 721–1100px also hides the agent name, the amenity icons and the second tag next to TOP.
  Phones still 2 columns and show the first 4 cards of a homepage block.
  PC / TABLET PHOTO = OWNER'S TEMPLATE (owner, 2026-12-09 06:18 screenshot: "ilyensmi legyen… maradjon meg minden ikon… szépre"): TOP ·
  ✓ Verified (white pill, blue badge – listing's agent has verified_at; yh_agents verified_at now fetched in app.js + api/page.js) · Demo
  pills top-LEFT, white heart top-right, white round arrows (hover), white price pill bottom-left, dark camera pill with the photo count
  bottom-right, dots centred at the very bottom (placeDots() = 50% for listing cards). Tablets: price without "/month", Verified = badge only.
  PHOTO BOTTOM ON PC / TABLETS (owner, 2026-12-09 06:21; 06:24: blue squares reverted – ORIGINAL round white dots, pills 11.5px / 500 → 06:29 10.5px (type 10px) / 700,
  price "/m" for a month): dots at the very bottom, centred; above them ONE line –
  price pill left (13px, tight box) and the type pill right (.ytype: Studio / House / Villa… / "Project" – projectOne, 13 languages);
  the camera count small in the bottom-right corner (hidden on tablets). The icon row never writes "Studio" on any screen (bed icon only).
  THINNER LETTERS + CENTRED CONTACT ICONS (owner, 2026-12-09 06:39: "vékonyabbra – elmosódik ha vastag… vedd ki az ügynökök arcképét, a 3
  ikont rendezd középre"): every screen – no agent photo / name in the card's contact row, Call · WhatsApp · Telegram centred; title 500,
  texts 400, icon numbers 500, photo pills and the phone name 600 (last block of styles.css – replaces the 700 of 06:29).
  (Older one-per-row rules below still describe the card's content.)

- PHONES = STUDY PORTAL MOBILE CARDS (owner, 2026-11-24: "vedd ki a mobilos nézetet a Study and Work portáról… nem lehet
  kettő egy sorba, tökre úgy nézzen ki"): under 720px every listing grid (.row4, .grid, .row-scroll) is ONE card per row, the
  Study .pcard look: light pills on the photo in CAMBODIAN COLOURS (owner, 2026-11-24; 10% taller since 20:41): price = faint red field + red text,
  bedrooms/stage = faint blue field + royal-blue text, type = white field + grey text, TOP solid red, DEMO dark, white round
  heart (a WIDE drawn heart icon, outline → solid RED when saved, the circle is as tall as the photo labels (29px), only the heart drawing is small (13×11px) – owner 20:43; HEART in app.js), camera count bottom-right, then THREE ROWS like vietrent (owner, 2026-11-24): bold "1 bedroom · Apartment · Rent"
  (bedrooms blue, type dark, deal red) as THREE EQUAL CENTRED COLUMNS with thin dividers and a hairline under them,
  red pin + "District, Phnom Penh" centred, red "View apartment →" centred; ~10% roomier padding (owner: "szépen elosztva") (no title / bathrooms line on
  phones). PHOTO SLIDER like vietrent (owner, 2026-11-24): every photo of the listing (max 15 since 2026-11-25), swipe sideways inside the card, dots in the middle at the bottom – the current one a white dash – a
  tapped dot moves there; the PRICE is written on the photo bottom-left in white ("$200 /month", 19px – the owner's exception to
  the 13px rule, like vietrent), no price pill at the top on phones. Sample listings: "Demo photo" pill only (renamed from "Sample", owner 2026-11-25) (the yellow note above the lists and the "N listings" count were removed – owner 21:58) (card() extra .yb*/.y* elements,
  shown only on phones – styles.css last block). Only one "Post listing" filler card per block on phones.

- CARDS LIKE VIETRENT (owner, 2026-11-24): every listing card 24px corners + soft deep shadow (styles.css "CARDS LIKE VIETRENT";
  vietrent's own CSS could not be read – value set by eye, change only that rule if the owner wants it closer).
  PHONE CARD = VIETRENT 3 ROWS (owner, 2026-11-24 20:00, replaces the 6-fact version; vietrent screenshot): NO date pill at the
  top of any card – on phones the date is written on the photo bottom-left, dots in the middle, price bottom-right (.ydate,
  no camera count; owner 20:01); 1) bold "Apartment for rent in BKK1" / "… for sale in …" (17px/700, nameRent/nameSale + inPlace), 2) pin + "Phnom Penh, <street
  address the advertiser typed>" (no address: "Phnom Penh, Cambodia"; owner 20:02); rows 1–2 CENTRED one under the other (owner 21:11; was left like vietrent) and each FILLS the card width from edge to edge – fitCards() in app.js
  sizes them – since 19:55 ONE size on every card: the size at which "Apartment for rent in BKK1" fills the card is used for every
  name (ONE line – a longer name ends with … in the name's own colour, owner 20:05–20:06) and the size at which "Phnom Penh, No. 24, Street 278" fills it for every address (longer end with …), address row: city light grey, street address mid-grey (lighter since 20:44), one line each with … at the end; the demo
  listings have sample street addresses,
  3) hairline + FOUR marks: bed · bath · two amenity icons (gym, wifi, pool, parking, air-con; AM_ICON; m² only if fewer
  than two) in equal columns with dividers. Name row ONE colour, 800 weight (owner 20:07: "nem lehet fele-fele"): odd cards
  name blue + icons red, even cards name red + icons blue; the icon-row NUMBERS take the icons' colour (owner 20:16); the name is
  2px under the full-width fit and the address 2px under its fit (owner 20:56) with slightly wider letter spacing. Phone corners 36px + soft deep shadow
  (measured from the screenshot); PC 24px.
- AGENT BAR ON EVERY CARD (owner, 2026-11-24 21:24, khmer24 screenshot): hairline, round photo (yh_agents.photo of the listing's
  agent_id, else initials), name (agent name, else contact_name), three round outline buttons Call (blue) · WhatsApp (green) ·
  Telegram (sky) from the listing's contact fields (agent's as fallback; a phone number works as t.me/+…). The card is a link,
  so they are .yab spans opening their own link (click counted in yh_events). agentBar() in app.js; fetchListings attaches
  l._agent. Photo order: agent photo → yh_listings.contact_photo (https only) → initials. Demo listings: invented Khmer names
  (Sokha Chan, Sreymom Ly, Dara Heng, Bopha Kim, Vannak Mao, Chanthy Sok) with free Unsplash portraits and the portal number.
- FILTERS = TWO ROWS ON THE RESULTS PAGE TOO – and the HOMEPAGE has the same Subscribe + Newest in row 2 (owner, 2026-11-24 22:21;
  resultTools() in app.js; on the homepage Newest opens #/search sorted) (owner, 2026-11-24: "Telegram alerts… csak egy Telegram logó, ha rámegy kiírja…
  ne legyen kiírva, hogy sort, csak newest… két sorba, nem háromba"): row 2 = More filters | grid icon + Listing | map icon + Map (icons on phones too; phones hide the Filters icon) | Telegram logo + "Subscribe" (owner, 2026-11-24 19:56) | Newest – the Telegram button
  (#notifyBtn, name in a bubble on hover) | "Newest ▾" select (no "Sort:" word); no separate tools row under the heading.
  Row 1 on EVERY screen and tab = 1+ bed · 2+ beds · 3+ beds · Furnished (Buy: Foreigners can buy) · Pool · Gym (owner, 2026-11-24: "nem a private bedroom kell, hanem gym és pool"; other amenities, EDC and Owner only in More filters; on phones the row spans the search card's full width, chips share it equally, .q-x1; owner, 2026-11-24), edge to edge, "More filters" reads "Filters"; both rows
  fit one line each from 360px.

- STUDY PORTAL = THE DESIGN REFERENCE (owner, 2026-11-24: "az összes betűtípust, az összes megjelenést vedd ki a Study
  portál szabályaiból"): fonts, sizes, weights, spacing, cards, banners and buttons follow the Study and Work portal's rules
  (its CLAUDE.md "Font sizes and weights"): Plus Jakarta Sans; max 13px (banner H1s excepted); headings/bold 13px / 600 /
  -.025em; body max 13px / 400; buttons 13px / 500 (phones 600) with -.025em. Check: render the page and make sure nothing
  except hero H1s, the logo and glyphs is over 13px or over 600.

## Review fixes (owner, 2026-11-26 07:51: "mehet" – no visible design change)
- Agent photo on the card has alt "<name> – <agent/agency/owner>, <city>" (agentBar; yh_agents.kind is now fetched).
- Card photos (Unsplash) carry srcset 400w/800w + sizes (cardSrc() in app.js; lazy ones data-srcset, set by yLoad()).
- "Coming soon" social icons have NO href="#" (role="link" aria-disabled, tabindex) – they open nothing.
- A card narrower than ~235px hides the agent name (it would show only "C…"): photo left, buttons right (container query, end of styles.css).
- Homepage title keyword-first: "Homes for rent and sale in Cambodia | YourHome Cambodia"; in-app titles end " | YourHome Cambodia".

## Become a partner page (owner, 2026-11-24: "vedd ki teljesen a became a partner oldalt… minden olyan szolgáltatást, ami
   az ingatlanos oldalhoz lehet… kategóriákat, kártyákat")
- #/partners = port of the Study For Partners page (partners.js viewPartners + partners.css): banner (photo fading in from
  white on the right) → Who Can Partner With Us? (6 photo cards: agents & agencies, owners & landlords, developers, hotels /
  guesthouses / short stays, property management, legal & notary) → Home Services Partners (12 icon cards: moving, cleaning,
  interior & furniture, renovation, air-con & electrical, pest control, valuation, mortgage & banking, insurance, photo/video/
  3D tours, internet & utilities, security & smart home) → How Partnership Works (5 steps) → 6 benefit tiles → Choose Your
  Partnership Type (listing, developer, service, advertising, country representative) → Partner Dashboard → Partner
  Application form → Country Representative band. Every card scrolls to the form with its type preset; #/partners?type=<key>
  opens it preset. Applications → yh_partner_requests (anon/auth INSERT only, status 'new'; our team reads them with the
  service key). Card counts stay EVEN (full rows of two on phones).

## New projects (owner, 2026-11-24: "legyen egy olyan fő menüpont, hogy projects… new projects")
- #/projects (tabs All · Pre-sale · Under construction · Ready) and #/project/<slug> (gallery, facts, amenities, price from,
  call / Telegram / WhatsApp, "Ask about this project" → yh_project_leads, insert only). Homepage block "New projects" after
  the category blocks. Table yh_projects (public read of active rows; only our team adds/edits with the service key;
  is_demo = sample, 4 demo projects – delete at launch). Developers apply via #/partners?type=developers.
- PROJECT PAGE LOOK (owner, 2026-11-25: "egy nagy kép mellette 8 pici kocka… vagy egy nagy kép és listáz jobbra-balra… mobilon
  adatlap, hogy milyen projekt, mikor indul"): gallery() in partners.js – PC/tablet one big photo (swipe + round arrows, "3 / 12"
  counter, "All N photos") with 8 small SQUARES beside it (2 × 4, the 8th "+N", the shown one red-framed); phones: the big photo
  swipes sideways, 4 small photos under it (4th "+N"). Every photo opens the full-screen viewer lightbox() (.pgl: swipe, arrows,
  arrow keys, thumbnails, drawn X, Escape/Back close). Under the title: phones a price bar ("Prices from" red 20px + "Ask about it"
  → the form), then "Project overview" fact sheet sheet() – stage timeline Pre-sale → Under construction → Ready to move in and
  rows Status · Sales start (yh_projects.sales_start) · Completion · Developer · Unit types · Apartments · Floors · Location ·
  Prices from (2 columns PC, 1 on phones). Project CARDS have the listing cards' photo slider (pslider(): .ygal/.ydots/.yarr;
  placeDots() centres the dots between the price pill and the photo count). Demo projects: 12 photos each. Styles: end of partners.css.

## Dashboard (owner, 2026-11-24)
- Very clear, big cards: Post listing · My listings · Messages · Statistics · Telegram alerts.
  LOOK (owner, 2026-11-24 19:48: "mi ez a kinézet? javítsd"): compact header, its three buttons spread over the full width in equal
  columns, 12px side margins on phones (owner 19:51); tabs as grey words with thin dividers (picked =
  pink patch, red text), no pill box; tiles .dtile = line icon in a soft round badge (blue / red alternating), title, one line;
  Post listing tile red; 2 per row on phones, 4 on PC (styles.css "DASHBOARD"). No emoji icons.
- ADVERTISER DASHBOARD = THE ADMIN PANEL'S LOOK (owner, 2026-11-25: "hasonló legyen az agentek, advertiserek dashboardja mint az
  enyém"): viewAccount (advertiser role) loads admin.css and draws .wrap.adm.dx with the site header kept: top bar (hello + role /
  ✓ verified, round icons Admin (admins only) · Back to site · Sign out), the Looking / Advertising switch, 8 SECTION CARDS (.acards:
  Overview · Messages (unread badge) · Statistics · My listings · Post listing (red, → #/post) · Agent profile · Telegram alerts ·
  Settings & verification) and the section: Overview = "What needs you now" (unread messages, agent page missing, first listing,
  get verified, hidden listings) + 6 number tiles + views-per-day chart + most viewed listings + newest messages; Messages = the
  admin's reader (list + open message with Call / WhatsApp / Telegram / Email buttons, the listing card; read state in localStorage
  yh_inq_read, ?m=<id> opens one); Statistics = 8 tiles, chart, sources / devices / languages bars, per listing, activity; My
  listings = rows with status select, Edit, Delete. Only the advertiser's own data. Texts dx_* in i18n.js (5 languages).
- Statistics: views per day, unique visitors, who viewed (anonymous: device, language, traffic source), when, which
  listing, contact clicks (phone / Telegram / WhatsApp), messages. Recent activity table.
- TELEGRAM ALERTS ARE LIVE (owner, 2026-11-25 "élesítsd"): yh_alerts (new_listings = saved search incl. city; my_messages =
  new messages to the advertiser) are sent by @yourhomeasiabot from the same cron as the channel (api/tg-sync.js sendAlerts():
  matching new live non-demo listings / new yh_inquiries of the last 2 days, each once – table yh_alert_sends, max 60 per run).
  Telegram can only write to someone who pressed Start, by chat id: api/tg-bot.js (bot webhook, secret header; tg-sync sets the
  webhook itself) stores every Start in yh_tg_chats (chat_id, username, blocked; /stop or blocking = blocked). Chat = yh_tg_chats
  username = the typed @handle, else the Telegram id of an account that signed in with Telegram. After saving an alert the site
  shows "Open @yourhomeasiabot" (TG_BOT in app.js, tgOpenBot / tgSaved in i18n.js).
- SETTINGS ALWAYS VISIBLE (owner, 2026-11-24: "my account – settings – ez legyen mindig látható, legyen ott verification kérés
  is"): "⚙️ Settings" is the last dashboard tab, a button in the dashboard header (Back to site · Settings · Sign out) and an
  overview card. It holds: name + sign-in email, contact details for listings (saved in user_metadata.contact, prefill the post
  form) and "Get verified" – method (phone / video / Telegram / WhatsApp), contact, best time, note → table yh_verify_requests
  (user inserts only; status pending → verified/rejected set by admin). Verified = an own yh_agents row with verified_at or a
  'verified' request. No ID upload.
  APPROVAL: now in the admin dashboard /admin → Verification (see "Admin dashboard"; button "🛡 Admin" in the dashboard header, only for emails in table yh_admins – seeded with
  mr.volodymyrzakharenko@gmail.com; add more with the service key). Lists waiting / decided requests (email, method, contact,
  time, note) with "Mark as verified" / "Reject" → RPC yh_admin_verify(): sets the request status and verified_at on all the
  user's yh_agents rows; a profile created later inherits it (trigger yh_agents_inherit_verify).
- "BECOME A VERIFIED ADVERTISER" CARD (owner, 2026-11-24): second big card on the dashboard overview (after Post listing) →
  #/account?tab=settings&v=1, which scrolls to the Get verified form; it shows "⏳ requested" while pending and "✓ You are a
  verified advertiser" once verified.

## Listing popup (owner, 2026-11-24: "ha ingatlanra kattintok ez jöjjön be" – the Study portal apartment popup)
- A click on ANY listing card opens the popup over the page (popup.js + popup.css, port of the Study apartments.js popup):
  photo gallery left (blurred backdrop, arrows, dots, date pill, swipe, arrow keys), details right that scroll (tags, title,
  district + "exact address after contact", Bedrooms/Bathrooms/Area circles, Description, Amenities, agent links #agLinks,
  Stay safe note, Contact section with #agBox, Telegram/WhatsApp/call and the message form → yh_inquiries), a fixed price bar
  with Contact owner (scrolls to the contact section), round close button and the share column (share, Telegram, Facebook,
  WhatsApp, copy link, save). #/l/<id> = the popup (pushState; Back/Escape/× close it and the page below stays as it was);
  a shared link opens it over the homepage.
  TILED LIKE PHSAR.ASIA (owner, 2026-12-09: "legyen kockás, mint a phsar.asia… a tartalmat ne bántsd, csak a designt"): CSS only (end of
  popup.css, same content): PC almost full-screen frame (1.6vh/1.6vw, square corners); the share icons are a white rounded bar across the top
  of the details (red icons, the X inside it on the right); Bedrooms / Bathrooms / Area = soft tiles (spaced label + value, no round icon);
  facts + amenities = 2-column soft tiles; phones: the share icons are a light red strip on top of the sheet; tablets: floating column, light red.
  FULL PHSAR TOP BAR (owner, 2026-12-09 12:37: "nem teljes a másolás – a léptetés hiányzik, meg a többi ikon is"): share · Telegram · Facebook ·
  WhatsApp · copy · save · PRICE ALERT (bell → alertModal preset deal/city/type/max = price/q = district, so price drops of this listing reach
  them; z-index 2700 over the popup) · REPORT (flag → reason box: scam / gone / wrong / photos / offensive / other + note → table yh_reports,
  insert-only; admin inbox kind 'report' "Reports" + Telegram admin alert via yh_admin_feed) | PREVIOUS · NEXT LISTING (order = the listing
  cards on the page below, listOrder() in popup.js; slides in from the side; URL replaced, not pushed). PC: all in the white bar, hover label
  under each icon, click zoom pop. Phones/tablets: bell + flag in the strip / column, "‹ Previous · 2 / 24 · Next ›" row on top of the details,
  sideways swipe on the details. Texts pa_* / rp_* (end of i18n.js, 8 languages). No invented view/save counts (phsar's are samples).
  POPUP FRAME + HEART (owner, 2026-12-09 12:41–12:44, about the popup: "kerekítsd vissza… szív ikon legyen kisebb 5% és full középen… 5% megint,
  túl nagy… legyen 10%"): PC frame 36px rounded corners; ONLY the save heart is smaller – 16px (tablet column 13.1px) instead of 22px (13:00 "túl nagy, -15%" from 18.8px),
  its drawing centred (popup.js I.heart). The other bar icons keep their size (end of popup.css).
  Colours: red for the pin, section headings, Contact hover and Save; BLUE used sparingly (owner, 2026-11-24: "legyen benne
  kék is ritkán"): type tag, underline under the city, the Bedrooms/Bathrooms/Area icons, share-column hover.
  CAMBODIAN DESIGN (owner, 2026-11-24, vietrent screenshots: "hasonló, de legyen szebb"): light tags like the cards, the three
  facts as soft cards, white price bar with a RED 20px price (owner's exception) and a red "Contact owner" pill (no black
  button); phones: 46% photo, rounded white sheet over it, full-width text (popup.css last block). The old full listing page (viewListing) is no longer routed.

- WHO ARE YOU? + TERMS (owner, 2026-11-25: "legyen ugyanúgy, mint a study portálon… hirdető vagy kereső"; "el kell fogadni a
  terms and conditions is"; "legyen fullos a dashboardjuk az agenteknek, agencyknek"): the first time a signed-in user opens the
  dashboard (and whenever user_metadata.terms_accepted_at is missing) it asks "How would you like to use YourHome?" – three
  Study-style tiles: Tenant or buyer · Owner or landlord · Agent or agency – with a REQUIRED tick accepting the Terms of service +
  Privacy policy (user_metadata.terms_version / terms_accepted_at; TERMS_V in app.js – raise it after a material change).
  Stored as user_metadata.role (seeker | advertiser) + adv_kind (owner | agent). The "🔍 Looking for a home · 🏠 Advertising"
  switch on top of every dashboard changes the role any time (#/account?as=seeker|advertiser). SEEKER dashboard (viewSeeker):
  Find a home · Saved · New listing alerts (yh_alerts new_listings – list, add, delete) · Map · Settings · I want to advertise.
  SEEKER LOOK = ADVERTISER / ADMIN LOOK (owner, 2026-11-25 "javítsd" on the old tile page): viewSeeker draws .wrap.adm.dx – top bar
  (hello + "Looking for a home", Back to site · Sign out), switch, 7 section cards (Overview · Find a home · Saved · New listing alerts ·
  Map · Settings · I want to advertise), Overview = What needs you now (first alert / connect @yourhomeasiabot / save homes) + 4 number
  tiles + Newest listings (4 cards). The Looking / Advertising switch shows drawn icons, never emoji. Texts sk_* in i18n.js.
  ADVERTISER dashboard = the full one; for an agent/agency without a profile the first (red) tile is "Create your agent or
  agency page" and choosing Agent opens the agent profile tab.
  POPUP (owner, 2026-11-25 11:03: "legyen az az ablak, amit már beillesztettem… bérel vagy kiad… a landlord mellé agency vagy
  agent"): the choice is a MODAL (rolePopup() in app.js, .rpop in styles.css) like the Study portal's Tenant / Landlord window:
  "Your account · How would you like to use YourHome?" – two tiles Tenant | Landlord · Agent · Agency (then I am: Owner · Agent ·
  Agency), required Terms tick, red Continue. It opens right after sign-in on any page, on page load for a signed-in user who
  has not chosen, and on the dashboard (closing it there goes home). No "Become a partner" in it (that has its own page).

## myhome.ge additions (owner, 2026-11-26: "újdonságok… mi kell ebből")
- PROJECT CARD = LISTING CARD (owner, 2026-11-26 07:39: "nem jó ez a szöveg – hol vannak az elérhetőségek – legyen egységes – mint az
  ingatlanos kártyák!!!!"): pcard() in partners.js uses the listing card's body – name (.ct) · "● developer · district" (.loc) · ONE
  icon row floors · apartments · m² range (.specs-row) · the agent bar (window.yhAgentBar = app.js agentBar) with the developer
  (logo or initial) and round Call · WhatsApp · Telegram from yh_projects phone / whatsapp / telegram; phones the .yname / .yfoot rows.
  NO payment pills or unit-price table on the card any more – those stay on the project page.
- PROJECT CARDS: developer logo (yh_projects.developer_logo, https only; else initial), payment option pills (yh_projects.payment
  ⊂ installment · full · bank · developer) and "Prices by unit type" rows (yh_projects.unit_prices [{type,size,price}], max 4) –
  on the card and on the project page (+ "Payment options"). partners.js PAY / payTags / uprices, partners.css last block.
- MENU: Pre-sale · Under construction · Ready to move in are PLAIN menu links after "New projects" in the normal two-column
  list (owner, 2026-11-26 09:47: the tile row with counts was "fos… csináld meg előzőre, csak rakj be plusz menüket" – no tiles, no counts). Blog link in the Menu and the footer Company column.
- PRICE PER m² on sale listings with an area: card price small text + popup price label (perM2 in app.js, window.yhPerM2).
- BLOG: blog.json = the articles (English, our own text, no invented figures); blog.js draws #/blog, #/blog/<slug> and the
  homepage "Blog" block (last, 4 cards); api/page.js gives /blog + /blog/<slug> their own head (BlogPosting) and text,
  api/sitemap.js lists them (both read blog.json – vercel.json includeFiles). New article = new entry in blog.json.
  ARTICLES = REAL NEWS + GUIDES WITH PHOTO AND SOURCES (owner, 2026-11-26: "normális cikkek… képet hozzájuk… legalább 12 cikk, fél évre
  visszamenőleg… forrást add meg"): 17 articles (13 Cambodia property/economy news Jun–Nov 2026 + 4 guides). Every entry has img (Unsplash
  base URL, free licence – blog.js adds ?w=), imgAlt, credit {name, url, page} shown under the article photo, and sources [{name, title,
  url, date}] listed as "Sources" at the end (new tab, rel=noopener). Article date never earlier than its newest source. Our own words,
  no links to competing portals; server head = NewsArticle + og:image = the article photo. Lists are sorted newest first.
- SHARE PICTURE (owner, 2026-11-26: "kambodzsai kép, valami igazi"): default og:image = real Phnom Penh houses (Unsplash photo-1593510649240,
  Vanna Phon) – OG_DEFAULT in api/_seo.js + index.html; listings/projects keep their own first photo.
- NOT TAKEN for Cambodia: auction, mortgage, ₾/$ switch (the Georgian portal will need mortgage + currency).

## Admin dashboard (owner, 2026-11-25: "szuper dashboard… kártyákon tudok mozogni, olvasó menü, statisztika, visitors… még
   átláthatóbb, több funkció" – the Study portal admin as the model)
- /admin (#/admin; old #/account?tab=admin redirects) – only for emails in yh_admins; the dashboard header "🛡 Admin" leads there.
  admin.js + admin.css, loaded ON DEMAND by app.js (adminMod(), dynamic import) – visitors never download them. English only.
- OWN PANEL (owner, 2026-11-25: "ez ne ugorjon ki adminra… legyen saját panelem"): /admin hides the site header, footer and bottom
  menu (body.adm-mode, set in route()), never shows the account-type popup (rolePopup skips /admin), and has its OWN sign-in card
  (gate() in admin.js: "Sign in with Google" → back to /admin, Google account chooser) and its own "not the admin account" card with
  "Switch to the admin Google account". Admin = mr.volodymyrzakharenko@gmail.com (yh_admins), signed in with Google.
- OWNER'S OWN ACCOUNTS NEVER COUNT (owner, 2026-11-25: "az én accountjaimat ne mutasd… ne legyen statisztika sem, semmi"):
  euroworkcenter@gmail.com + euroworktrade@gmail.com + mr.volodymyrzakharenko@gmail.com + his Telegram account tg8502897153@… are in table yh_admin_hidden – left out of Accounts
  (yh_admin_users) and every account number; signing in with one marks that device (app.js markOwnDevice → RPC yh_me_hidden →
  localStorage yh_noct), so its page views AND listing views/clicks (track()) are never recorded. A new own account → yh_admin_hidden.
- EVERY ADMIN BUTTON HAS ITS WORD (owner, 2026-11-25: "írd ki a gombokra hogy mi mi… refresh is kiírva"): Refresh · Back to site ·
  Sign out in the top bar, Make TOP / TOP on · Delete on listings, Email · Telegram · Open profile – icon + word (.atb), never an icon alone.
- Moving around = 8 big SECTION CARDS on top (PC one row of 8, tablet 4, phones 2 per row; picked card royal blue; red badge =
  waiting): Overview · Inbox · Visitors · Listings · Accounts · Verification · Partners · Telegram. Top bar: period Today / 7 / 30
  / 90 days, refresh, back to site, "N online now". Auto refresh every 60 s (not while typing).
- Overview: "What needs you now" (unread messages, verification requests, new partner requests, demo listings still live) →
  8 KPI tiles (clickable) → visits per day chart → most viewed listings · traffic sources → newest messages · newest accounts.
- INBOX = READER: every listing message (yh_inquiries), project question (yh_project_leads), partner request
  (yh_partner_requests) and verification request (yh_verify_requests) in ONE list; filters All · Unread · Starred · per type +
  search; PC list left + message right, phones one at a time with "← All messages". Opening does NOT mark read (Study rule):
  "Mark as read / unread", "Star", one-tap Call · WhatsApp · Telegram · Email from what the visitor typed, the listing/project
  card, partner status (new · contacted · approved · rejected · closed), verify / reject, private note. Columns
  admin_read_at / admin_star / admin_note on those four tables, RPC yh_admin_mark().
- VISITORS: own page-view counting – app.js pageView() (in route()) sends one beacon per page to api/track.js only after a
  real touch/click/key/scroll or 8 s visible, only on yourhome.asia, never on /admin, never from the admin's browser
  (localStorage yh_noct, set when /admin opens; ?nocount=1 / ?nocount=0 on any page). api/track.js adds Vercel country/city
  and browser/OS, marks bots and inserts into yh_pageviews (insert-only RLS, publishable key). NO cookie, NO IP stored.
  Admin numbers from RPC yh_admin_visitors(days, tz): online now (5 min), today, visitors, page views, new visitors, per day,
  time of day, sources, utm, countries, cities, languages, devices, browsers & apps, systems, pages, latest visits.
- LISTINGS: every listing (admin read policy) with views / contact clicks / messages / saves of the period, status select
  (Live, Hidden, Rented, Sold, Rejected), TOP on/off (is_featured – only the admin), delete (confirm), "Delete all demo
  listings" – RPC yh_admin_listing(). ACCOUNTS: RPC yh_admin_users() – YourHome accounts only (chose a YourHome role or own
  a yh_ row; auth.users is shared with the Study portal), filters, email/Telegram buttons. VERIFICATION: requests
  (yh_admin_verify) + every agent profile with ✓ Verify / Remove (yh_admin_agent). PARTNERS: requests by type, projects
  show/hide/TOP (yh_admin_project), project questions. TELEGRAM: channel (TG_CHANNEL), alert subscribers (yh_alerts), setup steps.
- LIVE NOW (owner, 2026-11-25: "mutasd a live-okat, honnan vannak, kell egy menü külön"): the FIRST section card "Live now" (red,
  green badge = online count; PC 9 cards in one row, tablets 3 × 3, phones it spans the full row on top). Window 5 min · 30 min ·
  1 hour · 24 hours; online now (page opened in the last 5 min), visitors, page views; where they are from · pages they are on ·
  how they came; one card per visitor, online first: flag + city/country, online / last seen, new or returning, the page they
  are on now, device · browser · system · language · source (+ utm), the pages they went through, the listings they opened
  (yh_events joined by the same visitor id). RPC yh_admin_live(minutes); refreshes itself every 15 s while open. Own devices never show.
- BOTS + OWN DATA OUT OF VISITORS (owner, 2026-11-27: "a robotot… ne tüntesd fel… a Telegram feliratkozóknál én vagyok az egyetlen"):
  api/track.js marks as bot, besides the UA test, only a system / screen mismatch outside Cambodia (Android or iPhone "desktop",
  Windows "tablet") – Facebook's ad checker. NEVER by town (owner 16:31: "hiába szerverparkos városok, lehet onnan rendes vizitor is"). Bots never show in Live now / Visitors. The owner's test visits (HU, GE, AM, GB, US) were deleted from
  yh_pageviews + yh_events on 2026-11-27, his own alert too; admin.js hides alerts of his Telegram @mrvolodymyrzakharenko (OWN_TG).
- A NEW thing visitors can send or post gets its place here in the same task (inbox kind or section + count).

## Rules for listings
- ADDRESS PARTS (owner, 2026-11-25: "sangkat, utca, házszám… kerület vagy falu… ha akarja kitölti… a leírásban mindenképpen"):
  the post form has five OPTIONAL fields – House no. · Street · Village (Phum) · Sangkat / Commune · Khan / District – saved in the
  one address column as "No. 24, Street 278, Phum 3, Sangkat …, Khan …" (composeAddr / parseAddr in app.js, no schema change).
  The listing popup shows the address under the title (instead of "exact address after contact") and an "Address" block of
  labelled tiles after the facts (addrRows, .apm-addr in popup.css). The "District" select stays the search area.
- RENT KINDS IN THE POST FORM (owner, 2026-11-25: "daily rent, weekly rent, monthly rent, long term rent… other request"):
  the listing type list is Daily rent · Weekly rent · Monthly rent · Long-term rent · Other rental (on request) · Buy · Room. A rent
  kind sets the period itself (day / week / month / month + min. term 1 year (or 6 months) / other + the "Other period" text) and
  hides "Price per"; only Room keeps that choice. Stored as deal_type 'rent' + price_period (+ min_lease); postDeal() reads it back.
- POST FORM CHOICES (owner, 2026-11-25: "kevés az opció… stúdió, one bedroom… daily, weekly, monthly, other… hourly"):
  Bedrooms = list Studio · 1 · 2 · 3 · 4 · 5+ (stored 0–5), Bathrooms = 1 · 2 · 3 · 4 · 5+. "Price per" = day · week · month ·
  other… (an "Other period" text field appears, yh_listings.period_note, max 40) · total price (sale only). Suffixes /hour /week
  (priceSuffix in app.js, per in api/_seo.js). NO hourly rent in Cambodia (owner, 2026-11-25: "nem erőltetjük" – short-time
  rentals would bring the wrong listings); the database still accepts 'hour' but the form never offers it.
- SALE LISTINGS OPEN TO EVERYONE FOR NOW (owner, 2026-11-25 18:52: "bárki kérheti, és majd később módosítjuk"): a verified-only
  sale rule was tried and removed the same evening; the database keeps yh_is_verified(uid) for a later paid / verified-only rule.
- REAL LISTINGS FIRST (owner, 2026-11-27: "balról jobbra kéne megjelenjenek"): realFirst() in app.js – in every homepage block and
  every list a real listing stands before every demo (also before TOP demos), so a new listing is the first card on the left.
- DEMOS ARE NEVER DELETED AUTOMATICALLY (owner, 2026-11-27: "ne vedd le semmi demót… ha szólok, törüld"): the database triggers
  yh_demo_purge_listings / yh_demo_purge_projects are DISABLED (not dropped); demos and test listings are deleted only when the owner
  says so – and their Telegram channel posts go with them (tg-sync channel clean-up).
- GUEST POSTING = FORM FIRST, SIGN-IN AT PUBLISH (owner, 2026-11-27 14:20: "csináld így" – the old rule sent signed-out visitors
  straight to the sign-in page): /post shows the form to everyone; a guest's photos are optimized and kept in the browser (object URLs);
  at Publish the draft (fields, map pin, photo blobs) goes to IndexedDB yh_draft, toast gp_login, the sign-in page opens with
  yh_next = post?resume=1; after Google / Telegram sign-in viewPost uploads the photos (upPhoto), refills the form (fillForm) and
  submits it by itself (toast gp_pub); the draft is deleted after a successful publish and ignored after 3 days. Editing (/edit/<id>)
  still needs an account. An email magic link opened in another browser finds no draft (empty form). Texts gp_* (i18n.js GP).
- SHORT POST FORM (owner, 2026-11-27 14:33: "kell a rövidített űrlap… ami a kártyán megjelenik… fotók, rövid leírás, cím, wifi meg
  ilyenek… 4 alap… a többi more option"): order = Photos (first) · Listing type | Property type · Price | Price per (+ Other period) ·
  Bedrooms | Bathrooms · 4 basic amenities (Wi-Fi, Air-con, Parking, Pool) · Short description (3 rows) · City | District · House no. |
  Street · Contact name | Phone · Telegram | WhatsApp → details.pmore "More options" (closed for new listings, open when editing):
  Title (optional – autoTitle() writes "2-bedroom apartment for rent in BKK1" when empty), Area, Furnished, Posted by | Min. lease,
  Title type | Foreigners, the other amenities, Village / Sangkat / Khan, the map pin, the agent profile + other-site links.
  Texts moreOpt / descShort / titleAuto (i18n.js SF); styles "SHORT POST FORM – MORE OPTIONS" at the end of styles.css.
- Posting is free; listings go live immediately (owner/admin can hide). Paid TOP placement is set only by admin
  (is_featured – advertisers cannot set it). Demo listings have is_demo=true and show a DEMO badge; delete them at launch.
- Login: email magic link + Google (Supabase Auth). Redirect URL https://yourhome.asia/** must be allowed in Supabase.
- LOG IN WITH TELEGRAM (owner, 2026-11-25: "lépésről lépésre megoldjuk a telegramos bejelentkezés lehetőségét"): third button
  "Continue with Telegram" in viewLogin. Same method as the Study portal (Telegram OpenID Connect, code + PKCE) but the OWN
  YourHome bot: api/_tg.js, /api/tg-start → Telegram → /auth/telegram/callback (vercel.json → api/tg-callback.js) → verified ID
  token → Supabase account tg<id>@telegram.studyandworkabroad.net (same internal address as the Study portal = one account per
  Telegram person, never shown – shownEmail() in app.js) → /#tgauth=<one-time token> → sb.auth.verifyOtp in app.js.
  Vercel env (yourhome-asia, Production, set by the owner): TELEGRAM_CLIENT_ID, TELEGRAM_CLIENT_SECRET, SUPABASE_SERVICE_ROLE_KEY.
  Without them the button only says "coming soon". LIVE since 2026-11-25 on the bot @yourhomeasiabot (name "www.yourhome.asia";
  BotFather mini app → Login Widget → OpenID Connect: Redirect URI https://yourhome.asia/auth/telegram/callback, Trusted Origin
  https://yourhome.asia). ONLY THE YOURHOME BOT for YourHome (owner, 2026-11-25: "a másik bot nem kellene működjön! csak a kambodzsai
  tg"): new Telegram and email accounts get user_metadata.signup_site 'yourhome' and the Study portal's "New account" alert
  (Supabase alert_new_account) skips them; Google sign-ups too (since 2026-11-25: alert_new_account skips a Google sign-up whose newest Google sign-in flow of the last 15 min came from yourhome.asia – auth.flow_state.referrer – and app.js tagSignup() writes signup_site 'yourhome' on a new account's first load). All 4 env values set (also TELEGRAM_BOT_TOKEN for the channel/bot steps). First test login worked.
- TELEGRAM CHANNEL t.me/yourhomeasia (owner, 2026-11-25: name "www.yourhome.asia – Cambodia", whole Cambodia not only Phnom Penh;
  @yourhomeasiabot is its admin with Post messages): TG_CHANNEL in app.js (bottom-menu Telegram card, footer icon) and CHANNEL in
  api/tg-sync.js. AUTO-POST: Vercel cron every 10 min → api/tg-sync.js posts every new live non-demo listing of the last 2 days
  once (photo + name, place, price, beds/baths/m², title, link with utm_source=telegram, buttons View listing / Post your listing,
  hashtags); table yh_channel_posts (claimed before sending, error kept). /api/tg-sync?welcome=1 = one-time welcome post (pinned
  if allowed; yh_channel_meta). Profile pictures were made from the site logo (blue background version recommended).
- YOURHOME BOT – EVERYTHING ELSE (owner, 2026-11-25: "csináld meg mind sorrendben"; api/_tgx.js runAll() from every tg-sync run;
  tg-sync also runs INSTANTLY: database triggers yh_tg_ping on yh_listings / yh_inquiries / yh_verify_requests / yh_partner_requests /
  yh_project_leads call /api/tg-sync?quick=1 through pg_net; the 10-min cron stays as the safety net):
  0) CHANNEL CLEAN-UP – a listing no longer active (hidden, rented, sold, rejected, deleted) → its posts in the channel AND in agents'
     channels are deleted (older ones edited to "No longer available"); yh_channel_posts has no FK any more, deleted_at marks them.
  1) ADMIN ALERTS – RPC yh_admin_feed(since) (new non-demo listing, new YourHome account, listing message, verification request, partner
     request, project question; owner's own accounts left out) → every chat in yh_tg_admin_chats (seeded: the owner's Telegram 8502897153)
     with an "Open" button; cursor yh_channel_meta 'admin_cursor' moved before sending (never twice).
  2) AGENT'S OWN CHANNEL – yh_agents.tg_channel (@name, profile form "Your Telegram channel", 5 languages in agents.js TX); the agent
     makes @yourhomeasiabot an admin; agentChannels() posts the profile's new listings there too (yh_channel_posts chat = the channel).
     CONNECT (owner, 2026-11-26: "Agent Telegram channel connect to website"): under the field a one-tap link "Add @yourhomeasiabot
     to my channel" (t.me/yourhomeasiabot?startchannel&admin=post_messages+edit_messages+delete_messages) + "Check connection" →
     api/tg-chan.js (read-only: public channel? bot admin with Post messages? → ok / not_found / not_channel / not_admin / no_post), also
     run after Save (then /api/tg-sync?quick=1 starts posting at once). 3-step help tgSteps; texts TXC in agents.js (8 languages).
     agentChannels() now: listings of the last 30 DAYS (so a newly connected channel gets the recent ones), a listing without agent_id
     goes to its owner's channel when the owner has exactly one profile with a channel; a failed post is NOT kept (claim deleted, retried
     next run, one try per broken channel per run).
     CHANNEL → WEBSITE (owner, 2026-11-26: "ha saját csatornába feladja… a weblapon meg tud jelenni?" → "rád bízom" = opt-in + approval):
     profile tick "Show my channel posts on the website too" (yh_agents.tg_import, help + "Open @yourhomeasiabot" link; TXC tgImp*). The bot
     gets channel_post updates (tg-sync UPD) → api/tg-bot.js channelPost(): photo posts of a channel whose profile has tg_import, never our
     own posts (yourhome.asia buttons) → yh_tg_imports (album pieces merged by RPC yh_tg_import_add; insert pings tg-sync, trigger
     yh_tg_imports_ping) → processImports() (from tg-sync, waits until no new photo for 4 s, RPC yh_tg_import_claim) → parse() of the
     caption; no price = skipped (agent told only if it looks like a listing) → HIDDEN listing with the agent profile + photos in yh-photos +
     a yh_channel_posts row (message_id null, so it is never re-posted to that channel) → the agent's Telegram (sign-in id, else the profile /
     contact @handle that pressed Start) gets photo + summary with ✅ Publish on the website (status active → central channel too) ·
     ✏️ Edit first (/edit/<id>) · 🙈 Don't publish (hidden listing deleted). No reachable chat = the hidden listing waits in My listings.
     Bot texts TI in api/_tgx.js (8 languages). The database now also lets agents save tg_channel / tg_import (column grants were missing).
  3) "STILL AVAILABLE?" – yh_listings.confirmed_at; 30 days after it the owner's Telegram (Telegram sign-in id, else the @handle of the
     listing/contact if that person pressed Start) gets the question with ✅ Yes (confirmed_at = now) / 🔴 Rented-sold (status rented/sold)
     buttons – yh_tg_reminders, answered in api/tg-bot.js (only the chat it was sent to). Unanswered listings stay live.
  4) POST VIA THE BOT – /post, the button or simply sending photos: photos (max 15) + one description → parse() reads deal, type, price
     (+ /day /week, 250k), beds, baths, m², district, city, furnished, amenities → summary + Publish/Cancel → the listing is created live for
     the person's account (tg<id>@telegram…, made for them if new: signup_site yourhome, role advertiser), photos to yh-photos as .jpg,
     contact = their @username; "By publishing you accept our Terms". State in yh_tg_chats.state (6 h).
  5) SEARCH IN THE BOT – any text (e.g. "2 bedroom BKK1 600") or Rent / Daily / Buy / Rooms buttons → 5 newest matches (real ones first,
     samples marked) + "See all on the website" with the same filters.
  6) PRICE DROPS – trigger yh_price_drop logs a cheaper live listing in yh_price_drops → alert subscribers whose search matches get it once.
  7) LANGUAGES – the bot answers in the 8 Cambodia languages (en, km, zh, fr, th, ru, vi, ko) by the person's Telegram language; ANY
     other Telegram language (hu, de, cs, pl, ja…) gets ENGLISH (owner, 2026-11-27 14:24: "miért magyar? miért nem angol?" – BOT_LANGS in
     api/_tgx.js langOf(); the other texts stay in T for the later portals).
  8) DAILY DIGEST – from 19:00 Cambodia time, if 3+ new listings in 24 h: "Today's new homes" list post in the channel (once a day).
  TELEGRAM BUTTON = THREE CHOICES (owner, 2026-11-27: "csatornára feliratkozhat, amikor oda kattint a Telegramra, és hirdetést adhat
  fel… mehet"; replaces the 2026-11-25 one-click rule): the bottom-menu Telegram button and the footer Telegram icon open the small
  .tgch card "YourHome on Telegram" with Join our channel (t.me/yourhomeasia) · Post a listing in the bot (t.me/yourhomeasiabot?start=post
  – the bot goes straight into posting) · Search in the bot (?start=search); a choice opens Telegram and closes the card; the card still
  opens by itself once per visitor. tgCardFill() in app.js, texts tgo* (i18n.js TB), styles .tgch-o.
  FOURTH CHOICE (owner, 2026-11-27 13:40: "Connect My Channel a Telegram gombokon"): "Connect my channel" (tgo4 / tgo4s, 8 languages, link
  icon) → #/account?tab=agent (agent profile with the channel field; signed-out visitors go through sign-in) – same tab, not Telegram.
  HEADER TELEGRAM ICON (owner, 2026-11-27 09:05: "a fejlécbe is… egy telegramos ikont… mindjárt az elején"): ORDER (owner 2026-11-27 04:32: "legyen normális
  sorrend"): language · currency · TELEGRAM · contact · account – the first of the round icons, right after the language / currency
  pills (phones: EN · Telegram · + Post · Menu; phones ALWAYS 34px with an 18px plane = Menu / Post height, also under hfit1–hfit4 – owner 2026-11-27 13:41: "legyen ugyanolyan nagyságú, magasságban, mint a post gomb"; never shrink it), LOOK (owner 09:13 "nagyon kék" → 09:14 "kék telegramikon,
  a háromszög fehér, ilyen körbe, mint a language"): white circle with the language button's thin border; FINAL (owner 2026-11-27 04:30: "háromszög kék, gomb többi
  része fehér"): ONLY the plane is blue #229ED9 (19px, phones 18px) – no blue circle,
  [data-tgch] → the same three-choice card, dropping down under the header (.tgch.at-top). header.css last block.
  POSTING THROUGH THE BOT ON THE SITE (owner, 2026-11-27: "a fő oldalon… 4 kártyára… az ingatlanok közé… admin dashboardra is"):
  · homepage block "Post your listing on Telegram – 4 steps" after the THIRD listing block (tgBotSection(): open the bot · send photos ·
    one message · Publish; PC 4 cards, phones 2 × 2; blue "Post on Telegram" + "Or post on the website"; under them "Something went wrong?
    … dashboard → Telegram listings") – styles "TELEGRAM BOT POSTING" in styles.css + fonts.css;
  · the random call-to-action strips have a new kind 'tg' (CTA_KINDS, cv_tg / cvs_tg / cvb_tg, Telegram plane icon) → the bot;
  · yh_listings.source = 'bot' (posted via @yourhomeasiabot) / 'channel' (taken from an agent's channel) / null (website);
  · ADVERTISER DASHBOARD section card "Telegram listings" (#/account?tab=tglist, after My listings; owner 09:00: "legyen egy olyan külön
    kocka… a telegramos hirdetéseim… ha rosszul ment el… a dashboardon tudja módosítani"): intro + "Post on Telegram" / "Connect my
    channel", channel posts waiting for approval with a red Publish button (badge + "What needs you now"), every Telegram listing with
    Bot / Channel tag, status, Edit, Delete. Texts dx_tgl* (TB). The bot's "published" messages end with fixHint (Edit / dashboard).
  · ADMIN: Telegram section = 6 tiles (via the bot · from agents' channels · waiting for approval · agent channels · central channel ·
    alert requests), "Listings from Telegram" table (Edit), "Posts from agents' channels" (RPC yh_admin_tg_imports), setup, alerts;
    the Telegram card's badge = waiting posts; Listings has a "Telegram" pill; Verification is now "Agents, agencies and their listings"
    – each profile shows listings / live count, its channel, contact buttons and a "Listings" button that opens Listings filtered to
    that agent (S.lst.agent, "Show all listings" clears it).

- FREE-LISTING NUDGE (owner, 2026-11-27: "nem szabványos pop up, hanem ideiglenes ablak – Hirdess ingyen ingatlant"): NOT a modal –
  a small white card slides in by itself 5 s after load (owner 2026-11-27: "sok a 25 másodperc, legyen 5") (owner 07:17 "nagyobb – jobbról balra": RIGHT edge, slides in from right to left, PC 460px, phones full width − 20px, 14px above the floating Search button, title 14px),
  no dark overlay: red house badge, "Advertise your property for free" + one line, red "Post for free" pill → /post, drawn × top-right,
  a thin red bar at the bottom shrinks for 12 s and then it closes itself (hover pauses). At most once every 3 days per visitor
  (localStorage yh_freead); never on /post /edit /account /admin /login, never over another popup, picker, the open menu or the Telegram
  card (busy → retries every 2 s). FIRST VISIT (owner 07:13: "nem sok a 15 másodperc, 5-6 mp"): the nudge comes first at 5 s and the
  once-per-visitor Telegram channel card waits (TEST: yourhome.asia/?fad=1 shows the nudge every time, skipping the 3-day lock) – it auto-opens at 20 s instead of 3 s when the nudge is due, and never over the nudge. faOpen() in app.js, texts fa_* (i18n.js FA), styles "FREE-LISTING NUDGE" at the end of styles.css.
  FROM THE AD (owner, 2026-11-27 13:44: "pop-up ablakot, hogy post your property now for free, és tudja becsukni" – the ad stays on the
  homepage): a visitor with fbclid / igshid / utm_source=facebook|fb|ig|instagram|meta or a facebook.com / instagram.com referrer gets the
  card after 1.2 s, on every visit (no 3-day lock), and it stays 20 s (FA_ADV in faPlan()).
  BIG FOR AD VISITORS (owner, 2026-11-27 13:45: "legyen nagyobb, az oldal 30%-át takarja be… egy nagyon picit blurozza… close window… nagy
  betűkkel post your property for free… gomb post now"): ad visitors get faBig() instead of the small card – centred white card (~a third of
  the screen, PC 520px), page behind blurred 2px + faint dim, full-width "✕ Close window" strip on top, house badge, title "Post your property
  for FREE" 26px / 800 (phones 23px; FREE red; fa_big / fa_free), fa_line, big red "Post now" pill (fa_now) → /post. No timer – it stays
  until Close window, a tap outside or Escape. Styles "BIG FREE-LISTING CARD" at the end of styles.css.
  → FOR EVERYONE (owner, 2026-11-27 13:48: "a kis becsúszó szar… telefonon 15-15% szabad hely oldalt, föntről, lentről 30-30… blúrozza be a
  többit"): faOpen() always draws faBig() – the small slide-in card is retired (this replaces "NOT a modal" above). Timing (owner 13:50: "egy és
  másfél másodperc között, nem több"): EVERYONE after 1.2 s; ad visitors every visit, others once every 3 days (?fad=1 = test). Phones/tablets: card 70vw wide, min-height 40vh, title 21px;
  blur 3px + dim .22; screens under 640px tall hide the house badge (no inner scrolling).
  AD PERIOD = EVERY HOMEPAGE VISIT (owner, 2026-11-27 14:03: "akárhányszor a fő oldalra megyek, mindig a Facebook hirdetési időszakban…
  legyen ott a felugró ablak a kezdő oldalon"): FA_ALWAYS = true in app.js – the big card opens 1.2 s after EVERY arrival at the homepage
  (first load + each later navigation to Home), for everyone, no 3-day lock; never on other pages. When the ad period ends, set
  FA_ALWAYS = false (back to: ad visitors every visit, others once every 3 days). A click on the LOGO (header / footer) or any link to "/"
  opens it too, even when already on the homepage (owner 14:06: "akkor is működjön, hogyha valaki a logóra kattint").

  ONCE PER VISIT + COMPACT (owner, 2026-12-09: "egyszer jöjjön be ha valaki belép az oldalra – szűkítsd le a szélét, sok a fehér hely – Post
  for free gomb"): FA_ALWAYS = false; the card opens 1.2 s after arrival ONCE per visit (sessionStorage yh_fadS – ad visitors too; a new
  tab / browser session shows it again; ?fad=1 = test, every time); no reopening on Home / logo clicks. Card only as big as its content:
  PC 400px, phones/tablets 64vw (max 340px, ≤420px screens 74vw), no min-height, tighter padding. Button text = "Post for free" (fa_go,
  8 languages) 800 bold like the title. Styles "COMPACT FREE-LISTING CARD" at the end of styles.css.

## Agent profiles + links to other sites (owner, 2026-11-24: "Agent külön oldalak… belinkelheti… Booking, trip.com, agoda…")
- Every advertiser can create one or more public profiles (table yh_agents: name, agent/agency/owner, company, photo, bio,
  languages, areas, phone/Telegram/WhatsApp/email, links) in the dashboard tab "My agent profile" (#/account?tab=agent).
  Public page #/agent/<slug> = profile + all active listings that carry it. Experts page (#/experts) = "Agents & agencies"
  (profile cards, verified first) + "Other advertisers" without a profile.
- The post form has an "Agent profile" block: pick one of your own profiles (agent_id – the database refuses someone else's)
  and optional links of THIS property on Booking.com, Agoda, Trip.com, Airbnb, Expedia, Google Maps + 2 free fields
  (yh_listings.external_links [{name,url}]). Profiles take Booking, Agoda, Trip.com, Airbnb, Google Maps, Facebook,
  Instagram, TikTok, YouTube, Khmer24, Realestate.com.kh, website + 1 free field.
- The site name and colour come from the link's address (SITES in agents.js), never from what the user typed. Links: https
  only, max 12, never yourhome.asia (yh_clean_links() in the database), opened in a new tab with rel="nofollow ugc noopener".
- Wording: "Also on Booking.com". "✓ Verified on …" and the "Verified" badge only when OUR team set yh_agents.verified_at
  (admin / service key only; changing name, kind or company removes it). NEVER "Verified by Booking" – that would say the
  other company checked it.
- PULL BEFORE EDITING app.js: other sessions also work here – `git pull` first, never push an older copy of app.js (that drops the AG.* hooks).
- Code: agents.js (all agent UI + its own 5-language texts TX), agents.css; app.js only calls AG.* (listing page #agBox /
  #agLinks, post form block, dashboard tab, #/agent route, experts page).

## Country folder /cambodia (owner, 2026-12-09 08:04: "a www.yourhome.asia/cambodia/ alá rakj mindent"; picked: "/" redirects there)
- EVERY page lives under /cambodia: /cambodia (home) · /cambodia/rent · /cambodia/listing/<id>-<slug> · /cambodia/post · /cambodia/admin …
  "/" and EVERY old address without the folder answer 301 → /cambodia/… with the query kept (api/page.js, first lines of the handler) –
  old Telegram posts, ads and Google links never break. /cambodia/ (trailing slash) → 308 /cambodia (vercel.json).
- The app and page builders still think in "/rent" / "#/rent": router.js toPath() adds the folder (ccAdd), toHash() strips it (ccStrip),
  YH.listingPath() includes it, and fix() rewrites every drawn a[href^="/"] too. Server: api/_seo.js prefixHtml() adds it to every
  href / action and https://yourhome.asia/… in the finished page (head, JSON-LD, links); sitemap via ccPath(); Telegram links via
  S.CC_URL (tg-sync, _tgx) and tg-bot ORIGIN. Files (a dot in the path), /api and /auth never get it. Telegram login lands on
  /cambodia#tgauth=…; Google / email sign-in return to /cambodia (Supabase allows https://yourhome.asia/**).
- New code: write links as "#/…" or "/…" as before – never hard-code "/cambodia"; compare paths with YH.ccStrip(location.pathname).
- Later: other countries get their own folder (/laos …) and "/" becomes the main portal (memory: main portal with countries inside).

## Clean URLs + server HTML (owner, 2026-11-25: "mehet" – SEO rules in the project doc claude/seo-rules.md)
- HAND-TYPED ADDRESSES (2026-11-25): /listings, /listing, /homes, /map, /experts, /how, /login, /signin, /dashboard, /contact,
  /partner, /project, /agent answer 301 to the real page (ALIASES in api/page.js) – never a 404.
- Real addresses, no "#": / · /rent · /buy · /rooms · /daily · /search · /listing/<id>-<slug> · /agents · /agent/<slug> ·
  /projects · /project/<slug> · /partners · /about · /how-it-works · /safety · /faq · /support · /terms · /privacy ·
  /account · /post · /edit/<id> · /saved. Old "#/…" links are turned into these on load (never break).
- router.js (loaded first, in <head>) translates: the app code still writes "#/…" routes – YH.h() = current route as "#/…",
  YH.go(h) = navigate (pushState + synthetic hashchange), every drawn <a href="#/…"> is rewritten to its clean path,
  internal clicks stay in the same tab without reload. Never read location.hash in new code – use YH.h(); links may be
  written as "#/…" or as clean paths. Listing links: YH.listingPath(l) (slug = api/_seo.js listingSlug – keep both equal).
- vercel.json sends every path without a dot to api/page.js, which answers with index.html + the page's OWN head
  (title ≤60, description ≤160, canonical, og/twitter, JSON-LD Organization + BreadcrumbList + RealEstateListing /
  RealEstateAgent / FAQPage …) and its first content inside <main id="app"> (div.ssr – invisible, the app redraws it).
  About/How/Safety/FAQ/Terms/Privacy text is read from app.js PAGES (same words). Unknown address = 404 + noindex
  ("This page is currently unavailable"), removed listing = 410, wrong listing slug = 301. index.html is the shell –
  its head sits between <!--seo--> and <!--/seo--> (replaced per page). /sitemap.xml = api/sitemap.js (generated), robots.txt static.
- LANDING PAGES: /<rent|buy|rooms|daily>/<city-slug>[/<district-slug | type-slug>] (e.g. /rent/phnom-penh/bkk1,
  /buy/phnom-penh/condo, /rent/phnom-penh/studio). In the app = #/search?deal=…&city=…&q=<district> or &type= (router.js;
  viewSearch maps slugs back to the exact names). Indexable + in the sitemap only when live listings exist (api/_seo.js
  landings()); empty combination = noindex. The city page links its districts/types; /rent links the cities.
- LOADING = SKELETON CARDS (owner, 2026-11-25: "betöltésnél ilyen megjelenés van, szerintem ez hiba"): never the big white
  "Loading…" box for listing lists – skelRow() / window.yhSkel in app.js (pale shimmering cards in the real cards' place, 4 on
  PC, 1 on phones; styles.css "LOADING = SKELETON CARDS").
- The hidden server HTML (div.ssr) is never faded in by fade.js and is visibility:hidden (owner, 2026-11-25: "még mindig valami
  szöveg bevillan") – the visitor sees nothing until the app draws the page.
- INSTANT FIRST PAGE (owner, 2026-11-25: "nem tudod egyből magát az oldalt betölteni?"): EVERY page incl. "/" is answered by
  api/page.js (vercel.json "routes": "/" and "/index.html" go to the function before the filesystem). On /, /rent, /buy,
  /rooms, /daily, /search, landing pages and /listing/… the server puts the live listings (app.js LISTING_COLS, read from
  app.js; up to 300 + their agents) into the page as window.__YH_PRE; fetchListings() → fromPre() draws the first page from
  them at once (deal / city / district / type / studio / budget / sort filtered locally; other filters ask the database).
  Only the FIRST route of a visit uses them; later navigations read fresh. Edge cache of these pages: 30 s (+120 s stale).
  Homepage: listing blocks are drawn at once, the New projects block joins under them when it arrives.
  modulepreload links in index.html start supabase-js and our modules early.
- The first load keeps the server's <title> (route() only sets document.title on later navigations).
- Photo alt text never empty: photoAlt() in app.js ("Apartment for rent in BKK1, Phnom Penh – photo 2").

## Photos (owner, 2026-11-25: "12-15 kép az ideális… a képeket automatikusan optimalizálja… ne legyen a vercelen, se a GitHub-on nagy forgalom… a kártyákon akár az összeset")
- A listing has up to 15 photos (MAX_PHOTOS in app.js); the post form says 12–15 is ideal (photosHint, "n of 15" counter).
- UPLOADS ARE OPTIMIZED IN THE BROWSER (Study portal SWImageOpt rule): shrinkPhoto() in app.js turns each photo upright,
  resizes and re-encodes it as WebP (JPEG fallback), EXIF/location dropped – a large copy "<id>-L.webp" (1600px, q .8, max 2 MB)
  and a small card copy "<id>-s.webp" (800px, q .72) in Supabase Storage yh-photos. Photos never go into the repo or through Vercel.
- imgSrc(url, width) picks the needed size: Unsplash via ?w=, our uploads "-L.webp" → "-s.webp" for cards/thumbnails; the popup uses the large copy.
- Photo dots sit HALFWAY between the date and the price (PC: price pill and the right edge) – placeDots() in app.js, run with fitCards (owner, 2026-11-25: "egyenlő távolságra… most az ár felé hajlik").
- EVERY photo is on the card (phones swipe, PC/tablet round arrows on hover + real dots; >8 photos = smaller dots). Only the
  first two load at once – the rest load when the visitor gets near them (yLoad()).
- Sample listings: long descriptions (apartment, building, price and terms, "This is a sample listing…") and 12 photos each.

## Files
- index.html – page shell, header, footer, bottom menu · styles.css + header.css – design · app.js – the whole app
  (hash routes: #/ · #/search · #/l/<id> · #/post · #/edit/<id> · #/account · #/saved · #/experts · #/agent/<slug> · #/terms · #/privacy · #/support)
- i18n.js – all UI text in 5 languages (missing keys fall back to English).
- Supabase tables: yh_listings, yh_inquiries, yh_events (statistics), yh_alerts, yh_agents, yh_verify_requests,
  yh_partner_requests, yh_projects, yh_project_leads; storage bucket yh-photos.
- partners.js + partners.css – Become a partner page and New projects (PT.* hooks in app.js).
- Scroll fade (owner, 2026-11-24: "az összes tartalom ahogy lefelé görgetek fade in"): everything below the screen fades up
  as it scrolls into view (fade.js, second block); cards in a row one after another; off for "reduce motion".
- MORE CITIES (owner, 2026-11-26: "More cities blokk – ez is jó ötlet", vietrent screenshot): homepage block just BEFORE the LAST
  listing block (owner 10:11: "feljebb eggyel" – was after them). Photo cards (rounded, dark fade, white city name 13/600 + "N properties").
  SIX CARDS (owner, 2026-11-26 08:04: "lehet 6 kártya mint a servicenál"): PC one row of 6 (square), tablets 3, phones 2 per row.
  Phnom Penh · Siem Reap · Sihanoukville · Kampot · Battambang · Koh Kong (CITY_PH photos, free Unsplash/Pexels); order = main cities
  with listings, other cities with live listings, then the remaining main cities – always 6. Counts = live yh_listings per city (cityCounts()); 0 listings → "Be the first to post" → #/post?city=<city>
  (viewPost presets the city). app.js citiesBlock(), i18n moreCities / cityProps / cityFirst, styles "MORE CITIES" in styles.css.
