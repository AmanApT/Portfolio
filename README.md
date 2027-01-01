# Aman Pathak: portfolio

The code behind [aman.credhill.in](https://aman.credhill.in). One page about my work at Nuvoretail, [CredHill](https://credhill.in) and my other projects, and a page for each project.

Built with Next.js 15, React 19, TypeScript and Tailwind CSS, in CredHill's design system.

## Run it

```bash
npm install
npm run dev
```

`npm run build` also checks the types and lints.

## Where things are

| To change | Open |
|---|---|
| Name, links, roles, skills, education | `data/site.ts` |
| The job queue on the home page | `lib/jobQueue.ts` (its rules), `components/site/QueueDemo.tsx` (its look) |
| Projects and their pages | `data/projects.ts` |
| The sections of the home page | `components/site` |
| Colours, spacing, corners | `app/globals.css`, `tailwind.config.ts` |
| CredHill's screenshots | `public/product` (copied from CredHill's own site) |
| The card shown when a link is shared | `app/opengraph-image.png` |

## Contact

[amanpathak.connect@gmail.com](mailto:amanpathak.connect@gmail.com) · [LinkedIn](https://www.linkedin.com/in/aman-pathak-original/) · [GitHub](https://github.com/AmanApT)
