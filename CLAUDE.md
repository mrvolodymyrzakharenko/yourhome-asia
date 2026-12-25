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
  blue Search button floats above the middle with no label (→ #/search).
  → RED SEARCH TAB (owner, 2026-12-09 17:34, screenshot: "a gomb színe legyen piros… lehet szélesebb 20%"): the floating Search is now a RED tab
  (156px × 40px, rounded top, flat bottom sitting on the bar) with the word "Search" (key search) + magnifier; rest of the bar unchanged (end of styles.css).
  → 25% WIDER ON PC + TABLETS (owner, 2026-12-12: "szélesítsd a menüt 25%-kal pc és tab nézetben"): over 720px the bar is 500px (phones stay 400px).
  LOAD ANIMATION KEEPS THE CENTRING (owner, 2026-12-12: "betöltésnél… jobbraigazodik, utána visszaugrik"): .bnav.yh-dn uses its own keyframes yhDropB
  (translate(-50%,…)) – any fade.js / transform animation on a translateX(-50%)-centred fixed element must keep that translate. ALWAYS VISIBLE (owner, 2026-11-24: "az alsó menü mindig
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
- SEARCH CARD FIELDS EQUAL (owner, 2026-12-12 05:02: "aránytalanul van az elválasztás! javítsd"): on PC (≥901px) I want to · City · District ·
  Budget are four EQUAL columns before the Filters · Reset · Search buttons, the dividers at equal distances (end of styles.css).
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
- CARD CORNERS = ROUNDED ALL ROUND (owner, 2026-12-09 16:48: "a hírdetés kártya megint éles, a teteje, miért?"; also 12:41 "kerekítsd vissza
  a kártyák tetejét"): the 12:38 sharp-top try is REMOVED – cards keep their normal radius on every corner. The card heart is unchanged (13×11).
  POPUP FRAME + HEART (owner, 2026-12-09 12:41–12:44, about the popup: "kerekítsd vissza… szív ikon legyen kisebb 5% és full középen… 5% megint,
  túl nagy… legyen 10%"): PC frame SQUARE corners (17:31 "a széle… legyen éles, ennyi" – was 36px) with a very soft whitish glow (17:32); ONLY the save heart is smaller – 16px (tablet column 13.1px) instead of 22px (13:00 "túl nagy, -15%" from 18.8px),
  its drawing centred (popup.js I.heart). The other bar icons keep their size (end of popup.css).
  INFO BAR ABOVE THE PHOTO (owner, 2026-12-09 17:32: "rálóg a dátum, oda még írhatsz infót és ne lógjon rá a képre"): the gallery keeps a top
  band (PC 64px, ≤900px 46px) with date "24.11.2026" (numbers + dots, 2026-12-10) · "ID XXXXXXXXX" (9 chars, 10:25) · 📷 n / N and a bottom band for the dots – nothing covers the photo (popup.js .apm-ibar – ONE line, same height, the ID pill is .apm-lid; owner 2026-12-10 "egy sorba",
  end of popup.css).
  PHONE CLOSE = "Close ✕" PILL IN THE INFO ROW (owner, 2026-12-10 10:14–10:18: "legyen kiírva close, mellette az X… ugyanolyan, mint a többi…
  bőségesen hely… fehér vagy enyhén piros-fehér, fekete szöveg"): ≤900px the close button is INSIDE the info row (.apm-iclose, last item, after
  the photo count) – same 28px height and line as the other pills, pale red-white #FFF3F5, black text t('close') + drawn X; the floating round
  .apm-close is hidden there; ≤379px the ID pill hides so the row fits. PC/tablet >900px keep the round X (end of popup.css).
  ROW = PHOTO WIDTH (owner, 2026-12-10 10:20: "a bal gomb a kép bal szélével kezdődik, az utolsó a jobb szélével végződik… ne lógjon ki"):
  popup.js fitBar() puts the info row's left/right on the visible photo's edges (object-fit contain measured) and shrinks the pill letters
  (--ibf, min 9px) until it fits – measured ONCE per listing (10:25 "a 4 box legyen fix helyen"; counter min-width = "n / n", tabular digits); phones: pills 8px corners, 4px gaps, each pill grows to share the row (10:25 "túl sok a hely a gombok között").
  PHOTO + ARROWS (owner, 2026-12-10 10:34: "a lapozó nyilak kilógnak, legyenek beljebb, 2px legyen a kép kerekítés mobil nézetben"): fitBar()
  also puts the prev / next arrows INSIDE the photo, 14px from its edges (and ≥28px from the screen edge; 10:35 "még beljebb"); the info row is inset 4px from the photo and ≥14px from the screen edge (10:35 "ne a teljes képernyőre"); phones: the photo element is the photo itself
  (width/height auto) with 4px corners (10:37 "még 2px"), arrows 38px (end of popup.css).
  SAME ON EVERY LISTING (owner, 2026-12-10 10:36: "vannak hirdetések, ahol széthúzza a boxokat… legyen egységes mindenhol"): REPLACES the
  photo-edge parts of ROW = PHOTO WIDTH and PHOTO + ARROWS – the info row sits at fixed insets (PC 24px, phones 14px from the gallery edges)
  and the arrows at 22px on phones, identical on every listing; fitBar() only sets the letter size and the counter width.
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
  homepage "Blog" block (last, 6 cards – owner 2026-12-20: "legyen 6 ne 4"; PC one row of 6, phones 2 per row); api/page.js gives /blog + /blog/<slug> their own head (BlogPosting) and text,
  api/sitemap.js lists them (both read blog.json – vercel.json includeFiles). New article = new entry in blog.json.
  ARTICLES = REAL NEWS + GUIDES WITH PHOTO AND SOURCES (owner, 2026-11-26: "normális cikkek… képet hozzájuk… legalább 12 cikk, fél évre
  visszamenőleg… forrást add meg"): 17 articles (13 Cambodia property/economy news Jun–Nov 2026 + 4 guides). Every entry has img (Unsplash
  base URL, free licence – blog.js adds ?w=), imgAlt, credit {name, url, page} shown under the article photo, and sources [{name, title,
  url, date}] listed as "Sources" at the end (new tab, rel=noopener). Article date never earlier than its newest source. Our own words,
  no links to competing portals; server head = NewsArticle + og:image = the article photo. Lists are sorted newest first.
  NEWS TWICE A WEEK (owner, 2026-12-25: "Frissítsd a híreket heti 2x – tedd meg a kiesett időre is"): a scheduled task adds one new news
  article every Tuesday and Friday; the gap 24 Nov – 25 Dec 2026 was filled with 10 articles dated by their news. Every article has its
  OWN photo (never one already in blog.json); kicker = one of the bk_ keys in i18n.js. Raise /blog.json?v= in blog.js with each new article.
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
