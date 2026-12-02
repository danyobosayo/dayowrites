This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Standalone preview and public media

The default build uses the existing Vercel settings and serves images through
Next.js. A standalone preview can use the same source with two optional
build-time environment variables.

- `NEXT_PUBLIC_DAYOWRITES_HOSTING=air` emits a standalone server and disables
  Vercel Analytics for that build.
- `NEXT_PUBLIC_DAYOWRITES_ASSET_BASE` points to a versioned R2 directory, for
  example `https://assets.danielsungsu.kim/dayowrites/<asset-tree-id>`. It also
  works with the Vercel build. Leave it unset to use the local images.

Use `git rev-parse --short=12 HEAD:public/assets` to identify the asset tree.
Publish the tracked site images under that version, preserving the `assets/`
path and the correct image content types. Verify objects over HTTPS before
building or deploying a site that references them.

Run `npm run build` with the chosen variables. Copy `.next/static` to
`.next/standalone/.next/static` and `public` to `.next/standalone/public`, then
run `HOSTNAME=127.0.0.1 PORT=1317 node .next/standalone/server.js`. Keep private
trip variables server-side. See [Trip packing](docs/TRIP_PACKING.md) for the
separate database and realtime checks.
