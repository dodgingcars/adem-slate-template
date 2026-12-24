# ADEM Slate Website Template

A reusable static Astro website for a California Assembly District Election Meeting (ADEM) slate in 2027. Includes a homepage, slate and printable roster, individual profiles, voting information, a fictional practice ballot, FAQs, an election countdown and a downloadable election calendar.

**Start here:** This is a demonstration, not a real slate or an official California Democratic Party website. No original campaign candidate information, photographs, logos, credentials, or domain configuration is included. The 14 candidate examples and priorities are placeholders.

## 1. Make your own copy

1. On the template repository, select **Use this template > Create a new repository**.
2. Choose your own GitHub account as owner and give the repository a name, such as `adem-ad61` or `adem-ad65`.
3. Choose Private if you want to keep the source restricted. Your repository is independent of the template and other slates.
4. Connect GitHub to the AI assistant or coding environment you use, granting access to **your new repository only**. For ChatGPT, go to Settings > Plugins, connect GitHub and select your new repository. Write and coding capabilities vary by plan and product.
5. Read [PROMPTS.md](PROMPTS.md) for copy-and-paste setup and maintenance prompts.

## 2. Customize the website

Most content lives in `src/data/content.ts`:

- Set `slate.district` to your Assembly District number, 1–80. District-specific CADEM links and labels are derived from it.
- Fill in the slate name, short brand and headline lines, region, approved descriptions, contact email and roster notice.
- Replace example priorities with approved shared priorities.
- Replace the 14 fictional candidate entries with your actual roster. Keep the approved display order within SIF and OSIF; never guess the ballot order. Populate `photo`, `bio` and `statement` as received. Use `orderPending: true` if appropriate.
- Put approved photos in `public/headshots/`. Add your approved logo to `public/` and set `slate.logo` to its root-relative path (for example, `/logo.webp`). Leave it empty to display the neutral placeholder. Use short, readable brand lines.
- Set the color variables at the top of `src/styles/main.css`. Match `slate.themeColor` to the primary brand color.
- Use blank lines between paragraphs in candidate biography/statement strings (encode as `\n\n` in quoted TypeScript strings or use template strings).

The statewide election dates and process are prefilled from the 2026–27 CADEM procedures and candidate/voter 101 materials. Verify dates, procedures, candidate list, registration portal, district voting locations and official links against https://adem.cadem.org/ before publishing; do not assume local locations are known. If official dates change, update the calendar file `public/adem-dates.ics`, milestone data, countdown, FAQ and voting-page text together.

## 3. Build and preview locally (optional)

Install Node.js (current supported LTS) and run:

```sh
npm ci
npm run dev
npm run build
npm run deploy:check
```

The static website is built into `dist/`. The deploy check is a dry run and should not publish anything. No backend, analytics, registration forms, passwords or API keys are needed.

## 4. Set up independent hosting on Cloudflare Workers

A Cloudflare account and a distinct Worker for your own slate are required.

1. Change the worker name in `cloudflare.config.ts` to a unique, lowercase name for your slate, such as `adem-ad61-preview`. Do not use another slate's worker or domain.
2. In Cloudflare's dashboard, navigate to Workers & Pages, create a Worker and connect the GitHub repository you just made. Authorize access to your repository only. (If using a connected AI assistant for setup, have it inspect your account and ask before creating resources.)
3. Configure Workers Builds using the following values, with the worker name matching your config:
   - Production branch: `main`
   - Root directory: repository root (`/`)
   - Build command: `npm run build`
   - Deploy command: `npm run deploy`
4. Save and deploy. Confirm the build completes and review the assigned `workers.dev` URL. If automatic builds are unavailable, use the Cloudflare CLI or authorized Cloudflare plugin to deploy the built static assets to your own Worker.
5. If you want a custom domain, add it through the Cloudflare dashboard only after approving the domain and DNS configuration. A paid domain is optional.

The repository pins Astro and Cloudflare's CLI (`cf`). `npm run deploy` runs `cf deploy ./dist`. Cloudflare documentation: https://developers.cloudflare.com/workers/ci-cd/builds/ and https://developers.cloudflare.com/cf/projects/.

After Git integration is working, commits to the connected production branch can automatically deploy. Do not authorize an AI assistant to edit other slates' repositories or Cloudflare resources.

## 5. Review before launch

- Confirm all candidate names, categories, order, photos, statements, priorities and approved contact information; remove fictional examples.
- Verify registration and voting information against current official CADEM sources.
- Check desktop and mobile navigation, profile links, official external links, practice-ballot limit and printable roster.
- Confirm the independent-site disclaimer. Check whether additional applicable disclosure or disclaimer language is required.
- Preview mode is enabled by default: draft banner, robots meta tag, response header and robots.txt block. **These discourage search indexing; they are not access control.** The deployed preview may be accessible to anyone with its URL. Never put confidential information or credentials in the repository or preview.
- Remove draft labels and indexing safeguards only after explicit approval to launch. Update the roster note if display order is final. Do not remove the independent-site disclaimer.

See [PROMPTS.md](PROMPTS.md) for suggested instructions for an AI coding assistant.
