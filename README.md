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
  views/AvatarMonitor.tsx # full-window Virtual Jose iframe and its messages
  config.ts               # reads window.JOSECOMCO_CONFIG (AVATAR_URL)
docker/                   # nginx template + startup script that writes config.js
```

## Three views (December 2026)

The site now has three entry points:

| URL | What you get |
| --- | --- |
| `/` | **Virtual Jose** filling the window, in an iframe pointing at `AVATAR_URL`. The avatar draws its own experience, with no monitor around it. If `AVATAR_URL` is empty, `/` shows the classic desktop instead. |
| `/?view=classic` | The Win95 JoseOS desktop. A **JoseAI** icon on the desktop goes back to the avatar. |
| `/cv` | The static, printable CV (`public/cv.html`). Search engines and link previews get this page on `/` too. |

The avatar itself lives in its own container (the Virtual Me customer container on its subdomain). This repo only frames it.

### Talking to the avatar frame

The avatar tells the page when the visitor leaves the experience, with `postMessage`. Only messages from the `AVATAR_URL` origin and from the frame itself are accepted.

```js
parent.postMessage({ type: 'virtualme:exit' }, 'https://jose.com.co');                          // Exit the experience: opens the classic desktop
parent.postMessage({ type: 'virtualme:status', state: 'maintenance' }, 'https://jose.com.co');  // JoseAI is off: classic desktop with a notice
parent.postMessage({ type: 'virtualme:status', state: 'unavailable' }, 'https://jose.com.co');  // conversation cannot continue: classic desktop
```

`virtualme:navigate` (`to: 'classic'` or `'cv'`) from older avatar builds still works.

### What the avatar side does

The Virtual Me container shows **Exit the experience** only when it is framed, sends `Content-Security-Policy: frame-ancestors` from its `FRAME_ANCESTORS` setting (set it to `https://jose.com.co`), and marks its session cookie `SameSite=None; Secure; Partitioned` over HTTPS. It has no monitor, CV or classic view of its own.

## Deploy with Docker / Portainer

The `Dockerfile` builds the React app and serves it with nginx. `compose.yaml` is ready for a Portainer git stack.

1. In Portainer, go to **Stacks → Add stack → Repository**.
2. Repository URL: this repo. Reference: `refs/heads/main`. Compose path: `compose.yaml`.
3. Environment variables:
   - `AVATAR_URL`: the full URL of the avatar, e.g. `https://jose.example.com/`. Leave empty to make the classic desktop the home page.
   - `HOST_PORT`: the host port to publish (default `8080`).
   - `PUBLIC_BIND_IP`: optional, e.g. `127.0.0.1` when a reverse proxy sits in front.
4. Deploy. To update later, use **Pull and redeploy**; the image is rebuilt from the repo.

`AVATAR_URL` is read when the container starts, so changing it only needs a restart, not a rebuild. The container writes `config.js` and the `Permissions-Policy` header from it.

The build runs on the Raspberry Pi itself (ARM images exist for both `node:20-alpine` and `nginx:1.27-alpine`). The first build is slow; later builds reuse the cached `npm ci` layer.
