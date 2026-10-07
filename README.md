# MrPathFinder Personal Website

Production-ready personal brand website for David Yusuf, also known as MrPathFinder.

The site presents David as a software engineer, builder, AI explorer, future-readiness educator and Mathematics student at Federal University Lokoja. It is designed as a serious personal brand site rather than a generic developer portfolio.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide React icons
- Static structured content
- Vercel-ready deployment

## Development

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Run checks:

```bash
npm run lint
npm run typecheck
npm run build
```

## Content Structure

Most editable content lives in:

```text
src/data/site.ts
```

Use that file to edit:

- Navigation links
- Project cards and case-study data
- Speaking topics
- Insight themes
- Technology groups
- Social links

## Images

Selected photos are stored in:

```text
public/images/
```

Current image usage:

- `david-hero.jpg` - main hero portrait
- `david-about.jpg` - about section portrait
- `david-campus.jpg` - available campus portrait
- `david-editorial.jpg` - available editorial portrait

Use optimized JPG or WebP images when replacing assets. Keep portrait crops natural and avoid stretching faces.

## Adding a Project

Add a new object to the `projects` array in `src/data/site.ts`.

Required fields:

- `slug`
- `name`
- `category`
- `status`
- `tag`
- `summary`
- `details`
- `technologies`

A case-study page is generated automatically at:

```text
/projects/your-project-slug
```

## Adding Social Links

Add valid URLs to the `socialLinks` array in `src/data/site.ts`.

Supported icons:

```text
github, linkedin, youtube, instagram, x, facebook, whatsapp
```

Only real supplied links should be added. Do not use placeholder `#` links.

## Adding Insights

The first version intentionally does not invent published articles. Add real article data later under a dedicated content file or MDX setup, then route posts under:

```text
/insights/article-slug
```

The current `/insights` page is ready as an honest index for future writing.

## Contact Form

The contact form is built but does not fake message delivery.

To connect a backend, set:

```text
NEXT_PUBLIC_CONTACT_ENDPOINT=https://your-form-endpoint.example
```

The endpoint should accept a `POST` request with standard form fields:

- `name`
- `email`
- `subject`
- `message`

## Deployment on Vercel

1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Keep the default Next.js build settings:
   - Build command: `npm run build`
   - Output directory: managed by Next.js
4. Add `NEXT_PUBLIC_CONTACT_ENDPOINT` if the contact form should send messages.
5. Deploy.

## Custom Domain

The intended production domain is:

```text
mrpathfinder.online
```

In Vercel:

1. Open the project settings.
2. Go to Domains.
3. Add `mrpathfinder.online`.
4. Follow Vercel's DNS instructions at the domain registrar.
5. Add `www.mrpathfinder.online` if needed and redirect it to the root domain.

## SEO

SEO metadata is configured in `src/app/layout.tsx`.

The site includes:

- Open Graph metadata
- Twitter card metadata
- Semantic page structure
- `sitemap.xml`
- `robots.txt`
- Favicon SVG

Update metadata when the brand description, images or canonical domain changes.
