# An.Earnest.Defense | A Cyberfolio

**Building Skills | Defending Systems | Creating Impact**

An.Earnest.Defense is my personal cybersecurity portfolio, built to present my technical projects, education, professional experience, credentials, and ongoing development in defensive cybersecurity. It combines project documentation with interactive elements to make the work accessible to visitors while keeping technical substance at the center.

**Live site:** [An.Earnest.Defense | A Cyberfolio](https://hello-im-ernest.github.io/An.Earnest.Defense/)

## Highlights

- **Two visual themes:** Amberlectric (light) and Gunmetal & Gold (dark), with a persistent theme switcher.
- **Responsive layout:** Navigation and content designed for desktop and mobile screens.
- **Projects:** Dedicated write-ups on post-quantum cryptography and secure OpenVPN architecture.
- **Professional background:** Sections for experience, education, certifications, and recognition.
- **The Threat Lab:** *Signal or Noise?*, a replayable, educational security-alert triage challenge with five synthetic scenarios.
- **Ghost Current:** Subtle decorative circuitry with occasional randomized electrical pulses and reduced-motion support.

The Threat Lab uses fictional events and documentation-only IP address ranges. It is a learning exercise, not a live security monitoring system.

## Technology stack

| Technology | Purpose |
| --- | --- |
| [Astro](https://astro.build/) 7 | Site framework and page rendering |
| [TypeScript](https://www.typescriptlang.org/) 6 | Typed application logic |
| [Tailwind CSS](https://tailwindcss.com/) 4 | Utility-first styling |
| [DaisyUI](https://daisyui.com/) 5 | Theme and component styling |
| [Lucide for Astro](https://lucide.dev/) | Interface icons |
| GitHub Pages | Static-site hosting |

Tailwind CSS is integrated through `@tailwindcss/vite`. Version numbers above reflect the major versions declared in `package.json`; the installed versions are determined by the lockfile.

## Getting started

### Requirements

- **Node.js 22.23.4 or newer**
- npm

### Run locally

Clone the repository, then from the project directory run:

```bash
npm install
npm run dev
```

Open the local address printed by Astro in the terminal. Because this site uses an Astro `base` path, the Cyberfolio is served under `/An.Earnest.Defense/`.

### Validate and build

```bash
npx astro check
npm run build
npm run preview
```

`astro check` validates Astro and TypeScript diagnostics. `npm run build` produces a static build, and `npm run preview` serves the built site locally for review.

## Project organization

The following paths highlight the main areas of the site:

```text
src/
├── components/
│   ├── GhostCurrent.astro
│   ├── ThemeToggle.astro
│   └── ThreatLabLauncher.astro
├── layouts/
│   └── Layout.astro
├── pages/
│   ├── index.astro
│   ├── challenge/
│   │   └── index.astro
│   └── projects/
│       ├── post-quantum-cryptography.astro
│       └── secure-openvpn-architecture.astro
└── styles/
    └── global.css
```

Additional reusable components support the homepage, project presentation, navigation, and recognition sections.

## Interactive experience: The Threat Lab

*Signal or Noise?* puts visitors in the role of an analyst prioritizing one of three security events. Its five scenarios cover:

- Authentication activity
- Endpoint activity
- Network traffic
- Sensitive-data access
- Cloud identity activity

After choosing an event, visitors receive an explanation of the investigative priority and suggested next steps. Events and scenarios are shuffled for replayability. The challenge is educational and does not connect to external systems.

## Deployment

This site is configured for GitHub Pages in `astro.config.mjs`:

```js
export default defineConfig({
  site: "https://hello-im-ernest.github.io",
  base: "/An.Earnest.Defense",
  vite: {
    plugins: [tailwindcss()],
  },
});
```

The public site is available at:

**https://hello-im-ernest.github.io/An.Earnest.Defense/**

The `base` setting matters for routes and asset URLs when deploying to a GitHub Pages project repository. The exact deployment automation is managed separately from this Astro configuration.

## About this portfolio

I developed An.Earnest.Defense to connect my cybersecurity studies and hands-on work with a clear, navigable record of what I've learned and built. Its emphasis is on defensive security, practical analysis, and thoughtful security design.

**Note:** Project write-ups and interactive exercises are educational demonstrations. They should not be interpreted as representations of production security operations or professional incident-handling engagements.
