// CONTENT FILE for Finance with Hardy.
// To publish an article, add an entry at the top of `posts`. The design lives in index.html.
// [1], [2] in the text link to that article's `sources`, in order.
window.SITE = {
  status: "",
  sections: {
    markets: { name: "Markets", about: "Interest rates, bonds, currencies and the central banks that move them." },
    industry: { name: "Industry", about: "How industries make money, and what is changing underneath them." },
    trade: { name: "Trade", about: "Goods, energy, tariffs and the politics that redirect them." },
    "ai-finance": { name: "AI in finance", about: "What banks and regulators are doing with artificial intelligence." }
  },
  diary: [
    { when: "21–22 Jan", what: "Bank of Japan meets", why: "It also publishes its quarterly outlook report." },
    { when: "26–27 Jan", what: "US Federal Reserve meets", why: "First decision since officials raised their 2027 rate forecast." },
    { when: "4 Feb", what: "ECB and Bank of England decide", why: "Four of nine Bank of England members already wanted a rise in December." },
    { when: "16 Feb", what: "New York's AI agent consultation closes", why: "The state regulator asked 26 questions about agents that act for customers." }
  ],
  // The rates table at the top of the homepage. After each decision, update prev, now, next, until and asOf.
  rates: {
    asOf: "2026-12-18", max: 5,
    note: "US figure is the top of the target range; euro area is the deposit rate. Changes are in percentage points. Sources: Federal Reserve, Bank of England, ECB, Bank of Japan.",
    rows: [
      { place: "United States", bank: "Federal Reserve", prev: 4.0, now: 4.25, next: "26–27 Jan", until: "2027-01-27" },
      { place: "Britain", bank: "Bank of England", prev: 4.0, now: 4.0, next: "4 Feb", until: "2027-02-04" },
      { place: "Euro area", bank: "European Central Bank", prev: 2.5, now: 2.75, next: "4 Feb", until: "2027-02-04" },
      { place: "Japan", bank: "Bank of Japan", prev: 1.25, now: 1.5, next: "21–22 Jan", until: "2027-01-22" }
    ]
  },
  // The Markets page. Policy rates come from `rates` above, apart from India's here. Bonds and currencies come from markets.js.
  // After each monthly release, update inflation, india, commodities and next. Headlines about countries, bonds and currencies are written from the figures.
  markets: {
    month: "November 2026",
    india: {
      rate: 6, title: "Inflation has passed the Reserve Bank’s rate", text: "The bank raised its rate by half a point to 6% on 4 December.",
      year: "2026", months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
      inflation: [2.74, 3.21, 3.4, 3.48, 3.93, 4.38, 4.45, 4.83, 5.54, 6.09, 6.17], note: "November is provisional."
    },
    // `place` matches a row in `rates`. India's figure is the last one above.
    inflation: { "United States": 3.7, "Britain": 3.6, "Euro area": 3.7, "Japan": 2.6 },
    note: "The US rate is the top of the target range and the euro area rate is the deposit rate. Japan’s inflation figure leaves out fresh food.",
    commodities: {
      title: "European gas costs more than twice what it did a year ago", now: "November 2026", then: "November 2025",
      rows: [
        { l: "European gas", then: 10.42, now: 28.37 },
        { l: "Brent oil", then: 63.6, now: 95.3 },
        { l: "Copper", then: 10812, now: 13109 },
        { l: "Wheat", then: 245.9, now: 281 },
        { l: "Gold", then: 4087, now: 3821 }
      ]
    },
    next: [
      { when: "12 Jan", what: "India", until: "2027-01-12" },
      { when: "13 Jan", what: "United States", until: "2027-01-13" },
      { when: "20 Jan", what: "Britain", until: "2027-01-20" },
      { when: "22 Jan", what: "Japan", until: "2027-01-22" }
    ],
    sources: {
      world: [
        { t: "India’s statistics ministry", u: "https://www.mospi.gov.in/uploads/latestReleases/latest_release_1797244360891_8394876e-f412-48b4-b0b5-0ebbf643aa45_Press_Release_of_CPI_for_November_2026.pdf" },
        { t: "Reserve Bank of India", u: "https://rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=64116" },
        { t: "US Bureau of Labor Statistics", u: "https://www.bls.gov/news.release/archives/cpi_12102026.htm" },
        { t: "Federal Reserve", u: "https://federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm" },
        { t: "UK Office for National Statistics", u: "https://www.ons.gov.uk/economy/inflationandpriceindices/" },
        { t: "Bank of England", u: "https://www.bankofengland.co.uk/monetary-policy-summary-and-minutes/2026/december-2026" },
        { t: "European Central Bank rate", u: "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html" },
        { t: "euro area inflation", u: "https://data.ecb.europa.eu/data/datasets/HICP/HICP.M.U2.N.000000.4D0.ANR" },
        { t: "Bank of Japan", u: "https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf" },
        { t: "The Edge", u: "https://theedgemalaysia.com/node/830252" },
        { t: "Bastille Post", u: "https://www.bastillepost.com/global/article/6470582-japans-core-cpi-rise-2-6-pct-in-november-extending-inflation-streak-to-63-months" }
      ],
      commodities: { t: "World Bank commodity prices", u: "https://www.worldbank.org/en/research/commodity-markets" }
    }
  },
  // The Industry page. Each entry has a headline, one sentence, a chart and a source.
  // Chart types: cols (over time), split (two shares), bars, div (rises and falls), cents (share of 100). "hi" picks out one bar.
  // The newest industry article leads the page and takes the place of the entry named in its `industry` field.
  industry: {
    items: [
      { id: "banking", art: "bank", name: "Banking", title: "US banks earned less than in spring, but more than a year ago",
        text: "Profit fell 5.9% from the second quarter. Lending still grew 7.5% in a year.",
        chart: { type: "cols", pre: "$", unit: "bn", hi: 4, rows: [["Q3 25", 79.3], ["Q4", 77.7], ["Q1 26", 80.5], ["Q2", 90.1], ["Q3", 84.8]] },
        note: "Net income of federally insured US banks. Each bar covers three months.", source: { t: "FDIC", u: "https://www.fdic.gov/quarterly-banking-profile/quarterly-banking-profile-q3-2026" } },
      { id: "technology", art: "tech", name: "Technology", title: "Chip sales are set to more than double in one year",
        text: "Most of the rise is memory, the chips that store data.",
        chart: { type: "cols", pre: "$", unit: "bn", hi: 1, rows: [["2025", 796], ["2026", 1803], ["2027", 2599]] },
        note: "World chip sales. 2026 and 2027 are forecasts.", source: { t: "WSTS", u: "https://www.wsts.org/esraCMS/extension/media/f/WST/7884/WSTS-Autumn-FC-Release-2026-12-01-draft.pdf" } },
      { id: "energy", art: "energy", name: "Energy", title: "Clean energy gets almost twice the money that fossil fuels do",
        text: "Spending on power grids is up nearly 20%. Oil investment is falling for a third year.",
        chart: { type: "split", pre: "$", unit: "tn", hi: 0, rows: [["Clean energy", 2.2], ["Fossil fuels", 1.2]] },
        note: "World investment, 2026 estimate made in May. Clean energy includes grids, storage, nuclear and energy saving.", source: { t: "IEA", u: "https://www.iea.org/news/impacts-of-middle-east-conflict-set-to-reshape-energy-investment-plans-as-disruptions-put-focus-on-security" } },
      { id: "automobile", art: "auto", name: "Automobile", title: "One in four new cars is electric. In India, it is about one in 25",
        text: "China is far ahead of the other large markets.",
        chart: { type: "bars", unit: "%", hi: 2, rows: [["China", 55], ["Europe", 28], ["World", 25], ["United States", 10], ["India", 4]] },
        note: "Share of new cars sold in 2025, counting plug-in hybrids. China, US and India are rounded.", source: { t: "IEA", u: "https://www.iea.org/reports/global-ev-outlook-2026/trends-in-electric-cars" } },
      { id: "healthcare", art: "health", name: "Healthcare", title: "US spending on medicines rose faster than on hospitals or doctors",
        text: "The US spent $5.7 trillion on health in 2025, or 18.5% of its economy.",
        chart: { type: "bars", pre: "+", unit: "%", hi: 0, rows: [["Medicines", 10.2], ["Hospitals", 9.7], ["All health", 7.6], ["Doctors, clinics", 7.2]] },
        note: "Rise in US spending in 2025. Medicines are those sold by pharmacies.", source: { t: "CMS, the US health agency", u: "https://www.cms.gov/files/document/highlights.pdf" } },
      { id: "consumer", art: "shop", name: "Consumer", title: "Americans now spend 18 cents of every shopping dollar online",
        text: "The share was 17.1% a year ago, so the shift is steady but slow.",
        chart: { type: "cents", value: 17.9, on: "Online", off: "Everything else" },
        note: "US retail sales, third quarter 2026, first estimate. Each square is one cent of a dollar.", source: { t: "US Census Bureau", u: "https://www.census.gov/retail/ecommerce.html" } },
      { id: "manufacturing", art: "factory", name: "Manufacturing", title: "Factories grew in Asia and shrank in Europe",
        text: "World output rose 1.0% in the third quarter, led by machinery and electronics.",
        chart: { type: "div", pre: "+", unit: "%", hi: 0, rows: [["Asia, Pacific", 1.8], ["North America", 0.1], ["Africa", 0.1], ["Latin America", -0.4], ["Europe", -0.5]] },
        note: "Output in the third quarter of 2026 compared with the second.", source: { t: "UNIDO, the UN industry agency", u: "https://stat.unido.org/portal/storage/file/publications/qiip/World_Manufacturing_Report_2026_Q3.pdf" } }
    ],
    // One company, from its own published results. Sales and profit are in billions of dollars.
    company: {
      title: "Micron keeps 74 cents of every dollar of sales",
      text: "A year ago the memory maker kept 38 cents as profit. Memory prices rose again in its latest quarter. Micron also expects the number of PCs sold to fall by at least a tenth in both 2026 and 2027.",
      now: { sales: 63.6, profit: 47.2 }, ago: { sales: 13.6, profit: 5.2 },
      units: [["Cloud memory", 5.3, 20.9], ["Data centres", 2.4, 20.9], ["Phones and PCs", 4.3, 13.5], ["Cars and other devices", 1.7, 8.3]],
      note: "Quarters to 3 December 2026 and 27 November 2025. The coloured part of each bar is profit after tax. Not investment advice.",
      sources: [
        { t: "Micron results", u: "https://www.sec.gov/Archives/edgar/data/0000723125/000072312526000042/a2027q1ex991-pressrelease.htm" },
        { t: "management remarks", u: "https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf" }
      ]
    }
  },
  posts: [
    {
      slug: "us-copper-tariff-stockpile",
      big: { n: "1.7m", t: "tonnes of refined copper the US imported in 2025, an estimate" },
      brief: ["The US now charges 15% on refined copper imports. The rate rises to 30% in 2028.", "US imports nearly doubled in 2025, so a lot of metal is already in the country.", "The squeeze could be felt more outside the US, where less copper is left."],
      section: "trade",
      date: "2027-01-01",
      title: "The US stocked up on copper before its new tariff",
      dek: "A 15% tax on refined copper began on 1 January, and prices jumped at the news. Buyers outside the US may feel it as much as those inside.",
      chart: {
        type: "bars", max: 1700,
        title: "Refined copper imported by the US",
        note: "Thousand tonnes a year. The 2025 figure is an estimate by the US Geological Survey.",
        rows: [
          { l: "2021", v: 919, t: "919" },
          { l: "2022", v: 732, t: "732" },
          { l: "2023", v: 771, t: "771" },
          { l: "2024", v: 903, t: "903" },
          { l: "2025", v: 1700, t: "1,700", hi: 1 }
        ]
      },
      body: [
        { h: "What happened" },
        { p: "On 30 December President Donald Trump ordered a 15% tariff on refined copper, the purified metal used to make wire and pipe. It took effect on 1 January 2027 and rises to 30% a year later. [1] [2]" },
        { p: "Copper in New York rose by more than 18% at one point on 31 December. In London, the world benchmark, it rose by up to 9%. [4] [5] Much of that faded. By 11:20 GMT New York was up 9% and London 1%. [4]" },
        { h: "Why" },
        { p: "The White House says the US depends too much on foreign refining, and calls that a security risk. [2] The rates are not new. They were set out as a plan in July 2025, but analysts say markets had stopped expecting them, at least so soon. [5] [6]" },
        { h: "Why it matters" },
        { p: "Traders had already shipped large amounts to the US in case a tariff came. [7] Imports reached an estimated 1.7 million tonnes in 2025, up from 903,000 in 2024. [3] That stock could soften the blow for American buyers. ING, a bank, says US prices may not rise by the full 15%. [7]" },
        { p: "Other countries have the opposite problem. The flow to the US drained supplies elsewhere, and China, the largest user, paid record premiums for imports. [5] Because the rate doubles in 2028, traders have a reason to keep sending metal to the US during 2027. [4] [5]" },
        { p: "Chile is by far the largest supplier to the US, so it has the most at stake. [3] The Democratic Republic of Congo and Canada are also main sources. [8] Analysts name Peru as exposed too. [6]" },
        { h: "What is still unknown" },
        { p: "The order lets officials pause or change the tariff for countries that agree trade deals. [1] It is not clear who might benefit. More copper products may be added in the coming weeks. [2]" }
      ],
      scenarios: [
        { k: "Most likely", t: "Two copper prices", p: "Copper could stay dearer in the US than in London. Metal may keep moving there before the 2028 rise." },
        { k: "Better", t: "Suppliers win relief", p: "Chile, Canada or Peru could agree terms that lower the tariff. Trade may then settle." },
        { k: "Worse", t: "Mines fall short", p: "If mines also produce less than planned, factories outside the US could face shortages and higher costs." }
      ],
      signal: "The US Commerce Department's list of extra copper products, promised in the coming weeks. [2]",
      sources: [
        { t: "The White House, proclamation on copper imports, 30 December 2026", u: "https://www.whitehouse.gov/presidential-actions/2026/12/further-strengthening-actions-taken-to-adjust-imports-of-copper-into-the-united-states/" },
        { t: "The White House, fact sheet on refined copper, December 2026", u: "https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-donald-j-trump-addresses-national-security-risks-by-protecting-the-american-copper-refining-industry/" },
        { t: "US Geological Survey, Mineral Commodity Summaries 2026, copper", u: "https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-copper.pdf" },
        { t: "Reuters via Business Recorder, copper surges on Trump tariffs, 31 December 2026", u: "https://www.brecorder.com/news/40456191/copper-surges-on-trump-tariffs-as-more-metal-due-to-move-to-us" },
        { t: "Bloomberg via ThePrint, Trump jolts metal markets with 15% tariff on refined copper, 31 December 2026", u: "https://theprint.in/world/trump-jolts-metal-markets-with-15-tariff-on-refined-copper/3140831/" },
        { t: "Reuters via Yahoo Finance, analysts react to the US copper tariff, 31 December 2026", u: "https://finance.yahoo.com/markets/commodities/articles/reaction-us-imposing-import-tariffs-060401802.html" },
        { t: "ING, US copper tariffs deepen global supply divide, December 2026", u: "https://think.ing.com/articles/us-copper-tariffs-deepen-global-supply-divide" },
        { t: "Al Jazeera, Trump announces 15 percent tariff on copper imports, 1 January 2027", u: "https://www.aljazeera.com/economy/2027/1/1/trump-announces-15-percent-tariff-on-copper-imports-to-us" }
      ]
    },
    {
      slug: "us-chip-curbs-tighten-in-steps",
      big: { n: "Day 150", t: "when rules on chipmaking machines are due" },
      brief: ["A US law limiting advanced chip sales to China is due to take effect around 1 January.", "Rules on chipmaking machines, including those made by US allies, are due about five months later.", "China has promised a response but has not said what it would be."],
      section: "trade",
      date: "2026-12-31",
      title: "US chip curbs on China are set to tighten in steps",
      dek: "The law is due to start around 1 January. The part that reaches machine makers in other countries comes later, just before a US-China trade truce runs out.",
      chart: {
        type: "bars", max: 365,
        title: "When each part of the US chip law is due",
        note: "Days after the bill becomes law, expected around 1 January 2027. These are legal deadlines. The one for machines can be extended once, by up to 90 days.",
        rows: [
          { l: "Licences for advanced AI chips", v: 0, t: "At once" },
          { l: "Rules on using chips remotely", v: 60, t: "60 days" },
          { l: "Rules on chipmaking machines", v: 150, t: "150 days", hi: 1 },
          { l: "Draft rules on tracking chips", v: 270, t: "270 days" },
          { l: "Chip tracking required", v: 365, t: "1 year" }
        ]
      },
      body: [
        { h: "What happened" },
        { p: "A US law that tightens limits on selling advanced chips to China is due to take effect around 1 January. President Donald Trump said on 27 December that he would not sign it but would let it become law. [2] No one in Congress voted against it. [3]" },
        { p: "Sellers will need a licence from the first day, and officials must refuse one for the most powerful chips. [1] AP reports that this rules out Nvidia's Blackwell chips. [2]" },
        { h: "Why" },
        { p: "Lawmakers from both parties were angry that restricted Nvidia chips had reached China. Trump called the law unnecessary and said it seriously damages relations with China. [2]" },
        { h: "Why it matters" },
        { p: "For other countries, the bigger change concerns machines. Within 150 days the US must control key chipmaking tools. If an ally that makes them has not set matching limits, the US must apply its own rules to that ally's machines. [1] ASML of the Netherlands and Tokyo Electron of Japan are among the firms exposed. [4]" },
        { p: "By our calculation, that deadline falls around 31 May. The US-China trade truce ends about six weeks later, on 10 July. [5]" },
        { p: "China says it will retaliate. [6] It processes around 90% of the world's rare earths, metals that many high-tech products need, so its answer could reach factories far away. [4] On 28 December, South Korea's main share index lost about 2% as chipmakers fell. [7]" },
        { h: "What is still unknown" },
        { p: "China has not named any measures. The US could also delay the machine rules once, by up to 90 days. [1]" }
      ],
      scenarios: [
        { k: "Most likely", t: "A tense truce", p: "China could answer with limited steps while talks continue. The truce may hold until July." },
        { k: "Better", t: "Allies find common ground", p: "The Netherlands and Japan could agree matching limits, or the US may use its extension. Firms would have more time to adjust." },
        { k: "Worse", t: "Rare earths become the reply", p: "China could restrict rare earth exports widely. Makers of cars, electronics and chips may then face shortages." }
      ],
      signal: "Whether China formally confirms by 10 January, when the truce was first due to end, that its pause on wider rare earth controls continues. [5] [6]",
      sources: [
        { t: "US Congress, Export Controls Modernization Act of 2026 (S. 6088), final text", u: "https://www.govinfo.gov/content/pkg/BILLS-119s6088enr/html/BILLS-119s6088enr.htm" },
        { t: "AP via The Korea Times, Trump says he won't sign the bill but it will become law, 28 December 2026", u: "https://www.koreatimes.co.kr/world/20261228/trump-says-he-wont-sign-chips-export-control-bill-but-it-will-become-law-without-him" },
        { t: "Yahoo Finance, Trump won't sign chip export control bill, 27 December 2026", u: "https://finance.yahoo.com/markets/article/trump-wont-sign-chip-export-control-bill-saying-it-does-serious-damage-to-us-china-relations-221512574.html" },
        { t: "AP via Fast Company, how the new curbs would affect China and the world, 28 December 2026", u: "https://www.fastcompany.com/91664170/trump-china-chips-ai-controls?partner=rss" },
        { t: "AP via PBS NewsHour, US and China extend their trade truce, 24 December 2026", u: "https://www.pbs.org/newshour/politics/trump-says-hell-sign-chips-export-bill-after-announcing-extension-of-trade-truce-with-china" },
        { t: "Nocut News, China's foreign ministry on the US law, 29 December 2026", u: "https://en.nocutnews.co.kr/news/6628187" },
        { t: "Korea JoongAng Daily, Kospi slips over 2% on chip export curbs, 28 December 2026", u: "https://www.koreajoongangdaily.com/business/kospi-slips-over-2-on-chip-export-curb-woes/13043246" }
      ]
    },
    {
      slug: "central-banks-raise-rates",
      big: { n: "9 days", t: "for three major central banks to raise rates" },
      brief: ["The US, the euro area and Japan all raised rates in December. Britain held by one vote.", "The reason is inflation, which the ECB expects to stay above its target through 2027.", "Loans could stay expensive in 2027, for companies, governments and emerging economies."],
      section: "markets",
      date: "2026-12-27",
      title: "Interest rates are rising together again",
      dek: "The US, the euro area and Japan all raised rates within nine days in December. Anyone who has to refinance a loan in 2027 should pay attention.",
      chart: {
        type: "towers", unit: "%",
        title: "Policy rates before and after the December meetings",
        note: "US figure is the top of the target range. Euro area is the deposit rate. Changes are in percentage points.",
        rows: [
          { l: "United States", prev: 4.0, now: 4.25 },
          { l: "Britain", prev: 4.0, now: 4.0 },
          { l: "Euro area", prev: 2.5, now: 2.75 },
          { l: "Japan", prev: 1.25, now: 1.5 }
        ]
      },
      body: [
        { h: "What happened" },
        { p: "On 9 December the US Federal Reserve raised its target range to 4–4.25%, and every voting member agreed. [1] It was the Fed's second rise of 2026. [2] [12] Eight days later the European Central Bank lifted its deposit rate to 2.75%. [3] The next day the Bank of Japan went to about 1.5%, its third rise of the year and its highest rate in 31 years. [4] [11]" },
        { p: "The Bank of England, which had already raised in November, stayed at 4%, but only just. Five members voted to hold and four wanted to go to 4.25%. [9] [10]" },
        { h: "Why they moved" },
        { p: "The shared reason is inflation. In Europe, ECB staff expect prices to rise 3.1% in both 2026 and 2027, well above the 2% target, before easing to 2.3% in 2028. [6] The bank blames an energy shock that began in March and has lasted longer than it hoped. [7]" },
        { p: "In America the economy is also running strongly. Fed officials now think their rate will end 2027 at 4.6%, up from the 4.1% they expected in September. [5] From today's level, that is roughly two more quarter-point rises." },
        { h: "Why it matters" },
        { p: "Central banks set the price of short-term money. Long-term borrowing follows its own path, and that has become expensive too. The yield on the US 10-year government bond was 4.98% on 18 December and 5.02% on 22 December. [8] Lenders use that number as a starting point for mortgages, company bonds and loans to governments around the world." },
        { p: "Three groups feel it first. Companies that borrowed cheaply years ago must replace those loans at today's rates. Governments with large debts pay more interest, which leaves less for everything else. Emerging economies, India included, face stronger competition for foreign money when safe US bonds pay about 5%." },
        { p: "Japan deserves its own line. For years investors borrowed yen at almost no cost and bought higher-paying assets abroad. Each Japanese rise makes that trade less attractive, and money that returns to Japan has to be sold out of somewhere else." }
      ],
      scenarios: [
        { k: "Most likely", t: "A slow climb", p: "The Fed raises about twice in 2027, in line with its own forecast. The ECB decides one meeting at a time. Borrowing stays expensive, and most firms cope." },
        { k: "Better", t: "Energy gets cheaper", p: "Oil and gas prices fall, inflation follows, and central banks stop early. Bonds and rate-sensitive sectors such as property recover first." },
        { k: "Worse", t: "Inflation sticks", p: "Prices keep rising above 3% and more increases follow. Weaker borrowers struggle to refinance and defaults pick up." }
      ],
      signal: "Whether the ECB's 3.1% inflation forecast for 2027 is revised up or down in March.",
      sources: [
        { t: "Federal Reserve, FOMC statement, 9 December 2026", u: "https://federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm" },
        { t: "Federal Reserve, FOMC statement on the first rise of the year, 16 September 2026", u: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260916a.htm" },
        { t: "European Central Bank, monetary policy decisions, 17 December 2026", u: "https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html" },
        { t: "Bank of Japan, change in the guideline for money market operations, 18 December 2026", u: "https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf" },
        { t: "Federal Reserve, economic projections, 9 December 2026", u: "https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm" },
        { t: "European Central Bank, staff economic projections for the euro area, December 2026", u: "https://www.ecb.europa.eu/press/projections/html/ecb.projections202612_eurosystemstaff~871a29237f.en.html" },
        { t: "European Central Bank, monetary policy statement and press conference, 17 December 2026", u: "https://www.ecb.europa.eu/press/press_conference/monetary-policy-statement/2026/html/ecb.is261217~6ec8abb070.en.html" },
        { t: "US Treasury, daily par yield curve rates, December 2026", u: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value_month=202612" },
        { t: "Bank of England, Monetary Policy Summary and minutes, December 2026", u: "https://www.bankofengland.co.uk/monetary-policy-summary-and-minutes/2026/december-2026" },
        { t: "Bank of England, Monetary Policy Summary and minutes, November 2026", u: "https://www.bankofengland.co.uk/monetary-policy-summary-and-minutes/2026/november-2026/" },
        { t: "Kyodo News via Bernama, Japan's third rate rise of the year, 18 December 2026", u: "https://bernama.com/en/world/news.php?id=2649541" },
        { t: "NPR, the Fed raises rates for the second time this year, 9 December 2026", u: "https://www.opb.org/article/2026/12/09/federal-reserve-raises-interest-rate-despite-trump-pressure/" }
      ]
    },
    {
      slug: "memory-chip-boom",
      industry: "technology",
      big: { n: "79%", t: "of this year's chip growth is memory" },
      brief: ["Chip sales are forecast to reach $1.8 trillion in 2026, more than double last year.", "Most of the jump is memory chips, helped by higher prices. Without them, growth is about 38%.", "Growth built on prices can reverse quickly when new supply arrives."],
      section: "industry",
      date: "2026-12-27",
      title: "Nearly four-fifths of this year's chip boom is memory",
      dek: "Global chip sales are set to more than double in 2026. Take out one product and the picture looks far calmer.",
      chart: {
        type: "stack",
        title: "World chip sales by type",
        note: "Billions of US dollars. 2026 and 2027 are WSTS forecasts.",
        keys: ["Memory", "Logic", "All other"],
        rows: [
          { l: "2025", parts: [230, 300, 266], total: "796" },
          { l: "2026", parts: [1023, 464, 316], total: "1,803" },
          { l: "2027", parts: [1535, 691, 373], total: "2,599" }
        ]
      },
      body: [
        { h: "What happened" },
        { p: "World Semiconductor Trade Statistics, the body that counts the industry's sales, now expects the chip market to reach $1.8 trillion in 2026, up 126.6% in a single year. It sees $2.6 trillion in 2027. The 2026 figure is about $292 billion higher than its own forecast from the spring. [1]" },
        { h: "The number inside the number" },
        { p: "Memory chips, which store data, are forecast to grow from $230 billion to $1,023 billion this year. [1] By our calculation that is about 79% of all the growth in the industry. Without memory, chip sales would still rise by a healthy 38%, though nobody would call it a doubling." },
        { p: "The reason is artificial intelligence. AI data centres need huge amounts of fast memory, and makers cannot expand quickly. So buyers pay more for each chip. WSTS says higher selling prices, as well as higher demand, are behind the jump. [1]" },
        { h: "Why it matters" },
        { p: "Growth that comes from price behaves differently from growth that comes from volume. When supply catches up, prices can fall quickly, and memory has a long history of booms followed by gluts." },
        { p: "Someone also pays the bill. Phones, laptops, cars and servers all use memory. Their makers must accept thinner profits, raise prices or put less memory in each product." },
        { p: "The gains are uneven across the map. WSTS expects sales in the Americas to rise 160% in 2026 and in Asia Pacific 120%, against 85% in Europe and 54% in Japan. [1]" },
        { h: "Not everyone is convinced" },
        { p: "Some analysts think the 2027 forecast of 44% growth is too high. One published critique points out that memory and logic chips account for about 93% of the extra revenue WSTS added to its 2027 forecast since June, so the outlook leans heavily on AI spending. [2]" }
      ],
      scenarios: [
        { k: "Most likely", t: "Growth slows but continues", p: "AI spending carries on through 2027. Memory prices stop climbing in the second half as new supply arrives." },
        { k: "Better", t: "AI spreads to devices", p: "Phones and PCs with built-in AI need more memory, so demand widens beyond a handful of data centre owners." },
        { k: "Worse", t: "A familiar bust", p: "Large technology companies trim spending just as new factories open. Prices fall sharply and memory makers' profits go with them." }
      ],
      signal: "Spending plans from the largest cloud companies in their next quarterly results.",
      sources: [
        { t: "WSTS, Autumn 2026 semiconductor market forecast, 1 December 2026", u: "https://www.wsts.org/esraCMS/extension/media/f/WST/7884/WSTS-Autumn-FC-Release-2026-12-01-draft.pdf" },
        { t: "24/7 Wall St., critique of the WSTS 2027 forecast, 8 December 2026", u: "https://247wallst.com/technology-3/2026/12/08/semiconductor-growth-in-2027-wont-meet-wsts-forecast-of-44-1/" }
      ]
    },
    {
      slug: "ai-goods-carry-world-trade",
      big: { n: "47%", t: "of trade growth comes from AI-related goods" },
      brief: ["World goods trade is forecast to grow 3.9% in 2026, about twice the first estimate.", "AI-related goods are a small share of trade but drive nearly half of its growth.", "If AI spending slows, trade loses its main engine while energy exports are still weak."],
      section: "trade",
      date: "2026-12-27",
      title: "One-seventh of world trade is driving nearly half its growth",
      dek: "Chips and servers have covered for a severe energy shock. That makes global trade look sturdier than it is.",
      chart: {
        type: "bars",
        title: "AI-related goods in world trade, first half of 2026",
        note: "Percent, by value.",
        rows: [
          { l: "Share of all goods trade", v: 14.8, t: "14.8%" },
          { l: "Share of the growth", v: 47, t: "47%", hi: 1 }
        ],
        max: 60
      },
      body: [
        { h: "What happened" },
        { p: "In March the World Trade Organization expected goods trade to grow 1.9% in 2026. In October it roughly doubled that to 3.9%, and it forecasts 4.1% for 2027. [1] [2] The upgrade came during a year of conflict in the Middle East and new trade barriers." },
        { p: "The explanation is a narrow group of products: chips, servers and the equipment around them. Trade in these AI-related goods grew 67% in the first half of 2026. They made up 14.8% of goods trade by value and 47% of its growth. [1] [2]" },
        { h: "The regions tell the real story", c: {
          type: "bars", title: "Expected change in goods exports, 2026", note: "Percent, by volume. WTO forecast, October 2026.", max: 20, div: 1,
          rows: [
            { l: "Asia", v: 9.9, t: "+9.9%", hi: 1 },
            { l: "North America", v: 5.7, t: "+5.7%" },
            { l: "Africa", v: 5.6, t: "+5.6%" },
            { l: "South America", v: 3.4, t: "+3.4%" },
            { l: "Europe", v: -0.1, t: "−0.1%" },
            { l: "Middle East", v: -17.2, t: "−17.2%" }
          ] } },
        { p: "Asia adds about four percentage points to world trade growth, which is more than the entire 3.9% total. The Middle East subtracts from it. Its crude oil exports fell 24% in the first half of the year and its liquefied gas exports fell 47%. [2]" },
        { p: "Europe is close to standing still. In 2025 it sold 35.5% of the world's exports but only 10.6% of the AI-related goods that are growing. [2]" },
        { h: "Why it matters" },
        { p: "A total can hide a dependency. If companies slow their AI spending, trade loses its main engine while the energy damage remains. The WTO names this as a key risk. [2]" },
        { p: "Trade barriers add friction as well. By the end of June, import barriers added since 2009 covered 29.6% of what G20 countries buy from abroad. In November the WTO said the pile of such measures was the largest since it began counting in 2009. [3] Countries that joined the electronics supply chain are gaining. Countries that export energy through disrupted routes, or older manufactured goods, are not." }
      ],
      scenarios: [
        { k: "Most likely", t: "Steady but lopsided", p: "Trade grows around 4% in 2027, close to the WTO forecast, with Asia far ahead of everyone else." },
        { k: "Better", t: "Energy routes reopen", p: "Middle East exports recover, fuel costs fall and growth spreads to more regions and products." },
        { k: "Worse", t: "Two engines stall", p: "AI investment cools while energy exports stay blocked. Trade growth falls back towards the 1.9% first forecast for 2026." }
      ],
      signal: "New export orders. The WTO's December reading was still above normal but had cooled since July, which can point to slower trade ahead. [4]",
      sources: [
        { t: "WTO, Global Trade Outlook and Statistics, October 2026 summary", u: "https://www.wto.org/english/res_e/publications_e/global-trade-outlook-and-statistics_execsum_e.htm" },
        { t: "WTO, Global Trade Outlook and Statistics, October 2026 full report", u: "https://www.wto.org/english/res_e/booksp_e/gtos1026_e.pdf" },
        { t: "WTO, report on G20 trade measures, 23 November 2026", u: "https://wto.org/english/news_e/news26_e/tmg20_23nov26_559_e.htm" },
        { t: "WTO, Goods Trade Barometer, 11 December 2026", u: "https://www.wto.org/english/news_e/news26_e/wtoi_11dec26_584_e.htm" }
      ]
    },
    {
      slug: "banks-ai-agents",
      big: { n: "2%", t: "of UK firms answering give AI agents broad freedom" },
      brief: ["Most UK financial firms that answered use AI agents that suggest and leave the decision to a person.", "Banks hold back because the firm stays responsible when an agent makes a mistake.", "More freedom is likely to come in small steps, starting with low-risk tasks."],
      section: "ai-finance",
      date: "2026-12-27",
      title: "Banks have hired AI agents. Few let them act alone",
      dek: "Four in five UK firms surveyed use agents that recommend. Only one in fifty lets them decide broadly. The gap is about who takes the blame.",
      chart: {
        type: "bars",
        title: "How much freedom UK financial firms give AI agents",
        note: "Percent of firms answering. Firms could report more than one type.",
        max: 100,
        rows: [
          { l: "Recommends, a person acts", v: 80, t: "80%" },
          { l: "Acts within fixed rules", v: 46, t: "46%" },
          { l: "Acts, with some approvals", v: 22, t: "22%" },
          { l: "Broad freedom to act", v: 2, t: "2%", hi: 1 }
        ]
      },
      body: [
        { h: "What happened" },
        { p: "An AI agent is software that can carry out a task in several steps, such as checking an invoice and then paying it. A survey by the Bank of England and the Financial Conduct Authority, published in October, shows how far finance has gone. Among firms that answered, 80% use agents that suggest an action for a person to approve. Just 2% use agents with broad freedom. [1]" },
        { p: "The wider technology is now ordinary. The European Banking Authority says 99% of banks in the EU and the wider European Economic Area use some form of AI, up 26 percentage points since 2023. [2] In payments, where mistakes move real money, 14% are working on agents and 5% have them running. [3]" },
        { h: "Why banks are holding back" },
        { p: "The difficulty is responsibility. If an agent sends money to the wrong account, someone must answer for it. The UK regulator's position is that responsibility stays with the firm and its senior managers. [4]" },
        { p: "Other authorities are still asking questions. New York's financial regulator opened a consultation on 3 December with 26 questions about agents that act for customers, and wants answers by 16 February. [5]" },
        { h: "Why it matters" },
        { p: "For customers, agents could make banking faster: disputes settled in minutes, savings moved to better rates without asking. The same speed helps criminals if an agent is tricked." },
        { p: "For banks, the savings depend on removing steps that people do today. While a person approves every action, much of the cost remains." },
        { p: "There is a quieter risk too. The European regulator warns that many banks rely on the same few technology providers. [2] One failure could reach a large part of the system at once." }
      ],
      scenarios: [
        { k: "Most likely", t: "Freedom by small steps", p: "Firms let agents finish low-value, reversible tasks alone and keep people in charge of payments and lending." },
        { k: "Better", t: "Clear rules arrive", p: "Regulators agree how to identify an agent and who pays when it errs. Banks then expand with confidence." },
        { k: "Worse", t: "A public failure", p: "An agent causes a visible loss at a large firm. Regulators tighten quickly and projects are frozen across the industry." }
      ],
      signal: "What New York's regulator does after its consultation closes on 16 February.",
      sources: [
        { t: "Bank of England and FCA, Artificial intelligence in UK financial services 2026", u: "https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026" },
        { t: "European Banking Authority, Innovation Trends Factsheet release, 3 December 2026", u: "https://eba.europa.eu/publications-and-media/press-releases/nearly-all-eu-banks-use-ai-tokenisation-gaining-momentum-and-preparations-quantum-related-security" },
        { t: "European Banking Authority, Innovation Trends Factsheet 2026, December 2026", u: "https://www.eba.europa.eu/sites/default/files/2026-12/32cc4974-3358-4712-b2ff-2b6b46565e48/EBA%20innovation%20trends%20factsheet.pdf" },
        { t: "Financial Conduct Authority, Our approach to Agentic AI, 24 November 2026", u: "https://www.fca.org.uk/firms/innovation/ai-approach/agentic-ai" },
        { t: "New York Department of Financial Services, request for information on agentic AI, 3 December 2026", u: "https://www.dfs.ny.gov/industry-guidance/industry-letters/il20261203-Request-for-Information-Regarding-Consumer-Facing-Agentic-AI" }
      ]
    }
  ]
};
