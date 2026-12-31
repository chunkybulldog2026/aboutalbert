// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));

// Work explorer data. stories and briefings feed the running totals above the list.
const SECTORS = [
  { id: 'tech', label: 'Tech' },
  { id: 'public', label: 'Public affairs' },
  { id: 'sports', label: 'Sports & entertainment' },
  { id: 'consumer', label: 'Consumer' },
  { id: 'all', label: 'All' }
];

const CASES = [
  {
    id: 'search', sectors: ['tech'], wide: true, name: 'Search.com / Ad.com', line: 'AI search launch and a $35B bid for Chrome',
    num: '96', numLabel: 'stories', stories: 96, briefings: 18,
    title: 'Launching an AI search engine, then bidding $35 billion for Google Chrome',
    copy: 'Led media relations for the Search.com launch, which pays publishers whose content its AI answers use, and for its bid to buy Chrome during the Google antitrust case. Secured 18 interviews and briefings plus a Forrester analyst briefing.',
    tiles: [
      { img: 'story-search-bi.jpg', outlet: 'Business Insider', url: 'https://www.businessinsider.com/chrome-buyers-web-browser-google-antitrust-case-search-perplexity-yahoo-2025-8' },
      { img: 'story-search-admonsters.jpg', outlet: 'AdMonsters', url: 'https://www.admonsters.com/search-com-has-a-novel-approach-to-ai-search-pay-publishers-for-their-content/' }
    ],
    metrics: [['96', 'stories'], ['738M', 'combined audience'], ['18', 'interviews and briefings'], ['$13M+', 'advertising value equivalency']],
    links: [['Decrypt', 'https://decrypt.co/335357/google-gets-35-billion-offer-chrome-ai-browser-escalates'], ['MediaPost', 'https://www.mediapost.com/publications/article/408176/searchcoms-35b-bid-for-google-chrome-tops-perpl.html'], ['SiliconANGLE', 'https://siliconangle.com/2025/08/06/search-com-launches-ai-platform-rewards-users-revenue-share-media/']]
  },
  {
    id: 'streamtv', sectors: ['tech'], name: 'StreamTV Show', line: 'The streaming industry’s largest event',
    num: '194', numLabel: 'stories', stories: 194, briefings: 0,
    title: 'Putting 10 journalists on stage at the streaming industry’s biggest event',
    copy: 'Led media relations for the 2026 StreamTV Show. Recruited reporters from Axios, Business Insider, CNET and Forbes as session moderators and grew media attendance 26%. StreamTV Europe in Lisbon added 134 stories, six of them in The Hollywood Reporter.',
    tiles: [],
    metrics: [['194', 'stories'], ['773M', 'combined audience'], ['10', 'journalist moderators'], ['63', 'media attendees, up 26%']],
    links: [['NewscastStudio', 'https://www.newscaststudio.com/2026/06/22/at-streamtv-show-a-growth-story-runs-into-its-own-math-and-measurement/']]
  },
  {
    id: 'impossible', sectors: ['tech'], name: 'Impossible Cloud', line: 'Hamburg cloud-storage startup',
    num: '26', numLabel: 'briefings', stories: 118, briefings: 26,
    title: 'Taking a cloud-storage startup from seed round to analyst award',
    copy: 'Announced the company’s $7.6M seed round, then secured 26 media and analyst briefings in a year: VentureBeat, The Block and CRN, plus Frost & Sullivan, Gartner, Forrester, IDC and Omdia. The company went on to win a Frost & Sullivan Best Practices award.',
    tiles: [
      { img: 'story-impossible-vb.jpg', outlet: 'VentureBeat', url: 'https://venturebeat.com/business/impossible-cloud-raises-7-6m-to-decentralize-cloud-services-with-web3/' },
      { img: 'story-impossible-info.jpg', outlet: 'The Information', url: 'https://www.theinformation.com/articles/crypto-vcs-arent-celebrating-this-rally-just-yet' }
    ],
    metrics: [['118', 'stories in 2023'], ['26', 'media and analyst briefings'], ['37', 'stories on the seed round'], ['$7.6M', 'seed round announced']],
    links: [['The Block', 'https://www.theblock.co/post/216051/impossible-cloud-raises-7-million-to-decentralize-storage'], ['Tech.eu', 'https://tech.eu/2023/03/02/hamburgs-impossible-cloud-makes-it-rain-in-e7-million-seed-round/']]
  },
  {
    id: 'planetcast', sectors: ['tech'], name: 'Planetcast', line: 'NAB, BroadcastAsia and IBC',
    num: '32', numLabel: 'briefings', stories: 128, briefings: 32,
    title: 'Media and analyst programs at broadcast-tech trade shows on three continents',
    copy: 'Secured briefings for the broadcast-technology company at NAB Show in Las Vegas, BroadcastAsia in Singapore and IBC in Amsterdam, with Frost & Sullivan, Caretta Research, TV Tech, Sports Video Group and StreamTV Insider. Planetcast also won an APB+ Award for sports broadcasting.',
    tiles: [],
    metrics: [['32', 'media and analyst briefings'], ['128', 'stories']],
    notes: ['Coverage in TVNewsCheck, Sports Video Group, Advanced Television, Broadband TV News and Cablefax.'],
    links: []
  },
  {
    id: 'viamedia', sectors: ['tech'], name: 'Viamedia and ShowSeeker', line: 'Local TV ad tech',
    num: '376', numLabel: 'stories', stories: 376, briefings: 13,
    title: 'Two ad tech clients: 376 stories, 31 award wins and an acquisition by Charter',
    copy: 'Ran day-to-day PR for Viamedia, reaching 157.8% and 170% of its annual KPIs, and pitched 650+ journalists when its antitrust case against Comcast moved forward. Secured analyst briefings with Frost & Sullivan, SmartTech Research and Jeff Kagan for ShowSeeker, which Charter’s Spectrum Reach later acquired.',
    tiles: [
      { outlet: 'Light Reading', headline: 'Charter’s ad unit buys ShowSeeker', url: 'https://www.lightreading.com/video-streaming/charter-s-ad-unit-buys-showseeker' },
      { outlet: 'MediaPost', headline: 'Viamedia acquires LocalFactor, strengthens local advertising', url: 'https://www.mediapost.com/publications/article/404476/viamedia-acquires-localfactor-strengthens-local-a.html' }
    ],
    metrics: [['376', 'Viamedia stories, 2024–2025'], ['31', 'industry award wins']],
    links: [['Cablefax', 'https://www.cablefax.com/distribution/viamedia-hits-100-providers']]
  },
  {
    id: 'scte', sectors: ['tech'], name: 'SCTE TechExpo26', line: 'The cable industry’s technology conference',
    num: '574', numLabel: 'media hits', stories: 574, briefings: 0,
    title: 'The cable industry’s technology conference, from PCMag to C-SPAN',
    copy: 'Supported media relations for SCTE’s annual TechExpo in Atlanta. Coverage ran from PCMag and Light Reading to C-SPAN’s broadcast of FCC Chair Brendan Carr’s remarks, and estimated views rose 82% from the year before.',
    tiles: [
      { outlet: 'PCMag', headline: 'One of cable’s growing network security threats doesn’t involve Chinese hackers', url: 'https://www.pcmag.com/news/one-of-cables-growing-network-security-threats-doesnt-involve-chinese-hackers' },
      { outlet: 'C-SPAN', headline: 'FCC Chair Brendan Carr speaks at tech conference', url: 'https://www.c-span.org/program/public-affairs-event/fcc-chair-brendan-carr-speaks-at-tech-conference/666386', verb: 'Watch' }
    ],
    metrics: [['574', 'media hits'], ['689M', 'combined reach']],
    links: [['Light Reading', 'https://www.lightreading.com/cable-technology/techexpo-wrap-up-cable-goes-back-to-the-future']]
  },
  {
    id: 'polb', sectors: ['public'], wide: true, name: 'Port of Long Beach', line: 'CEO media program, Davos and New York',
    num: '71', numLabel: 'briefings', stories: 473, briefings: 71,
    title: 'Making a new port CEO a go-to voice on trade, tariffs and the economy',
    copy: 'Secured 71 media briefings for CEO Dr. Noel Hacegaba in his first year, including 10 interviews at the World Economic Forum in Davos and New York briefings with AP, Bloomberg, Reuters, The New York Times and The Wall Street Journal.',
    tiles: [
      { outlet: 'Bloomberg TV', headline: 'Port of Long Beach CEO Hacegaba speaks to BTV at Davos', url: 'https://www.bloomberg.com/news/videos/2026-01-22/port-of-long-beach-ceo-hacegaba-speaks-to-btv-at-davos-video', verb: 'Watch' },
      { outlet: 'Reuters', headline: 'New trade map takes shape in Davos as world adjusts to Trump tariffs', url: 'https://www.reuters.com/world/americas/new-trade-map-takes-shape-davos-world-adjusts-trump-tariffs-2026-01-22/' }
    ],
    metrics: [['71', 'CEO media briefings'], ['51', 'stories from 10 Davos interviews'], ['383', 'placements from monthly economic briefings'], ['39', 'stories from one LA Times exclusive']],
    notes: ['Supply Chain Insight: pitched the Port’s monthly media briefings, where the CEO and guests from the National Retail Federation and Harbor Trucking Association explain how tariffs and trade hit businesses and shoppers. Results included an AP story in 38 outlets and an NPR Marketplace interview aired 122 times on 60 stations.'],
    links: [['Bloomberg', 'https://www.bloomberg.com/news/articles/2026-01-15/port-of-long-beach-had-record-year-in-2025-despite-trade-turmoil'], ['Los Angeles Times', 'https://www.latimes.com/business/story/2026-08-05/port-of-long-beach-buys-downtown-office-tower-as-vacancies-surge'], ['Semafor', 'https://www.semafor.com/article/02/20/2026/why-the-port-of-long-beach-is-betting-that-us-imports-will-continue-to-grow'], ['NPR Marketplace', 'https://www.marketplace.org/story/2026/10/19/ports-see-tsunami-of-imports-thank-to-tariff-geopolitical-uncertainty']]
  },
  {
    id: 'tsk', sectors: ['sports'], name: 'Texas Super Kings', line: 'Major League Cricket season campaign',
    num: '1,100+', numLabel: 'stories', stories: 1100, briefings: 8,
    title: 'Putting a Dallas–Fort Worth cricket team on the national sports map in one season',
    copy: 'Led a two-month season campaign for the Major League Cricket franchise: five announcements, eight media briefings with players and ownership, a North Texas Food Bank activation that ran on local TV and a Forbes feature.',
    tiles: [
      { outlet: 'Forbes', headline: 'The most valuable skill in American cricket has nothing to do with cricket', url: 'https://www.forbes.com/sites/vibhasratanjee/2026/08/04/the-most-valuable-skill-in-american-cricket-has-nothing-to-do-with-cricket/' },
      { outlet: 'Yahoo Sports', headline: 'The Forbes feature, republished for Yahoo Sports readers', url: 'https://sports.yahoo.com/articles/most-valuable-skill-american-cricket-002428085.html' }
    ],
    metrics: [['1,100+', 'earned placements'], ['8.68B', 'total reach'], ['$80.2M', 'advertising value equivalency'], ['57', 'Dallas–Fort Worth TV segments']],
    links: []
  },
  {
    id: 'longgame', sectors: ['sports'], name: 'Willow: The Long Game', line: 'Cricket documentary',
    num: '30', numLabel: 'stories', stories: 30, briefings: 4,
    title: 'Turning a cricket documentary into a Wall Street Journal review and a Reuters feature',
    copy: 'Led media outreach for The Long Game: Saurabh Netravalkar, Between Two Worlds, about the Oracle engineer who helped the U.S. upset Pakistan at the T20 World Cup. Secured interviews with Forbes, Reuters, The Observer and Heavy, then ran the awards campaign.',
    tiles: [
      { img: 'story-longgame-wsj.jpg', outlet: 'The Wall Street Journal', url: 'https://www.wsj.com/arts-culture/television/the-long-game-saurabh-netravalkar-between-two-worlds-review-an-education-in-cricket-e9977129' },
      { img: 'story-longgame-forbes.jpg', outlet: 'Forbes', url: 'https://www.forbes.com/sites/vibhasratanjee/2026/06/08/the-software-engineer-who-stunned-the-cricket-world-runs-on-a-different-operating-system/' }
    ],
    metrics: [['30', 'stories'], ['691M', 'combined audience'], ['5.04M', 'estimated views']],
    links: [['Reuters', 'https://www.reuters.com/sports/cricket/netravalkar-juggles-tech-job-while-chasing-olympic-dream-2026-06-08/']]
  },
  {
    id: 'willow', sectors: ['sports'], name: 'Willow by Cricbuzz', line: 'T20 World Cup, FAST channel, Prime Video',
    num: '315', numLabel: 'stories', stories: 315, briefings: 6,
    title: 'Bringing cricket to American viewers, from the T20 World Cup to Prime Video',
    copy: 'Media relations for North America’s cricket network around the 2024 T20 World Cup, when the U.S. team upset Pakistan, the Willow Sports FAST channel and the network’s launch on Prime Video.',
    tiles: [
      { outlet: 'CNBC', headline: 'U.S. national cricket team wins upset against Pakistan in Cricket World Cup', url: 'https://www.cnbc.com/video/2024/06/07/u-s-national-cricket-team-wins-upset-against-pakistan-in-cricket-world-cup.html', verb: 'Watch' },
      { outlet: 'New York Post', headline: 'Bowled over: YES to televise seven Major League Cricket matches', url: 'https://nypost.com/2024/06/13/media/bowled-over-yes-to-televise-seven-major-league-cricket-matches/' }
    ],
    metrics: [['259', 'stories around the 2024 T20 World Cup'], ['56', 'stories for the FAST channel and Prime Video launches']],
    links: [['Front Office Sports', 'https://frontofficesports.com/usa-cricket-is-on-the-cusp-of-a-historic-win-but-who-can-watch/'], ['Sports Business Journal', 'https://www.sportsbusinessjournal.com/Articles/2023/11/14/Unpacks/unpacks-willow-cricket/']]
  },
  {
    id: 'curacao', sectors: ['public', 'consumer'], name: 'Curacao', line: 'A retailer’s response to the 2025 immigration raids',
    stories: 42, briefings: 6,
    title: 'Getting a retailer’s response to the immigration raids onto TV in three cities',
    copy: 'Led media relations for Curacao’s free program delivering essentials and food to families afraid to leave home, with TV interviews on KCAL, KGUN 9 and KLAS, and for its program forgiving the balances of customers affected by deportation.',
    tiles: [
      { img: 'story-curacao-cbs.jpg', outlet: 'CBS News Los Angeles', url: 'https://www.cbsnews.com/losangeles/video/curacao-launches-free-program-to-help-residents-affected-by-immigration-sweeps/' },
      { img: 'story-curacao-nbc.jpg', outlet: 'NBC Los Angeles', url: 'https://www.nbclosangeles.com/news/local/curacao-program-debt-deportation-cases/3884084' }
    ],
    metrics: [['29', 'stories on the assistance program'], ['13', 'stories on debt relief'], ['6+', 'TV interviews'], ['660M', 'combined audience']],
    links: [['LAist', 'https://laist.com/news/curacao-is-launching-an-assistance-program-for-families-affected-by-immigration-enforcement-heres-how-to-apply'], ['KGUN 9', 'https://www.kgun9.com/news/community-inspired-journalism/northside-news/curacao-offers-free-household-essentials-to-tucson-families-in-need'], ['ABC7', 'https://abc7.com/post/retailer-curacao-launches-program-cover-debt-customers-deported-during-immigration-raids/19002887/'], ['Telemundo 52', 'https://www.telemundo52.com/noticias/local/tiendas-curacao-lanza-programa-cubrir-deudas-clientes-deportacion/']]
  },
  {
    id: 'odwalla', sectors: ['consumer'], name: 'Odwalla', line: 'Juice brand relaunch at Expo West',
    num: '19', numLabel: 'stories', stories: 19, briefings: 3,
    title: 'Relaunching a juice brand Coca-Cola shut down',
    copy: 'Secured Expo West interviews with Axios and BevNET for Grupo Jumex’s U.S. leadership, plus a Food Business News interview, as the brand returned to shelves.',
    tiles: [
      { img: 'story-odwalla-axios.jpg', outlet: 'Axios', url: 'https://www.axios.com/pro/retail-deals/2025/03/18/odwalla-juice-smoothie-relaunch-coca-cola-jumex' },
      { img: 'story-odwalla-bevnet.jpg', outlet: 'BevNET', url: 'https://www.bevnet.com/news/2025/expo-west-jumex-u-s-chief-talks-odwalla-revival' }
    ],
    metrics: [['19', 'stories'], ['138M', 'combined audience'], ['598K', 'estimated views']],
    links: [['Food Processing', 'https://www.foodprocessing.com/podcasts/podcast/55283401/how-grupo-jumex-is-working-to-bring-back-odwalla-juices-smoothies-to-us-market']]
  },
  {
    id: 'utah', sectors: ['sports'], name: 'Utah 360°', line: 'NIL app launch, PRSA-LA PRISM Award',
    num: '522', numLabel: 'stories', stories: 522, briefings: 0,
    title: 'A Ram truck for every Utah football scholarship player',
    copy: 'Helped execute the PRSA-LA PRISM Award-winning launch of the Utah 360° fan app, built around an NIL deal giving all 85 scholarship football players a new truck.',
    tiles: [
      { img: 'story-utah-espn.jpg', outlet: 'ESPN', url: 'https://www.espn.com/college-sports/story/_/id/38575432/utah-utes-football-receive-trucks-nil-partnership' },
      { img: 'story-utah-usatoday.jpg', outlet: 'USA Today', url: 'https://www.usatoday.com/story/sports/ncaaf/2023/10/05/utah-utes-football-players-dodge-trucks-nil-deal/71072563007/' }
    ],
    metrics: [['522', 'stories'], ['46.58M', 'readers reached'], ['$35M+', 'earned media value']],
    links: [['CBS Sports', 'https://www.cbssports.com/college-football/news/watch-utah-nil-collective-gifts-brand-new-dodge-ram-1500-trucks-to-all-85-scholarship-football-players/']]
  }
];

