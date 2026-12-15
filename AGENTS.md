# Project architecture

- Keep shared company profile, contact details and service lists in `src/lib/company.ts` so every page presents consistent information.
- Register visitor-facing pages in `src/App.tsx` and use the shared `Layout` for site navigation and footer.
- Keep brand color tokens in `src/index.css` and their Tailwind names in `tailwind.config.ts`; animations must respect reduced-motion preferences.