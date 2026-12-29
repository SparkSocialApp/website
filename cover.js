// Shows cover art for the visitor's nearest major city. Built by tools/build_page.py from tools/cover.src.js.
//
// No outside service and nothing stored. Two hints, both already part of opening this page:
//   1. The browser's time zone, read on the device and never sent.
//   2. Which of the host's servers answered. GitHub Pages names it in the x-served-by header, by airport code (…-YVR).
// The time zone says which cities are possible; the server picks among them. No match, no art yet, or any error: the default cover stays.
{
  const CITIES = {"new-york":[40.71,-74.01,["NYC","LGA","JFK","EWR","TEB"]],"boston":[42.36,-71.06,["BOS","BED"]],"washington-dc":[38.91,-77.04,["IAD","DCA","WDC","BWI"]],"atlanta":[33.75,-84.39,["ATL","PDK","FTY"]],"jacksonville":[30.33,-81.66,["JAX"]],"miami":[25.76,-80.19,["MIA","FLL"]],"columbus":[39.96,-83.0,["CMH","LCK"]],"detroit":[42.33,-83.05,["DTW"]],"chicago":[41.88,-87.63,["CHI","MDW","ORD","PWK"]],"minneapolis":[44.98,-93.27,["MSP","STP"]],"st-louis":[38.63,-90.2,["STL"]],"kansas-city":[39.1,-94.58,["MCI","MKC"]],"dallas":[32.78,-96.8,["DFW","DAL"]],"houston":[29.76,-95.37,["IAH","HOU"]],"denver":[39.74,-104.99,["DEN"]],"phoenix":[33.45,-112.07,["PHX"]],"los-angeles":[34.05,-118.24,["LAX","BUR","LGB"]],"san-francisco":[37.77,-122.42,["SJC","SFO","PAO","OAK"]],"portland":[45.52,-122.68,["PDX"]],"seattle":[47.61,-122.33,["BFI","SEA"]],"honolulu":[21.31,-157.86,["HNL"]],"toronto":[43.65,-79.38,["YYZ","YTZ"]],"montreal":[45.5,-73.57,["YUL"]],"calgary":[51.05,-114.07,["YYC"]],"vancouver":[49.28,-123.12,["YVR"]]};
  const ZONES = {"America/New_York":["new-york","boston","washington-dc","atlanta","jacksonville","miami","columbus"],"US/Eastern":["new-york","boston","washington-dc","atlanta","jacksonville","miami","columbus"],"America/Chicago":["chicago","minneapolis","st-louis","kansas-city","dallas","houston"],"US/Central":["chicago","minneapolis","st-louis","kansas-city","dallas","houston"],"America/Los_Angeles":["los-angeles","san-francisco","portland","seattle"],"US/Pacific":["los-angeles","san-francisco","portland","seattle"],"America/Toronto":["toronto","montreal"],"Canada/Eastern":["toronto","montreal"],"America/Creston":["vancouver!","calgary"],"America/Cambridge_Bay":["vancouver!","calgary"],"America/Dawson_Creek":["vancouver!","calgary"],"America/Fort_Nelson":["vancouver!","calgary"],"America/Whitehorse":["vancouver!","calgary"],"America/Dawson":["vancouver!","calgary"],"America/Inuvik":["vancouver!","calgary"],"Canada/Yukon":["vancouver!","calgary"],"America/Edmonton":["calgary!","vancouver"],"Canada/Mountain":["calgary!","vancouver"],"America/Indiana/Indianapolis":["chicago","columbus"],"America/Indianapolis":["chicago","columbus"],"America/Fort_Wayne":["chicago","columbus"],"US/East-Indiana":["chicago","columbus"],"America/Kentucky/Louisville":["columbus","st-louis"],"America/Louisville":["columbus","st-louis"],"America/Kentucky/Monticello":["atlanta"],"America/Indiana/Knox":["chicago"],"America/Indiana/Winamac":["chicago"],"America/Menominee":["chicago"],"America/Indiana/Vincennes":["st-louis"],"America/Indiana/Petersburg":["st-louis"],"America/Indiana/Tell_City":["st-louis"],"America/Indiana/Vevay":["columbus"],"America/Indiana/Marengo":["columbus"],"America/Detroit":["detroit"],"US/Michigan":["detroit"],"America/Winnipeg":["minneapolis"],"Canada/Central":["minneapolis"],"America/Rainy_River":["minneapolis"],"America/Thunder_Bay":["minneapolis"],"America/Nipigon":["minneapolis"],"America/Atikokan":["minneapolis"],"America/Coral_Harbour":["minneapolis"],"America/Rankin_Inlet":["minneapolis"],"America/Resolute":["minneapolis"],"America/North_Dakota/Center":["minneapolis"],"America/North_Dakota/New_Salem":["minneapolis"],"America/North_Dakota/Beulah":["minneapolis"],"America/Denver":["denver"],"US/Mountain":["denver"],"America/Boise":["portland"],"America/Phoenix":["phoenix"],"US/Arizona":["phoenix"],"America/Anchorage":["seattle"],"US/Alaska":["seattle"],"America/Juneau":["seattle"],"America/Sitka":["seattle"],"America/Metlakatla":["seattle"],"America/Yakutat":["seattle"],"America/Nome":["seattle"],"America/Adak":["seattle"],"Pacific/Honolulu":["honolulu"],"US/Hawaii":["honolulu"],"America/Vancouver":["vancouver"],"Canada/Pacific":["vancouver"],"America/Regina":["calgary"],"America/Swift_Current":["calgary"],"America/Yellowknife":["calgary"],"Canada/Saskatchewan":["calgary"],"America/Montreal":["montreal"],"America/Iqaluit":["montreal"],"America/Pangnirtung":["montreal"],"America/Goose_Bay":["montreal"],"America/Blanc-Sablon":["montreal"],"America/Halifax":["boston"],"America/Glace_Bay":["boston"],"America/Moncton":["boston"],"America/St_Johns":["boston"],"Canada/Atlantic":["boston"],"Canada/Newfoundland":["boston"],"UTC":["new-york","boston","washington-dc","atlanta","jacksonville","miami","columbus","detroit","chicago","minneapolis","st-louis","kansas-city","dallas","houston","denver","phoenix","los-angeles","san-francisco","portland","seattle","honolulu","toronto","montreal","calgary","vancouver"],"Etc/UTC":["new-york","boston","washington-dc","atlanta","jacksonville","miami","columbus","detroit","chicago","minneapolis","st-louis","kansas-city","dallas","houston","denver","phoenix","los-angeles","san-francisco","portland","seattle","honolulu","toronto","montreal","calgary","vancouver"]};
  const COVERS = {"vancouver":{"sky":["#ffdf9e","#ffb8a0"],"alt":"the Vancouver waterfront, with Canada Place, the Lions Gate Bridge and the North Shore mountains"},"san-francisco":{"sky":["#ffd47c","#ffa98a"],"alt":"the San Francisco bay, with the Golden Gate Bridge and a row of painted houses"},"chicago":{"sky":["#bfe4f7","#ffe3b8"],"alt":"the Chicago lakefront, with sailboats on Lake Michigan and the skyline behind"},"phoenix":{"sky":["#ffd08a","#ff9f7d"],"alt":"the desert at Phoenix, with saguaros, a hot air balloon and Camelback Mountain"},"boston":{"sky":["#c9e4f3","#ffd9ae"],"alt":"the Charles River in Boston, with brick row houses, a gold dome and the Zakim Bridge"},"washington-dc":{"sky":["#cfe6f5","#ffd5cf"],"alt":"Washington, DC in cherry blossom season, with the Capitol, the Washington Monument and the Jefferson Memorial"},"atlanta":{"sky":["#ffd59a","#ffa98c"],"alt":"the Atlanta skyline above the trees, with a big wheel and a park lake"},"jacksonville":{"sky":["#ffe0a0","#ffb193"],"alt":"the St. Johns River in Jacksonville, with the blue Main Street Bridge and palm trees"},"miami":{"sky":["#ffc9a3","#ff9fb0"],"alt":"the beach in Miami, with pastel art deco hotels, palm trees and a cruise ship"},"columbus":{"sky":["#cbe5f5","#ffd9b5"],"alt":"the Scioto River in Columbus, with the LeVeque Tower and an arched bridge"},"detroit":{"sky":["#ffd796","#ffae92"],"alt":"the Detroit River, with the Renaissance Center, the Ambassador Bridge and a lake freighter"},"minneapolis":{"sky":["#c2e2f4","#ffe0bb"],"alt":"the Mississippi in Minneapolis, with the Stone Arch Bridge, the old flour mills and downtown"},"st-louis":{"sky":["#ffdc9a","#ffb396"],"alt":"the St. Louis riverfront, with the Gateway Arch and a paddle steamer"},"kansas-city":{"sky":["#ffd79c","#ffac98"],"alt":"Kansas City, with its fountains, the Liberty Memorial and downtown"},"dallas":{"sky":["#ffd391","#ffa389"],"alt":"the Dallas skyline, with Reunion Tower, the Margaret Hunt Hill Bridge and bluebonnets"},"houston":{"sky":["#ffd894","#ffa88e"],"alt":"Buffalo Bayou in Houston, with the skyline and a rocket on its launch tower"},"denver":{"sky":["#a9d8f3","#ffe6c2"],"alt":"Denver under the snowy Rocky Mountains, with the gold Capitol dome and a city park lake"},"los-angeles":{"sky":["#ffc98f","#ff9595"],"alt":"Los Angeles at sunset, with palm trees, downtown and an observatory in the hills"},"portland":{"sky":["#ffe1ac","#ffc0a6"],"alt":"the Willamette River in Portland, with Mount Hood, the St. Johns Bridge and roses"},"seattle":{"sky":["#ffe3b4","#ffbfae"],"alt":"the Seattle waterfront, with Mount Rainier, a ferry and a big wheel"},"honolulu":{"sky":["#a5e0f2","#ffe2bd"],"alt":"the beach at Waikiki in Honolulu, with Diamond Head, an outrigger canoe and a rainbow"},"toronto":{"sky":["#cfe3f6","#ffd6bd"],"alt":"the Toronto waterfront, with the CN Tower, the stadium dome and red maples"},"montreal":{"sky":["#ffdca6","#ffb7a4"],"alt":"Montreal in autumn, with Mount Royal and its cross, the basilica and the Jacques Cartier Bridge"},"calgary":{"sky":["#b5dcf4","#ffe3b6"],"alt":"the Bow River in Calgary, with the Calgary Tower, the red Peace Bridge and the Rocky Mountains"}};

  const near = (a, b) => (a[0] - b[0]) ** 2 + ((a[1] - b[1]) * Math.cos((a[0] * Math.PI) / 180)) ** 2;

  /** zone: the browser's time zone. code: the server's airport code, or null. Returns a city id or null. */
  const pick = (zone, code) => {
    const possible = ZONES[zone];
    if (!possible) return null;
    if (possible.length === 1) return possible[0];
    const ids = possible.map((c) => c.replace('!', '')); // "!" marks the guess when the server is unknown
    const server = Object.values(CITIES).find((c) => c[2].includes(code));
    if (!server) return ids[possible.findIndex((c) => c.endsWith('!'))] ?? null;
    return ids.sort((a, b) => near(CITIES[a], server) - near(CITIES[b], server))[0];
  };

  const serverCode = async () => {
    const r = await fetch('favicon.svg', { method: 'HEAD', cache: 'no-store' });
    return /-([A-Z]{3})\s*$/.exec(r.headers.get('x-served-by') ?? '')?.[1] ?? null;
  };

  const show = (id) => {
    const cover = COVERS[id], header = document.querySelector('header'), art = header.querySelector('.art');
    header.querySelectorAll('.cover,.sky').forEach((e) => e.remove());
    header.classList.remove('city');
    if (!cover) return;
    const img = new Image(), sky = document.createElement('div');
    img.className = 'cover'; img.alt = ''; sky.className = 'sky';
    sky.style.background = `linear-gradient(${cover.sky[0]},${cover.sky[1]} 78%)`;
    img.onload = () => {
      art.prepend(img); header.prepend(sky);
      void header.offsetWidth; // so the fade starts from the default cover
      header.classList.add('city');
      art.querySelector('.scene').setAttribute('aria-label', `Drawing of a child flying a kite beside a dog and a stroller, with ${cover.alt} behind`);
      document.querySelector('meta[name=theme-color]').content = cover.sky[0];
    };
    img.src = `covers/${id}.svg`;
  };

  (async () => {
    // ?city=chicago shows that cover, for checking and sharing.
    const asked = new URLSearchParams(location.search).get('city');
    if (asked) return show(asked);
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    show(pick(zone, ZONES[zone]?.length > 1 ? await serverCode().catch(() => null) : null));
  })().catch(() => {});

  window.sparkCover = { pick, show, ids: Object.keys(COVERS) };
}
