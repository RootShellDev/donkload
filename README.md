<p align="center">
  <img src="docs/assets/mascot-emblem.png" alt="Donkload" width="180">
</p>

<h1 align="center">Donkload</h1>

<p align="center">
  <b>Torrents. Einfach. Schnell.</b> · <i>Torrents. Simple. Fast.</i><br>
  Der Torrent-Client für Windows mit VPN-Schutz, Zeitplan und Länderflaggen – ohne Werbung und ohne Tracking.
</p>

<p align="center">
  <a href="https://github.com/RootShellDev/donkload/releases/latest"><img alt="Download" src="https://img.shields.io/github/v/release/RootShellDev/donkload?label=Download&color=45d61d"></a>
  <img alt="Windows 10/11" src="https://img.shields.io/badge/Windows-10%20%7C%2011-6d1fe0">
  <img alt="64 & 32 Bit" src="https://img.shields.io/badge/64%20%26%2032%20Bit-9b30ff">
  <img alt="DE / EN" src="https://img.shields.io/badge/Sprache-DE%20%7C%20EN-9b30ff">
</p>

<p align="center">
  🇩🇪 <a href="#-deutsch"><b>Deutsch</b></a> · 🇬🇧 <a href="#-english"><b>English</b></a> · 🌐 <a href="https://donkload.org/">Webseite</a>
</p>

<p align="center">
  <img src="docs/assets/shots/main-de.webp" alt="Donkload Hauptfenster" width="900">
</p>

---

## 🇩🇪 Deutsch

### Was ist Donkload?

Donkload ist ein Torrent-Client für Windows. Er lädt Dateien über das BitTorrent-Netzwerk herunter – per Magnet-Link oder `.torrent`-Datei – und teilt sie weiter. Unter der Haube arbeitet die schnelle Rust-Engine [librqbit](https://github.com/ikatson/rqbit), die Oberfläche läuft mit [Tauri](https://tauri.app). Die Einstellungen sind aufgebaut wie bei uTorrent, nur aufgeräumter.

### Funktionen

| | |
|---|---|
| ⚡ **Schnell** | Schlanker Rust-Kern. Im Test: 264 MB in rund 10 Sekunden, mehrere Torrents gleichzeitig mit über 30 MB/s. |
| 🎬 **Donkload Player** | Eingebauter Player für praktisch alle Formate (MKV, HEVC, DTS, Untertitel). Filme laufen schon während des Downloads – die gerade gezeigte Stelle wird zuerst geladen. |
| 📱 **Donkload Remote** | Downloads vom Handy aus steuern: starten, pausieren, hinzufügen, Limits setzen, Videos ansehen. HTTPS, Passwort und Sperre nach Fehlversuchen. |
| 🧩 **Torrents erstellen** | Datei oder Ordner teilen: Tracker per Klick eintragen, .torrent-Datei und Magnet-Link erhalten, sofort seeden. |
| 📡 **Eigener Tracker** | Donkload als Tracker für die eigenen Torrents – optional, standardmäßig aus. |
| 🛡️ **VPN-Schutz (Kill-Switch)** | Per Schalter: Donkload lädt nur, solange dein VPN verbunden ist, und hält sofort an, wenn es abreißt. Ausgeschaltet läuft alles normal. |
| 🌐 **Proxy** | SOCKS5-Proxy mit Zugangsdaten. Ist er nicht erreichbar, lädt Donkload ohne Proxy weiter und sagt dir das. |
| 🏳️ **Länderflaggen** | Im Reiter „Peers“ zeigt eine Flagge das Land jedes Peers. IP-Adressen werden auf Wunsch unkenntlich angezeigt (z. B. `193.116.•••.•••`). |
| 🗓️ **Zeitplan** | Für jede Stunde der Woche: volle Geschwindigkeit, gedrosselt, aus oder nur seeden. |
| 📊 **Transferlimit** | Monatliches Datenlimit mit Verlauf – Donkload hält an, bevor es teuer wird. |
| 🗂️ **Automatik** | Überwachungsordner, fertige Downloads verschieben, `.torrent`-Kopien, Kategorien nach Dateiendung, Programmstart bei „fertig“. |
| 🔒 **Ohne Tracking** | Keine Telemetrie, kein Konto, keine Werbung. Alles bleibt auf deinem PC. |
| 🎨 **Zuhause in Windows** | Dunkles und helles Design, Deutsch und Englisch, Infobereich, Chef-Taste, Standby-Sperre, Dateizuordnung für `.torrent` und `magnet:`. |

### Screenshots

| Hauptfenster (hell) | Einstellungen |
|---|---|
| <img src="docs/assets/shots/light-de.webp" alt="Helles Design"> | <img src="docs/assets/shots/settings-de.webp" alt="Einstellungen"> |
| **Proxy & VPN** | **Zeitplan** |
| <img src="docs/assets/shots/vpn-de.webp" alt="Proxy und VPN-Schutz"> | <img src="docs/assets/shots/sched-de.webp" alt="Zeitplan"> |
| **Donkload Player** | **Hauptfenster** |
| <img src="docs/assets/shots/player-de.webp" alt="Donkload Player spielt Big Buck Bunny"> | <img src="docs/assets/shots/main-de.webp" alt="Donkload Hauptfenster"> |
| **Donkload Remote (Handy)** | **Fernzugriff einrichten** |
| <img src="docs/assets/shots/remote-de.webp" alt="Donkload Remote auf dem Handy"> | <img src="docs/assets/shots/remoteset-de.webp" alt="Einstellungen Fernzugriff mit QR-Code"> |
| **Torrent erstellen** | **Eigener Tracker** |
| <img src="docs/assets/shots/create-de.webp" alt="Dialog Torrent erstellen"> | <img src="docs/assets/shots/tracker-de.webp" alt="Einstellungen eigener Tracker"> |

<sub>Film im Player: *Big Buck Bunny* © Blender Foundation, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) · peach.blender.org</sub>