// Clip wall: real story screenshots. x/y in % of the hero, w in vw, r in degrees.
const CLIPS = [
  { img: 'story-search-bi.jpg', outlet: 'Business Insider', note: 'Search.com · 96 stories', url: 'https://www.businessinsider.com/chrome-buyers-web-browser-google-antitrust-case-search-perplexity-yahoo-2025-8', x: 63, y: 5, w: 23, r: -3, z: 2 },
  { outlet: 'Bloomberg', headline: 'Port of Long Beach had record year in 2025 despite trade turmoil', note: 'Port of Long Beach · 71 CEO briefings', url: 'https://www.bloomberg.com/news/articles/2026-01-15/port-of-long-beach-had-record-year-in-2025-despite-trade-turmoil', x: 84, y: 3, w: 18, r: 4, z: 1 },
  { img: 'story-impossible-vb.jpg', outlet: 'VentureBeat', note: 'Impossible Cloud · 26 briefings', url: 'https://venturebeat.com/business/impossible-cloud-raises-7-6m-to-decentralize-cloud-services-with-web3/', x: 66, y: 40, w: 20, r: 2, z: 3 },
  { outlet: 'CNBC', headline: 'U.S. national cricket team wins upset against Pakistan in Cricket World Cup', note: 'Willow · 259 World Cup stories', url: 'https://www.cnbc.com/video/2024/06/07/u-s-national-cricket-team-wins-upset-against-pakistan-in-cricket-world-cup.html', x: 85, y: 37, w: 17, r: -5, z: 2 },
  { img: 'story-longgame-wsj.jpg', outlet: 'The Wall Street Journal', note: 'Willow · The Long Game', url: 'https://www.wsj.com/arts-culture/television/the-long-game-saurabh-netravalkar-between-two-worlds-review-an-education-in-cricket-e9977129', x: 70, y: 70, w: 20, r: -2, z: 2 },
  { img: 'story-longgame-forbes.jpg', outlet: 'Forbes', note: 'Willow · The Long Game', url: 'https://www.forbes.com/sites/vibhasratanjee/2026/06/08/the-software-engineer-who-stunned-the-cricket-world-runs-on-a-different-operating-system/', x: 47, y: 74, w: 17, r: 5, z: 1 },
  { outlet: 'Reuters', headline: 'Netravalkar juggles tech job while chasing Olympic dream', note: 'Willow · The Long Game', url: 'https://www.reuters.com/sports/cricket/netravalkar-juggles-tech-job-while-chasing-olympic-dream-2026-06-08/', x: 35, y: 1, w: 15, r: 5, z: 1 },
  { outlet: 'Semafor', headline: 'Why the Port of Long Beach is betting that US imports will continue to grow', note: 'Port of Long Beach', url: 'https://www.semafor.com/article/02/20/2026/why-the-port-of-long-beach-is-betting-that-us-imports-will-continue-to-grow', x: 89, y: 71, w: 14, r: 4, z: 1 },
  { img: 'story-utah-espn.jpg', outlet: 'ESPN', note: 'Utah 360° · 522 stories', url: 'https://www.espn.com/college-sports/story/_/id/38575432/utah-utes-football-receive-trucks-nil-partnership', x: -3, y: 72, w: 17, r: -6, z: 1 },
  { img: 'story-curacao-cbs.jpg', outlet: 'CBS News Los Angeles', note: 'Curacao · 6+ TV interviews', url: 'https://www.cbsnews.com/losangeles/video/curacao-launches-free-program-to-help-residents-affected-by-immigration-sweeps/', x: 14, y: 82, w: 15, r: 4, z: 2 },
  { img: 'story-utah-usatoday.jpg', outlet: 'USA Today', note: 'Utah 360° · PRSA-LA PRISM Award', url: 'https://www.usatoday.com/story/sports/ncaaf/2023/10/05/utah-utes-football-players-dodge-trucks-nil-deal/71072563007/', x: 31, y: 84, w: 14, r: -3, z: 1 },
  { img: 'story-odwalla-axios.jpg', outlet: 'Axios', note: 'Odwalla · Expo West interview', url: 'https://www.axios.com/pro/retail-deals/2025/03/18/odwalla-juice-smoothie-relaunch-coca-cola-jumex', x: -5, y: 30, w: 14, r: 5, z: 1 },
  { outlet: 'Forbes', headline: 'The most valuable skill in American cricket has nothing to do with cricket', note: 'Texas Super Kings · 1,100+ stories', url: 'https://www.forbes.com/sites/vibhasratanjee/2026/08/04/the-most-valuable-skill-in-american-cricket-has-nothing-to-do-with-cricket/', x: 15, y: 2, w: 15, r: -4, z: 1 },
  { img: 'story-curacao-nbc.jpg', outlet: 'NBC Los Angeles', note: 'Curacao · debt relief', url: 'https://www.nbclosangeles.com/news/local/curacao-program-debt-deportation-cases/3884084', x: 94, y: 18, w: 12, r: -8, z: 1 }
];

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

