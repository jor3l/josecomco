# jose.com.co

A personal site for [Jose Vera](https://jose.com.co) that boots like a CRT and lands on a Windows 95 desktop. The portfolio lives in WordPad. The rest of the desktop is a playable JoseOS: Explorer, Internet Explorer, Inbox, Recycle Bin, and a Start menu.

Live site: [https://jose.com.co](https://jose.com.co)

## What it is

The page is framed as a PanaSync monitor. After a fake Linux boot, you get a teal Win95 desktop with icons, overlapping windows, a taskbar, and a Start menu.

Double-click an icon (or use Start) to open a small replica of the original software:

| Icon | App |
| --- | --- |
| portfolio.rtf | WordPad — the CV, with working File / Edit / View / Insert / Help menus |
| Mi PC | My Computer / Explorer — drives, folders, views, delete, properties |
| Recycle Bin | Restore or empty items deleted from Explorer |
| My Briefcase | Briefcase files and Update All |
| Network | Network Neighborhood |
| Inbox | Microsoft Exchange — folders, preview, compose |
| The Internet | Internet Explorer 4 — address bar, Favorites, Back / Forward / Home |

Windows minimize, maximize, close, and raise on focus. The taskbar switches between them. Start has Programs, Run, Help, and Shut Down (including the old “safe to turn off” screen).

## History

The site started in September 2021 as a Create React App project. The idea was always the same: a CRT bezel, a boot sequence, then a Windows 95 desktop with the CV inside a single `portfolio.rtf` window.

For years that desktop was mostly set dressing. Icons could be dragged, the taskbar showed the time, and the WordPad chrome was painted on — File, Edit, View, Help did nothing. The only real content was the About text and the job list, which Jose updated by hand:

- **2021** — first version after the CRA scaffold
- **2023** — Skillshare-era refresh
- **2024** — ReachSuite / Consensus update
- **April 2026** — latest content pass before this rewrite

The look came from leftover Win95 / GeoCities energy: `gifcities` GIFs, CodePen window chrome, and a lot of inline base64 icons.

## The 2026 AI refactor

In September 2026 the site was updated again in Cursor, working with an AI coding assistant (Grok). Two jobs landed in the same pass:

1. **CV** — About and experience were rewritten from Jose’s latest resume (Team Lead at Consensus, 14 years, Ottawa).
2. **Desktop** — the decorative shell was turned into a real window manager.

The old JavaScript one-offs (`DesktopWindow`, `DesktopIcons`, `WindowsNavbar`, a single `portfolio` view) were removed. The app is TypeScript now, with shared pieces instead of a copy-pasted window per icon:

- `DesktopContext` — open / focus / minimize / maximize, a small virtual filesystem, mail, power
- `Window` + `MenuBar` — title bar, menus, status bar, drag
- `ExplorerApp` — My Computer, Recycle Bin, Briefcase, and Network
- App hosts for WordPad, Internet Explorer, Inbox, and the dialogs (About, Run, Find, Shut Down)

The WordPad document is still the CV, but the menus work: save, print, format, find, About. Explorer can delete into the Recycle Bin and restore. Inbox can send mail to Sent Items. IE has an address bar and Favorites.

The visual language stayed on purpose. This was a refactor of behavior and structure, not a redesign.

## Run it locally

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000). The boot screen runs once; after that `localStorage.startup` skips it.

```bash
npm run build
```

writes a production bundle to `build/`.

## Layout

```
src/
  App.tsx                 # boot vs desktop
  context/DesktopContext.tsx
  components/
    window/               # Window, MenuBar, ExplorerView
    desktop/              # icons, Start, taskbar
    apps/                 # WordPad, IE, Inbox, Explorer, dialogs
  data/                   # CV, filesystem, mail, app metadata, icons
  views/boot.tsx
```
