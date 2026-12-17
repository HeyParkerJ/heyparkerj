# heyparkerj.com

My personal site, built with Next.js as a static export. Every push to `master` builds it and deploys `out/` to the `www.heyparkerj.com` S3 bucket through the Auto Deploy workflow, which can also be run by hand from the Actions tab.

## Local development

```sh
npm ci
npm run dev
```

`npm run build` writes the static site to `out/`.
