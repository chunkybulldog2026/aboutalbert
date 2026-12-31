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
  { id: 'public', label: 'Public sector' },
  { id: 'sports', label: 'Sports & entertainment' },
  { id: 'consumer', label: 'Consumer' },
  { id: 'all', label: 'All' }
];

const CASES = [
  {
    id: 'search', sectors: ['tech'], name: 'Search.com / Ad.com', line: 'AI search launch and a $35B bid for Chrome',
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
    tiles: [
      { img: 'story-streamtv-axios.jpg', outlet: 'Axios', url: 'https://www.axios.com/2026/06/18/fox-roku-streaming-distribution-bias' },
      { img: 'story-streamtv-adex.jpg', outlet: 'AdExchanger', url: 'https://www.adexchanger.com/tv/inside-the-trade-desks-pitch-for-ventura-tv-os/' }
    ],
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
    id: 'polb', sectors: ['public'], name: 'Port of Long Beach', line: 'CEO media program, Davos and New York',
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
    id: 'curacao-eap', sectors: ['public', 'consumer'], name: 'Curacao: Essential Assistance', line: 'Retailer’s response to immigration raids',
    num: '29', numLabel: 'stories', stories: 29, briefings: 6,
    title: 'Getting a retailer’s response to immigration raids onto LA, Tucson and Las Vegas TV',
    copy: 'Led media relations for Curacao’s free program delivering household essentials and food to families afraid to leave home during the 2025 immigration raids, with TV interviews on KCAL, KGUN 9 and KLAS.',
    tiles: [
      { img: 'story-curacao-cbs.jpg', outlet: 'CBS News Los Angeles', url: 'https://www.cbsnews.com/losangeles/video/curacao-launches-free-program-to-help-residents-affected-by-immigration-sweeps/' },
      { img: 'story-curacao-kgun.jpg', outlet: 'KGUN 9', url: 'https://www.kgun9.com/news/community-inspired-journalism/northside-news/curacao-offers-free-household-essentials-to-tucson-families-in-need' }
    ],
    metrics: [['29', 'stories'], ['526M', 'combined audience'], ['3.16M', 'estimated views'], ['6+', 'TV interviews']],
    links: [['LAist', 'https://laist.com/news/curacao-is-launching-an-assistance-program-for-families-affected-by-immigration-enforcement-heres-how-to-apply'], ['KLAS 8 News Now', 'https://www.8newsnow.com/news/local-news/las-vegas-store-offers-free-essentials-for-immigrant-families/']]
  },
  {
    id: 'curacao-debt', sectors: ['public', 'consumer'], name: 'Curacao: Debt relief', line: 'Balances forgiven for deported customers',
    num: '13', numLabel: 'stories', stories: 13, briefings: 0,
    title: 'Taking a community-impact story to English- and Spanish-language TV',
    copy: 'Led media relations for Curacao’s program forgiving the balances of customers affected by deportation, with coverage on NBC Los Angeles, ABC7 and Telemundo 52.',
    tiles: [
      { img: 'story-curacao-nbc.jpg', outlet: 'NBC Los Angeles', url: 'https://www.nbclosangeles.com/news/local/curacao-program-debt-deportation-cases/3884084' },
      { outlet: 'Telemundo 52', headline: 'Tiendas Curacao lanza programa para cubrir deudas de clientes en deportación', url: 'https://www.telemundo52.com/noticias/local/tiendas-curacao-lanza-programa-cubrir-deudas-clientes-deportacion/' }
    ],
    metrics: [['13', 'stories'], ['134M', 'combined audience'], ['1.71M', 'estimated views'], ['945K', 'estimated social views']],
    links: [['ABC7 Los Angeles', 'https://abc7.com/post/retailer-curacao-launches-program-cover-debt-customers-deported-during-immigration-raids/19002887/']]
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

{
  const tabsEl = document.querySelector('.tabs');
  const listEl = document.querySelector('.case-list');
  const stageEl = document.querySelector('.explorer-stage');
  const tallyEl = document.querySelector('.tally');
  if (tabsEl && listEl && stageEl) {
    const mobile = window.matchMedia('(max-width: 900px)');
    let sector = 'tech';
    let activeId = null;

    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const inSector = c => sector === 'all' || c.sectors.includes(sector);
    const visible = () => CASES.filter(inSector);
    const fmt = n => n.toLocaleString('en-US');

    const tile = t => t.img
      ? `<a class="story-tile" href="${esc(t.url)}" target="_blank" rel="noreferrer"><img src="${esc(t.img)}" alt="${esc(t.outlet)} story"><span><strong>${esc(t.outlet)}</strong><b>View story ↗</b></span></a>`
      : `<a class="headline-tile" href="${esc(t.url)}" target="_blank" rel="noreferrer"><strong>${esc(t.outlet)}</strong><span>${esc(t.headline)}</span><b>${esc(t.verb || 'Read')} ↗</b></a>`;

    const card = c => `
      <article class="project-card dark">
        <div class="card-top">
          <p class="client">${esc(c.name)}</p>
          <div class="stepper"><button type="button" data-step="-1" aria-label="Previous campaign">←</button><button type="button" data-step="1" aria-label="Next campaign">→</button></div>
        </div>
        <h3>${esc(c.title)}</h3>
        <p class="project-copy">${esc(c.copy)}</p>
        ${c.tiles.length ? `<div class="story-grid">${c.tiles.map(tile).join('')}</div>` : ''}
        <div class="metric-grid">${c.metrics.map(([v, l]) => `<div><strong>${esc(v)}</strong><span>${esc(l)}</span></div>`).join('')}</div>
        ${(c.notes || []).map(n => `<p class="project-note">${esc(n)}</p>`).join('')}
        ${c.links.length ? `<div class="case-links">${c.links.map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noreferrer">${esc(l)} ↗</a>`).join('')}</div>` : ''}
      </article>`;

    function renderTabs() {
      tabsEl.innerHTML = SECTORS.map(s => {
        const n = s.id === 'all' ? CASES.length : CASES.filter(c => c.sectors.includes(s.id)).length;
        return `<button class="tab" role="tab" type="button" data-sector="${s.id}" aria-selected="${s.id === sector}">${esc(s.label)}<small>${n}</small></button>`;
      }).join('');
    }

    function renderTally() {
      const v = visible();
      const stories = v.reduce((a, c) => a + c.stories, 0);
      const briefings = v.reduce((a, c) => a + c.briefings, 0);
      const label = sector === 'all' ? 'campaigns' : `${SECTORS.find(s => s.id === sector).label.toLowerCase()} campaigns`;
      tallyEl.innerHTML = `<b>${v.length}</b> ${esc(label)} · <b>${fmt(stories)}</b> stories · <b>${briefings}</b> interviews and briefings`;
    }

    function renderList() {
      listEl.innerHTML = visible().map(c => `
        <li data-id="${c.id}">
          <button class="case-row" type="button" data-id="${c.id}" aria-current="${c.id === activeId}">
            <span class="c-name">${esc(c.name)}</span>
            <span class="c-num">${esc(c.num)}<small>${esc(c.numLabel)}</small></span>
            <span class="c-line">${esc(c.line)}</span>
          </button>
        </li>`).join('');
    }

    function show(id, focusRow) {
      activeId = id;
      const c = CASES.find(x => x.id === id);
      listEl.querySelectorAll('.case-row').forEach(b => b.setAttribute('aria-current', String(b.dataset.id === id)));
      listEl.querySelectorAll('li > .project-card').forEach(el => el.remove());
      stageEl.innerHTML = '';
      if (mobile.matches) {
        listEl.querySelector(`li[data-id="${id}"]`)?.insertAdjacentHTML('beforeend', card(c));
      } else {
        stageEl.innerHTML = `<div class="stage-inner">${card(c)}</div>`;
      }
      if (focusRow) listEl.querySelector(`.case-row[data-id="${id}"]`)?.focus();
    }

    function step(dir) {
      const v = visible();
      const i = v.findIndex(c => c.id === activeId);
      const next = v[(i + dir + v.length) % v.length];
      show(next.id, false);
      if (mobile.matches) listEl.querySelector(`li[data-id="${next.id}"]`)?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }

    function setSector(id) {
      sector = id;
      renderTabs();
      renderTally();
      const v = visible();
      if (!v.some(c => c.id === activeId)) activeId = v[0].id;
      renderList();
      show(activeId, false);
    }

    tabsEl.addEventListener('click', e => {
      const b = e.target.closest('.tab');
      if (b) setSector(b.dataset.sector);
    });

    listEl.addEventListener('click', e => {
      const row = e.target.closest('.case-row');
      if (row) {
        if (mobile.matches && row.dataset.id === activeId && row.parentElement.querySelector('.project-card')) {
          row.parentElement.querySelector('.project-card').remove();
          return;
        }
        show(row.dataset.id, false);
        return;
      }
      const s = e.target.closest('[data-step]');
      if (s) step(Number(s.dataset.step));
    });

    stageEl.addEventListener('click', e => {
      const s = e.target.closest('[data-step]');
      if (s) step(Number(s.dataset.step));
    });

    listEl.addEventListener('keydown', e => {
      if (!e.target.classList.contains('case-row')) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const v = visible();
        const i = v.findIndex(c => c.id === e.target.dataset.id);
        const next = v[(i + (e.key === 'ArrowDown' ? 1 : -1) + v.length) % v.length];
        show(next.id, true);
      }
    });

    mobile.addEventListener('change', () => show(activeId, false));

    setSector('tech');
  }
}