{
  const wall = document.querySelector('.wall');
  if (wall) {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    wall.innerHTML = CLIPS.map((c, i) => `
      <a class="clip${c.img ? '' : ' text'}${still ? '' : ' drop'}" href="${esc(c.url)}" target="_blank" rel="noreferrer"
         style="--x:${c.x}%;--y:${c.y}%;--w:${c.w}vw;--r:${c.r}deg;--d:${(i * 0.06).toFixed(2)}s;z-index:${c.z}" data-depth="${c.z}">
        ${c.img ? `<img src="${esc(c.img)}" alt="${esc(c.outlet)} story">` : `<span class="print"><span class="print-outlet">${esc(c.outlet)}</span><span class="print-head">${esc(c.headline)}</span><span class="print-body" aria-hidden="true"></span></span>`}
        <span class="tag"><b>${esc(c.outlet)}</b>${esc(c.note)}</span>
      </a>`).join('');

    // Gentle parallax on desktop pointers
    const hero = document.querySelector('.hero');
    const fine = window.matchMedia('(pointer: fine) and (min-width: 901px)');
    let raf = 0;
    hero?.addEventListener('pointermove', e => {
      if (still || !fine.matches || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = hero.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        wall.querySelectorAll('.clip').forEach(el => {
          const d = Number(el.dataset.depth) * 6;
          el.style.setProperty('--px', `${(-dx * d).toFixed(1)}px`);
          el.style.setProperty('--py', `${(-dy * d).toFixed(1)}px`);
        });
      });
    });
  }
}