### Installation

**Systemvoraussetzungen:** Windows 10 oder 11 (64 oder 32 Bit). Microsoft Edge WebView2 ist auf Windows 10/11 bereits vorhanden.

1. **Herunterladen:** Öffne die [neueste Version](https://github.com/RootShellDev/donkload/releases/latest) und lade herunter:
   - `Donkload-Setup-1.3.0-64bit.exe` – für fast alle PCs ✅
   - `Donkload-Setup-1.3.0-32bit.exe` – nur für 32-Bit-Windows
   - *Ohne Installation:* `Donkload-64bit.exe` bzw. `Donkload-32bit.exe` einfach starten.

   > Nicht sicher, welche Version? *Einstellungen → System → Info → Systemtyp.* Steht dort „64-Bit-Betriebssystem“, nimm 64 Bit.

2. **Installer starten:** Doppelklick auf die heruntergeladene Datei.

3. **Windows-Warnung bestätigen:** Erscheint *„Der Computer wurde durch Windows geschützt“*, klicke auf **„Weitere Informationen“** und dann **„Trotzdem ausführen“**. Die Warnung kommt, weil Donkload noch nicht digital signiert ist.

4. **Einrichten:** Sprache (🇩🇪/🇬🇧) und Design (dunkel/hell) wählen, Installationsordner und Verknüpfungen bestätigen, **Installieren** klicken.

5. **Loslegen:** Donkload starten, auf **Hinzufügen** klicken und einen Magnet-Link einfügen oder eine `.torrent`-Datei wählen. Dateien auswählen, Kategorie festlegen, fertig.

**Prüfsumme kontrollieren (optional):** In PowerShell im Download-Ordner:

```powershell
Get-FileHash .\Donkload-Setup-1.3.0-64bit.exe -Algorithm SHA256
```

Der Wert muss mit dem Eintrag in [`SHA256SUMS.txt`](https://github.com/RootShellDev/donkload/releases/latest/download/SHA256SUMS.txt) übereinstimmen.

**Deinstallieren:** Windows-Einstellungen → Apps → Installierte Apps → *Donkload* → Deinstallieren. Auf Wunsch werden dabei auch die Einstellungen gelöscht – deine Downloads bleiben immer erhalten.

### Handy-Fernzugriff einrichten

1. **Einstellungen → Fernzugriff** → Passwort festlegen (mindestens 10 Zeichen).
2. Schalter **Fernzugriff** einschalten → **Übernehmen**. Fragt die Windows-Firewall, auf **Zulassen** klicken.
3. Mit dem Handy (im selben WLAN) den QR-Code scannen oder die angezeigte Adresse `https://…:8642` öffnen.
4. Die Zertifikatswarnung einmalig bestätigen (**Erweitert → Weiter**) – Donkload nutzt ein eigenes Zertifikat, die Verbindung ist trotzdem verschlüsselt.
5. Anmelden und im Browser-Menü **„Zum Startbildschirm hinzufügen“** wählen.

Von unterwegs: im Router eine Portfreigabe (TCP 8642 an deinen PC) einrichten und am besten einen DynDNS-Namen eintragen. Noch sicherer ist ein privates VPN wie Tailscale.

### VPN-Schutz einrichten

1. Starte dein VPN wie gewohnt (z. B. Mullvad, ProtonVPN, WireGuard).
2. In Donkload: **Einstellungen → Proxy & VPN** → Schalter **VPN-Schutz** einschalten.
3. Den VPN-Adapter automatisch erkennen lassen oder aus der Liste wählen. Grün steht dann *„✓ Verbunden“*.

Reißt die VPN-Verbindung ab, hält Donkload sofort alle Torrents an (*„Wartet auf VPN“*) und macht automatisch weiter, sobald das VPN wieder verbunden ist. Ist der Schalter aus, lädt Donkload ganz normal – mit oder ohne VPN.

### Häufige Fragen

<details><summary><b>Verschlüsselt Donkload meine Verbindungen?</b></summary>

Die BitTorrent-eigene Protokoll-Verschlüsselung (MSE/PE) unterstützt Donkload nicht – sie tarnt nur den Datenverkehr und verbirgt deine IP nicht. Echten Schutz bietet ein VPN, das den gesamten Verkehr verschlüsselt. Der VPN-Schutz in Donkload sorgt dafür, dass nichts ohne VPN läuft.
</details>

<details><summary><b>Sammelt Donkload Daten?</b></summary>

Nein. Keine Telemetrie, kein Konto, keine Werbung. Die Länderflaggen kommen aus einer eingebauten Datenbank – dafür wird keine Adresse an fremde Dienste geschickt.
</details>

<details><summary><b>Wo finde ich Protokolle, wenn etwas nicht klappt?</b></summary>

Im Reiter **Logger** im Programm. Sollte Donkload abstürzen, steht der Grund in `%APPDATA%\org.donkload.client\crash.log` – bitte bei einem [Issue](https://github.com/RootShellDev/donkload/issues) anhängen.
</details>

<details><summary><b>Was darf ich herunterladen?</b></summary>

Donkload ist ein Werkzeug wie ein Browser. Lade nur Inhalte, die du rechtmäßig teilen darfst – zum Beispiel freie Software, Linux-Distributionen oder frei lizenzierte Filme wie die Blender-Open-Movies.
</details>

### Fehler melden

Fehler und Wünsche bitte als [Issue](https://github.com/RootShellDev/donkload/issues) melden – mit Windows-Version, Donkload-Version (*Über*) und ggf. `crash.log`.

---

## 🇬🇧 English

### What is Donkload?

Donkload is a torrent client for Windows. It downloads files over the BitTorrent network – via magnet link or `.torrent` file – and shares them on. Under the hood runs the fast Rust engine [librqbit](https://github.com/ikatson/rqbit); the interface is built with [Tauri](https://tauri.app). The settings follow the familiar uTorrent layout, just tidier.

### Features

| | |
|---|---|
| ⚡ **Fast** | Lean Rust core. In testing: 264 MB in about 10 seconds, several torrents at once at over 30 MB/s. |
| 🎬 **Donkload Player** | Built-in player for practically every format (MKV, HEVC, DTS, subtitles). Movies play while they are still downloading – the part you are watching is fetched first. |
| 📱 **Donkload Remote** | Control downloads from your phone: start, pause, add, set limits, watch videos. HTTPS, password and lockout after failed attempts. |
| 🧩 **Create torrents** | Share a file or folder: add trackers with one click, get the .torrent file and magnet link, start seeding right away. |
| 📡 **Own tracker** | Donkload as a tracker for your own torrents – optional, off by default. |
| 🛡️ **VPN protection (kill switch)** | One switch: Donkload only transfers while your VPN is connected and stops instantly if it drops. When off, everything runs normally. |
| 🌐 **Proxy** | SOCKS5 proxy with authentication. If it is unreachable, Donkload carries on without it and tells you. |
| 🏳️ **Country flags** | The Peers tab shows each peer’s country flag. IP addresses can be masked (e.g. `193.116.•••.•••`). |
| 🗓️ **Scheduler** | For every hour of the week: full speed, limited, off or seeding only. |
| 📊 **Transfer cap** | Monthly data cap with history – Donkload stops before it gets expensive. |
| 🗂️ **Automation** | Watch folder, move completed downloads, `.torrent` copies, labels by file extension, run a program on completion. |
| 🔒 **No tracking** | No telemetry, no account, no ads. Everything stays on your PC. |
| 🎨 **Feels at home** | Dark and light design, English and German, system tray, boss key, standby prevention, file association for `.torrent` and `magnet:`. |

### Screenshots

| Main window | Settings |
|---|---|
| <img src="docs/assets/shots/main-en.webp" alt="Main window"> | <img src="docs/assets/shots/settings-en.webp" alt="Settings"> |
| **Proxy & VPN** | **Scheduler** |
| <img src="docs/assets/shots/vpn-en.webp" alt="Proxy and VPN protection"> | <img src="docs/assets/shots/sched-en.webp" alt="Scheduler"> |
| **Donkload Player** | **Light theme** |
| <img src="docs/assets/shots/player-en.webp" alt="Donkload Player playing Big Buck Bunny"> | <img src="docs/assets/shots/light-en.webp" alt="Light theme"> |
| **Donkload Remote (phone)** | **Setting up remote access** |
| <img src="docs/assets/shots/remote-en.webp" alt="Donkload Remote on a phone"> | <img src="docs/assets/shots/remoteset-en.webp" alt="Remote access settings with QR code"> |
| **Create torrent** | **Own tracker** |
| <img src="docs/assets/shots/create-en.webp" alt="Create torrent dialog"> | <img src="docs/assets/shots/tracker-en.webp" alt="Own tracker settings"> |

<sub>Film in the player: *Big Buck Bunny* © Blender Foundation, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) · peach.blender.org</sub>

### Installation

**Requirements:** Windows 10 or 11 (64 or 32 bit). Microsoft Edge WebView2 is already included in Windows 10/11.

1. **Download:** Open the [latest release](https://github.com/RootShellDev/donkload/releases/latest) and get:
   - `Donkload-Setup-1.3.0-64bit.exe` – for almost every PC ✅
   - `Donkload-Setup-1.3.0-32bit.exe` – 32-bit Windows only
   - *No installation:* just run `Donkload-64bit.exe` or `Donkload-32bit.exe`.

   > Not sure which one? *Settings → System → About → System type.* If it says “64-bit operating system”, take 64 bit.

2. **Run the installer:** double-click the downloaded file.

3. **Confirm the Windows warning:** if *“Windows protected your PC”* appears, click **“More info”**, then **“Run anyway”**. The warning appears because Donkload is not digitally signed yet.

4. **Set up:** choose language (🇩🇪/🇬🇧) and design (dark/light), confirm the install folder and shortcuts, click **Install**.

5. **Get started:** launch Donkload, click **Add** and paste a magnet link or pick a `.torrent` file. Select files, choose a label – done.

**Verify the checksum (optional):** in PowerShell, in your download folder:

```powershell
Get-FileHash .\Donkload-Setup-1.3.0-64bit.exe -Algorithm SHA256
```

The value must match the entry in [`SHA256SUMS.txt`](https://github.com/RootShellDev/donkload/releases/latest/download/SHA256SUMS.txt).

**Uninstall:** Windows Settings → Apps → Installed apps → *Donkload* → Uninstall. You can choose to remove your settings too – your downloads are always kept.

### Setting up phone remote access

1. **Settings → Remote Access** → set a password (at least 10 characters).
2. Turn on **Remote access** → **Apply**. If Windows Firewall asks, click **Allow**.
3. On your phone (same Wi-Fi), scan the QR code or open the address shown, `https://…:8642`.
4. Accept the certificate warning once (**Advanced → Proceed**) – Donkload uses its own certificate; the connection is still encrypted.
5. Sign in and choose **“Add to Home screen”** in the browser menu.

On the go: set up port forwarding in your router (TCP 8642 to your PC) and ideally use a DynDNS name. A private VPN such as Tailscale is even safer.

### Setting up VPN protection

1. Start your VPN as usual (e.g. Mullvad, ProtonVPN, WireGuard).
2. In Donkload: **Settings → Proxy & VPN** → turn on **VPN protection**.
3. Let Donkload detect the VPN adapter or pick it from the list. It then shows *“✓ Connected”* in green.

If the VPN connection drops, Donkload stops all torrents at once (*“Waiting for VPN”*) and resumes automatically once the VPN is back. With the switch off, Donkload downloads normally – with or without VPN.

### FAQ

<details><summary><b>Does Donkload encrypt my connections?</b></summary>

Donkload does not support BitTorrent’s own protocol encryption (MSE/PE) – it only disguises traffic and does not hide your IP. Real protection comes from a VPN that encrypts all traffic. Donkload’s VPN protection makes sure nothing runs without it.
</details>

<details><summary><b>Does Donkload collect data?</b></summary>

No. No telemetry, no account, no advertising. Country flags come from a built-in database – no address is sent to any outside service.
</details>

<details><summary><b>Where do I find logs if something goes wrong?</b></summary>

In the **Log** tab inside the app. If Donkload crashes, the reason is written to `%APPDATA%\org.donkload.client\crash.log` – please attach it to an [issue](https://github.com/RootShellDev/donkload/issues).
</details>

<details><summary><b>What may I download?</b></summary>

Donkload is a tool, like a browser. Only download content you are allowed to share – for example free software, Linux distributions or freely licensed films such as the Blender open movies.
</details>

### Reporting bugs

Please report bugs and wishes as an [issue](https://github.com/RootShellDev/donkload/issues) – with your Windows version, Donkload version (*About*) and, if available, `crash.log`.

---

<p align="center">
  <sub>
    © 2026 RootShellDev ·
    Engine: <a href="https://github.com/ikatson/rqbit">librqbit</a> (Apache-2.0) ·
    IP geolocation by <a href="https://db-ip.com">DB-IP.com</a> (CC BY 4.0) ·
    Flags: <a href="https://github.com/lipis/flag-icons">flag-icons</a> (MIT) ·
    Fonts: DM Sans & Montserrat (SIL OFL)
  </sub>
</p>
