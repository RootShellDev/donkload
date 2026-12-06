/* Donkload-Webseite: Sprache (DE/EN mit Flaggen), Screenshots, Download-Infos */
{
  const EN = {
    'xmas.greet': '🎄 Merry Christmas and a happy New Year!',
    'nav.features': 'Features', 'nav.screens': 'Screenshots', 'nav.download': 'Download', 'nav.faq': 'FAQ',
    'hero.tag': 'Torrents. Simple. Fast.',
    'hero.lead': 'The Windows torrent client with a donkey that gets things done: a lean Rust core, VPN protection at the flip of a switch, scheduler and transfer cap – no ads and no tracking.',
    'hero.dl': 'Download for Windows', 'hero.more': 'All versions',
    'fact.win': 'Windows 10 and 11', 'fact.lang': 'English and German', 'fact.ads': 'No ads, no tracking',
    'f.title': 'Everything a torrent client needs',
    'f.lead': 'The settings follow the uTorrent layout – just tidier. Every option actually works.',
    'f1.t': 'Fast Rust core', 'f1.d': 'Built on the librqbit engine. In testing: 264 MB in about 10 seconds, several torrents at once at over 30 MB/s.',
    'f2.t': 'VPN protection switch', 'f2.d': 'When on, Donkload only transfers while your VPN is connected and stops instantly if it drops. When off, everything runs normally.',
    'f3.t': 'Proxy and country flags', 'f3.d': 'SOCKS5 proxy with a reachability check. The Peers tab shows each peer’s country flag – and can mask IP addresses.',
    'f4.t': 'Scheduler and transfer cap', 'f4.d': 'For every hour of the week: full speed, limited, off or seeding only. Plus a monthly cap that brakes in time.',
    'f5.t': 'Automation', 'f5.d': 'Watch folder for .torrent files, move completed downloads, labels by file extension and run a program on completion.',
    'f6.t': 'No tracking', 'f6.d': 'Donkload sends no usage, statistics or advertising data. No account, no ads – everything stays on your PC.',
    'f7.t': 'Feels at home', 'f7.d': 'Dark and light design, English and German, system tray, boss key, file association for .torrent and magnet links.',
    'f8.t': '64 and 32 bit', 'f8.d': 'Installers for both systems, plus portable versions that run without installing.',
    's.title': 'This is Donkload', 's.t1': 'Main window', 's.t2': 'Proxy & VPN', 's.t3': 'Scheduler',
    's.c.main': 'Download list with labels, details on trackers, peers, files and pieces.',
    's.c.vpn': 'Proxy and VPN protection – each with its own switch.',
    's.c.sched': 'Weekly schedule: full speed, limited, off or seeding only – hour by hour.',
    'l.dev': 'Developed by', 's.t4': 'Phone app', 's.t5': 'Remote access', 's.t6': 'Player', 's.t7': 'Create torrent', 's.t8': 'Tracker',
    's.c.create': 'Create a torrent: pick a file or folder, add trackers with one click, start seeding right away.',
    's.c.tracker': 'Your own tracker – by default only for torrents loaded in Donkload.',
    'f11.t': 'Create torrents', 'f11.d': 'Share a file or folder: add trackers with one click, get the .torrent file and magnet link and start seeding right away.',
    'f12.t': 'Own tracker', 'f12.d': 'Donkload as a tracker for your own torrents – optional, off by default and only for torrents you load yourself.', 'l.social': 'Donkload on social media',
    's.c.player': 'The built-in Donkload Player – plays while still downloading. Film: Big Buck Bunny © Blender Foundation (CC BY 3.0).',
    's.c.remote': 'Donkload Remote on your phone: list with progress, files and “Play” right in the browser.',
    's.c.remoteset': 'Set up remote access: switch on, scan the QR code, done – with password and HTTPS.',
    'f9.t': 'Donkload Player', 'f9.d': 'Built-in player for almost every format – MKV, HEVC, DTS, subtitles. Movies play while still downloading; the part you watch is fetched first.',
    'f10.t': 'Donkload Remote', 'f10.d': 'Control downloads from your phone: start, pause, add, set limits. Encrypted, with a password and lockout after failed attempts.',
    'd.title': 'Download Donkload', 'd.lead': 'Version 1.3.0 · The 64-bit version is right for almost every PC.',
    'd.rec': 'Recommended', 'd.installer': 'Installer', 'd.get': 'Download', 'd.portable': 'No installation:', 'd.old': 'for older PCs',
    'r.os': 'System', 'r.osv': 'Windows 10 or 11 (64 or 32 bit)', 'r.web': 'Runtime', 'r.webv': 'Microsoft Edge WebView2 – already included in Windows 10/11',
    'r.disk': 'Disk space', 'r.diskv': 'about 200 MB (with player) plus room for your downloads',
    'd.smart': 'On first launch Windows may show “Windows protected your PC”. Donkload is not digitally signed yet. Click “More info”, then “Run anyway”. Feel free to check the SHA-256 checksum first.',
    'q.title': 'Frequently asked questions',
    'q1.q': 'Which version do I need – 64 or 32 bit?',
    'q1.a': 'Almost every PC from the last ten years runs 64-bit Windows. Check under Settings → System → About → “System type”. If it says “32-bit operating system”, take the 32-bit version.',
    'q2.q': 'Why does Windows warn me when installing?',
    'q2.a': 'Windows SmartScreen warns about programs that are not digitally signed yet or rarely downloaded. Click “More info” → “Run anyway” to continue. The SHA-256 checksum above shows whether the file is unchanged – in PowerShell: <code>Get-FileHash Donkload-Setup-1.3.0-64bit.exe</code>',
    'q3.q': 'How does VPN protection work?',
    'q3.a': 'Start your VPN as usual (e.g. Mullvad). In Donkload, open Settings → Proxy & VPN and turn on “VPN protection”. Donkload detects the VPN adapter automatically and only transfers while it is connected. If the connection drops, Donkload stops everything at once and resumes by itself afterwards. With the switch off, Donkload downloads normally.',
    'q4.q': 'Does Donkload encrypt my connections?',
    'q4.a': 'Donkload does not support BitTorrent’s own protocol encryption – it only disguises traffic and does not hide your IP. For real protection a VPN encrypts all traffic; Donkload’s VPN protection makes sure nothing runs without it.',
    'q5.q': 'Does Donkload collect data about me?',
    'q5.a': 'No. There is no telemetry, no account and no advertising. Country flags come from a built-in database – no address is sent to any outside service.',
    'q6.q': 'How do I uninstall Donkload?',
    'q6.a': 'Via Windows Settings → Apps → Installed apps → Donkload → Uninstall. You can choose to remove your settings too; your downloads are always kept.',
    'q7.q': 'What may I download with Donkload?',
    'q7.a': 'Donkload is a tool, like a browser. Only download content you are allowed to share – for example free software, Linux distributions or freely licensed films such as the Blender open movies.',
    'c.list.1.0.1': '<li>Country flags in the Peers tab – no outside service is queried</li><li>Masked peer IP addresses (can be turned off)</li><li>New “Seeding” status and donkey artwork in the details panel</li><li>Fixed: “Open folder” for names containing spaces</li><li>Fixed: crash caused by the boss key</li><li>Fixed: pieces view, web search and limit display</li><li>Crash log crash.log</li>',
    'c.list.1.1.0': '<li>Built-in Donkload Player: plays almost every format (MKV, HEVC, DTS, subtitles) – even while downloading</li><li>Seeking fetches the requested part first</li><li>Play via right-click, ▶ in the “Files” tab or double-click</li><li>Donkload Remote: control downloads from your phone – start, pause, add, limits, watch videos</li><li>New “Remote Access” settings page with QR code, password and lockout after failed attempts</li><li>Build with progress display</li>',
    'c.list.1.1.1': '<li>Donkload Player in Donkload colours: purple seek bar, dark control bar</li><li>Remote access closes cleanly on exit and restart</li><li>Code clean-up</li>',
    'c.list.1.2.0': '<li>Update notice: Donkload reports new versions (can be turned off)</li><li>Safer playback: only real video and audio files are opened</li><li>Remote access hardened against password guessing and overload</li><li>New automated security tests</li><li>Clean uninstall: no leftovers if you choose</li>',
    'c.list.1.2.1': '<li>Christmas edition: Santa hat, fairy lights and snow (1 Dec – 6 Jan, can be turned off)</li><li>Window size now adapts automatically to any screen (resolution, scaling, taskbar)</li><li>More compact interface, minimum size 900 × 600</li>',
    'c.list.1.3.0': '<li>Create torrents: share a file or folder with trackers, magnet link and instant seeding</li><li>Own tracker (optional, only for torrents in Donkload)</li>',
    'c.title': 'What’s new?',
    'c.list': '<li>First release</li><li>uTorrent-style settings with 17 pages</li><li>VPN protection (kill switch) and SOCKS5 proxy with switches</li><li>Scheduler, transfer cap, queueing and seeding goals</li><li>Country flags and masked IP addresses in the Peers tab</li><li>Watch folder, labels by file extension, run program</li><li>Installers for 64 and 32 bit, English and German</li><li>Dark and light design</li>',
    'l.rel': 'All versions',
    'd.gh': 'All files and older versions are on <a href="https://github.com/RootShellDev/donkload/releases">GitHub Releases</a>, the checksums in <a href="https://github.com/RootShellDev/donkload/releases/latest/download/SHA256SUMS.txt">SHA256SUMS.txt</a>.',
    'l.imp': 'Legal notice', 'l.priv': 'Privacy',
    'l.credits': 'IP geolocation in the app by DB-IP.com (CC BY 4.0) · Flags: flag-icons (MIT) · Fonts: DM Sans and Montserrat (SIL Open Font License) · Engine: librqbit (Apache 2.0)',
  };
  const CAP_DE = {
    main: 'Download-Liste mit Kategorien, Details zu Trackern, Peers, Dateien und Teilen.',
    vpn: 'Proxy und VPN-Schutz – jeweils mit eigenem Schalter.',
    sched: 'Wochenplan: voll, gedrosselt, aus oder nur seeden – Stunde für Stunde.',
    player: 'Der eingebaute Donkload Player – läuft schon während des Downloads. Film: Big Buck Bunny © Blender Foundation (CC BY 3.0).',
    remote: 'Donkload Remote auf dem Handy: Liste mit Fortschritt, Dateien und „Abspielen“ direkt im Browser.',
    remoteset: 'Fernzugriff einrichten: Schalter an, QR-Code scannen, fertig – mit Passwort und HTTPS.',
    create: 'Torrent erstellen: Datei oder Ordner wählen, Tracker per Klick eintragen, sofort seeden.',
    tracker: 'Der eigene Tracker – standardmäßig nur für Torrents, die in Donkload geladen sind.',
  };

  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const DE = new Map(nodes.map((n) => [n, n.innerHTML]));
  let lang = 'de', tab = 'main';

  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* egal */ } } };

  // In der Weihnachtszeit (assets/xmas.js) zeigt das Hauptbild die Weihnachtsedition
  const shotFile = (t) => (t === 'main' && window.DK_XMAS ? 'xmas' : t);

  function setLang(l) {
    lang = l === 'en' ? 'en' : 'de';
    document.documentElement.lang = lang;
    for (const n of nodes) {
      const k = n.dataset.i18n;
      n.innerHTML = lang === 'en' && EN[k] != null ? EN[k] : DE.get(n);
    }
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    document.title = lang === 'en' ? 'Donkload – Torrent client' : 'Donkload – Torrent-Client';
    document.querySelector('[data-shot="main"]').src = `assets/shots/${shotFile('main')}-${lang}.webp`;
    showTab(tab);
    store.set('donkload.lang', lang);
  }

  function showTab(t) {
    tab = t;
    document.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === t)));
    document.getElementById('shot').src = `assets/shots/${shotFile(t)}-${lang}.webp`;
    document.getElementById('shot-cap').textContent = lang === 'en' ? EN[`s.c.${t}`] : CAP_DE[t];
  }

  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  const tabs = [...document.querySelectorAll('[data-tab]')];
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => showTab(b.dataset.tab));
    b.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      n.focus(); showTab(n.dataset.tab);
    });
  });

  /* Download-Infos (Größe + SHA-256) aus downloads/downloads.json – wird beim Build erzeugt */
  const fmt = (b) => (b >= 1048576 ? `${(b / 1048576).toFixed(1).replace('.', lang === 'de' ? ',' : '.')} MB` : `${Math.round(b / 1024)} KB`);
  let info = null;
  const fill = () => {
    if (!info) return;
    for (const f of info.files || []) {
      document.querySelectorAll(`[data-size="${f.id}"]`).forEach((e) => { e.textContent = f.id.startsWith('portable') ? `(${fmt(f.size)})` : fmt(f.size); });
      document.querySelectorAll(`[data-hash="${f.id}"]`).forEach((e) => { e.textContent = f.sha256; });
    }
  };
  fetch('downloads/downloads.json', { cache: 'no-cache' }).then((r) => (r.ok ? r.json() : null)).then((j) => { info = j; fill(); }).catch(() => {});
  setLang(store.get('donkload.lang') || ((navigator.language || 'de').toLowerCase().startsWith('de') ? 'de' : 'en'));
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', fill));
}