{
  const desk = document.querySelector('.desk');
  if (desk) {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const BOARDS = [
      { id: 'tech', label: 'Tech', thumbs: ['story-search-bi.jpg', 'story-impossible-vb.jpg'], r: -2 },
      { id: 'public', label: 'Public affairs', thumbs: ['story-curacao-cbs.jpg', 'story-curacao-nbc.jpg'], r: 1.5 },
      { id: 'sports', label: 'Sports & entertainment', thumbs: ['story-longgame-wsj.jpg', 'story-utah-espn.jpg'], r: -1 },
      { id: 'consumer', label: 'Consumer', thumbs: ['story-odwalla-axios.jpg', 'story-curacao-cbs.jpg'], r: 2 }
    ];
    const fmt = n => n.toLocaleString('en-US');
    const casesFor = id => CASES.filter(c => c.sectors.includes(id));
    const totals = list => ({
      n: list.length,
      stories: list.reduce((a, c) => a + c.stories, 0),
      briefings: list.reduce((a, c) => a + c.briefings, 0)
    });
    let open = null;
    let page = 0;

    const tile = t => t.img
      ? `<a class="story-tile" href="${esc(t.url)}" target="_blank" rel="noreferrer"><img src="${esc(t.img)}" alt="${esc(t.outlet)} story"><span><strong>${esc(t.outlet)}</strong><b>View story ↗</b></span></a>`
      : `<a class="headline-tile" href="${esc(t.url)}" target="_blank" rel="noreferrer"><strong>${esc(t.outlet)}</strong><span>${esc(t.headline)}</span><b>${esc(t.verb || 'Read')} ↗</b></a>`;

    const sheet = c => `
      <div class="sheet-text">
        <p class="client">${esc(c.name)}</p>
        <h3>${esc(c.title)}</h3>
        <p class="project-copy">${esc(c.copy)}</p>
        ${(c.notes || []).map(n => `<p class="project-note">${esc(n)}</p>`).join('')}
        ${c.links.length ? `<div class="case-links">${c.links.map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noreferrer">${esc(l)} ↗</a>`).join('')}</div>` : ''}
      </div>
      <div class="sheet-proof">
        ${c.tiles.length ? `<div class="story-grid">${c.tiles.map(tile).join('')}</div>` : ''}
        <div class="metric-grid">${c.metrics.map(([v, l]) => `<div><strong>${esc(v)}</strong><span>${esc(l)}</span></div>`).join('')}</div>
      </div>`;

    function renderDesk() {
      open = null;
      desk.className = 'desk';
      desk.innerHTML = BOARDS.map(b => {
        const t = totals(casesFor(b.id));
        return `<button class="board" type="button" data-board="${b.id}" style="--r:${b.r}deg">
          <span class="metal" aria-hidden="true"></span>
          <span class="paper">
            <span class="paper-label">${esc(b.label)}</span>
            <span class="paper-stats"><b>${t.n}</b> campaigns<br><b>${fmt(t.stories)}</b> stories<br><b>${t.briefings}</b> interviews and briefings</span>
            <span class="paper-thumbs" aria-hidden="true">${b.thumbs.map(src => `<img src="${src}" alt="">`).join('')}</span>
            <span class="paper-open">Open ↗</span>
          </span>
        </button>`;
      }).join('');
    }

    function renderOpen(id, idx = 0, focus = true) {
      open = id; page = idx;
      const b = BOARDS.find(x => x.id === id);
      const list = casesFor(id);
      desk.className = 'desk is-open';
      desk.innerHTML = `
        <div class="desk-bar">
          <button class="back" type="button">← All clipboards</button>
          <div class="switch" role="group" aria-label="Switch clipboard">${BOARDS.map(x => `<button type="button" data-board="${x.id}" aria-pressed="${x.id === id}">${esc(x.label)}</button>`).join('')}</div>
        </div>
        <div class="bigboard">
          <span class="metal" aria-hidden="true"></span>
          <div class="index" role="group" aria-label="${esc(b.label)} campaigns">${list.map((c, i) => `<button type="button" data-page="${i}" aria-current="${i === idx}">${esc(c.name)}</button>`).join('')}</div>
          <div class="stack">
            <article class="sheet" aria-live="polite"></article>
          </div>
          <div class="pager">
            <button type="button" data-step="-1" aria-label="Previous sheet">←</button>
            <span class="count"></span>
            <button type="button" data-step="1" aria-label="Next sheet">→</button>
          </div>
        </div>`;
      fill(false);
      if (focus) desk.querySelector('.bigboard').scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' });
    }

    function fill(animate, dir = 1) {
      const list = casesFor(open);
      const el = desk.querySelector('.sheet');
      const put = () => {
        el.innerHTML = sheet(list[page]);
        desk.querySelector('.count').textContent = `${page + 1} of ${list.length}`;
        desk.querySelectorAll('.index button').forEach((b, i) => b.setAttribute('aria-current', String(i === page)));
      };
      if (!animate || still) { put(); return; }
      el.classList.remove('flip-in');
      el.classList.add(dir > 0 ? 'flip-out' : 'flip-back');
      setTimeout(() => {
        put();
        el.classList.remove('flip-out', 'flip-back');
        el.classList.add('flip-in');
      }, 260);
    }

    function go(i, dir) {
      const n = casesFor(open).length;
      page = (i + n) % n;
      fill(true, dir);
    }

    desk.addEventListener('click', e => {
      const board = e.target.closest('[data-board]');
      if (board) { renderOpen(board.dataset.board, 0, !board.closest('.switch')); return; }
      if (e.target.closest('.back')) { renderDesk(); desk.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }); return; }
      const p = e.target.closest('[data-page]');
      if (p) { const i = Number(p.dataset.page); go(i, i >= page ? 1 : -1); return; }
      const s = e.target.closest('[data-step]');
      if (s) { const d = Number(s.dataset.step); go(page + d, d); }
    });

    document.addEventListener('keydown', e => {
      if (!open || !desk.matches(':hover, :focus-within')) return;
      if (e.key === 'ArrowRight') go(page + 1, 1);
      if (e.key === 'ArrowLeft') go(page - 1, -1);
    });

    let x0 = null;
    desk.addEventListener('touchstart', e => { if (open && e.target.closest('.sheet')) x0 = e.touches[0].clientX; }, { passive: true });
    desk.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) go(page + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    });

    renderDesk();
  }
}

// Numbers count up when they come into view
{
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nums = document.querySelectorAll('.proof strong');
  if (!still && 'IntersectionObserver' in window) {
    const run = el => {
      const target = Number(el.dataset.n);
      const t0 = performance.now();
      const tick = t => {
        const k = Math.min(1, (t - t0) / 1100);
        el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))).toLocaleString('en-US');
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
    }), { threshold: 0.6 });
    nums.forEach(el => {
      const n = Number(el.textContent.replace(/[^0-9]/g, ''));
      if (!n) return;
      el.dataset.n = n;
      el.textContent = '0';
      io.observe(el);
    });
  }
}

// Highlighted coverage: a wall of mastheads. Logos where we have them, set type otherwise.
const MASTHEADS = [
  { name: 'The Wall Street Journal', logo: 'logos/wsj.svg', ar: 301 / 28, h: 30, head: 'The Long Game review: an education in cricket', client: 'Willow', url: 'https://www.wsj.com/arts-culture/television/the-long-game-saurabh-netravalkar-between-two-worlds-review-an-education-in-cricket-e9977129' },
  { name: 'Bloomberg', size: 3.4, head: 'Port of Long Beach had record year in 2025 despite trade turmoil', client: 'Port of Long Beach', url: 'https://www.bloomberg.com/news/articles/2026-01-15/port-of-long-beach-had-record-year-in-2025-despite-trade-turmoil' },
  { name: 'VentureBeat', size: 1.6, head: 'Impossible Cloud raises $7.6M to decentralize cloud services', client: 'Impossible Cloud', url: 'https://venturebeat.com/business/impossible-cloud-raises-7-6m-to-decentralize-cloud-services-with-web3/' },
  { name: 'Reuters', logo: 'logos/reuters.svg', ar: 950 / 260.2, h: 62, head: 'Netravalkar juggles tech job while chasing Olympic dream', client: 'Willow', url: 'https://www.reuters.com/sports/cricket/netravalkar-juggles-tech-job-while-chasing-olympic-dream-2026-06-08/' },
  { name: 'Business Insider', size: 2.3, head: 'Who might buy Chrome if Google had to sell it', client: 'Search.com', url: 'https://www.businessinsider.com/chrome-buyers-web-browser-google-antitrust-case-search-perplexity-yahoo-2025-8' },
  { name: 'CBS News Los Angeles', logo: 'logos/cbs.svg', ar: 1, h: 34, label: 'CBS News LA', head: 'Curacao launches free program for residents affected by immigration sweeps', client: 'Curacao', url: 'https://www.cbsnews.com/losangeles/video/curacao-launches-free-program-to-help-residents-affected-by-immigration-sweeps/' },
  { name: 'Forbes', logo: 'logos/forbes.svg', ar: 200 / 54, h: 62, head: 'The most valuable skill in American cricket has nothing to do with cricket', client: 'Texas Super Kings', url: 'https://www.forbes.com/sites/vibhasratanjee/2026/08/04/the-most-valuable-skill-in-american-cricket-has-nothing-to-do-with-cricket/' },
  { name: 'Semafor', size: 1.6, head: 'Why the Port of Long Beach is betting that US imports will continue to grow', client: 'Port of Long Beach', url: 'https://www.semafor.com/article/02/20/2026/why-the-port-of-long-beach-is-betting-that-us-imports-will-continue-to-grow' },
  { name: 'CNBC', size: 3.2, head: 'U.S. national cricket team wins upset against Pakistan in Cricket World Cup', client: 'Willow', url: 'https://www.cnbc.com/video/2024/06/07/u-s-national-cricket-team-wins-upset-against-pakistan-in-cricket-world-cup.html' },
  { name: 'Los Angeles Times', logo: 'logos/latimes.svg', ar: 720 / 91.86, h: 32, head: 'Port of Long Beach buys downtown office tower as vacancies surge', client: 'Port of Long Beach', url: 'https://www.latimes.com/business/story/2026-08-05/port-of-long-beach-buys-downtown-office-tower-as-vacancies-surge' },
  { name: 'Axios', size: 1.7, head: 'Odwalla returns to shelves under Grupo Jumex', client: 'Odwalla', url: 'https://www.axios.com/pro/retail-deals/2025/03/18/odwalla-juice-smoothie-relaunch-coca-cola-jumex' },
  { name: 'ESPN', logo: 'logos/espn.svg', ar: 554 / 137, h: 42, head: 'Utah football players receive trucks in NIL partnership', client: 'Utah 360°', url: 'https://www.espn.com/college-sports/story/_/id/38575432/utah-utes-football-receive-trucks-nil-partnership' },
  { name: 'NPR Marketplace', size: 2, head: 'Ports see a tsunami of imports amid tariff uncertainty', client: 'Port of Long Beach', url: 'https://www.marketplace.org/story/2026/10/19/ports-see-tsunami-of-imports-thank-to-tariff-geopolitical-uncertainty' },
  { name: 'Decrypt', size: 1.5, head: 'Google gets $35 billion offer for Chrome', client: 'Search.com', url: 'https://decrypt.co/335357/google-gets-35-billion-offer-chrome-ai-browser-escalates' },
  { name: 'USA Today', size: 2.3, head: 'Utah football players receive trucks through NIL deal', client: 'Utah 360°', url: 'https://www.usatoday.com/story/sports/ncaaf/2023/10/05/utah-utes-football-players-dodge-trucks-nil-deal/71072563007/' },
  { name: 'NBC Los Angeles', logo: 'logos/nbc.svg', ar: 1, h: 34, label: 'NBC Los Angeles', head: 'Curacao program covers debt for customers affected by deportation', client: 'Curacao', url: 'https://www.nbclosangeles.com/news/local/curacao-program-debt-deportation-cases/3884084' },
  { name: 'Yahoo Sports', size: 1.6, head: 'The most valuable skill in American cricket, via Forbes', client: 'Texas Super Kings', url: 'https://sports.yahoo.com/articles/most-valuable-skill-american-cricket-002428085.html' },
  { name: 'Light Reading', size: 1.5, head: 'Charter’s ad unit buys ShowSeeker', client: 'ShowSeeker', url: 'https://www.lightreading.com/video-streaming/charter-s-ad-unit-buys-showseeker' },
  { name: 'Telemundo 52', size: 1.5, head: 'Tiendas Curacao lanza programa para cubrir deudas de clientes', client: 'Curacao', url: 'https://www.telemundo52.com/noticias/local/tiendas-curacao-lanza-programa-cubrir-deudas-clientes-deportacion/' },
  { name: 'ABC7', size: 1.7, head: 'Retailer Curacao launches program to cover debt of deported customers', client: 'Curacao', url: 'https://abc7.com/post/retailer-curacao-launches-program-cover-debt-customers-deported-during-immigration-raids/19002887/' }
];

{
  const wall = document.querySelector('.mastheads');
  if (wall) {
    const tilts = [-3, 2, -1.5, 3, -2, 1, -2.5, 2.5, -1, 1.5];
    const lifts = [0, -10, 8, -4, 12, -8, 4, -12, 6, -2];
    wall.innerHTML = MASTHEADS.map((m, i) => {
      const mark = m.logo
        ? `<span class="mark" style="--src:url('${esc(m.logo)}');width:calc(${(m.h * m.ar).toFixed(0)}px * var(--k));height:calc(${m.h}px * var(--k))" aria-hidden="true"></span>${m.label ? `<span class="mark-label">${esc(m.label)}</span>` : ''}`
        : `<span class="type" style="font-size:calc(${m.size}rem * var(--k))">${esc(m.name)}</span>`;
      return `<a class="mast" href="${esc(m.url)}" target="_blank" rel="noreferrer" style="--r:${tilts[i % tilts.length]}deg;--y:${lifts[i % lifts.length]}px" aria-label="${esc(m.name)}: ${esc(m.head)}">
        ${mark}
        <span class="tip"><b>${esc(m.client)}</b>${esc(m.head)}<i>Read ↗</i></span>
      </a>`;
    }).join('');
  }
}

// Custom cursor: a pencil, with a small tag that names the action over anything clickable (mouse only)
{
  const fine = window.matchMedia('(pointer: fine) and (hover: hover)');
  if (fine.matches) {
    const cur = document.createElement('div');
    cur.className = 'cursor';
    cur.setAttribute('aria-hidden', 'true');
    cur.innerHTML = `
      <span class="pencil">
        <svg viewBox="0 0 36 36" width="48" height="48">
          <g transform="translate(1.5 1.5) rotate(45)" stroke="#11110f" stroke-width=".8" stroke-linejoin="round">
            <polygon points="4,-1.5 11,-4.5 11,4.5 4,1.5" fill="#f1dcb8"/>
            <polygon points="0,0 4,-1.5 4,1.5" fill="#11110f"/>
            <rect x="11" y="-4.5" width="22" height="9" fill="#f5c242"/>
            <rect x="11" y="-1.4" width="22" height="2.8" fill="#e3ab25" stroke="none"/>
            <rect x="33" y="-4.5" width="4" height="9" fill="#c9c9c4"/>
            <rect x="37" y="-4.5" width="5" height="9" rx="1.6" fill="#ee9b93"/>
          </g>
        </svg>
      </span>
      <span class="cursor-tag"></span>`;
    document.body.appendChild(cur);
    document.documentElement.classList.add('has-cursor');
    const pencil = cur.querySelector('.pencil');
    const tag = cur.querySelector('.cursor-tag');
    const LABELS = [
      ['.clip, .mast, .story-tile, .headline-tile, .case-links a, .writing-actions a', 'Read'],
      ['.board', 'Open'],
      ['[data-step]', 'Flip'],
      ['.index button, .switch button', 'Jump'],
      ['.back', 'Back'],
      ['.photo', 'Hi'],
      ['a[href^="mailto:"]', 'Email'],
      ['a[href^="#"]', 'Go'],
      ['a, button', 'Open']
    ];
    addEventListener('pointermove', e => {
      const t = `translate(${e.clientX}px, ${e.clientY}px)`;
      pencil.style.transform = t;
      tag.style.transform = t;
      cur.classList.add('on');
    }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.remove('on'));
    document.addEventListener('pointerover', e => {
      const hit = LABELS.find(([sel]) => e.target.closest(sel));
      cur.classList.toggle('active', !!hit);
      if (hit) tag.textContent = hit[1];
    });
    addEventListener('pointerdown', () => cur.classList.add('press'));
    addEventListener('pointerup', () => cur.classList.remove('press'));
  }
}
