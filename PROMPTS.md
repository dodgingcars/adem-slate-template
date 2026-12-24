# Copy-and-paste AI prompts

You can use these with a coding-capable AI assistant with access to your new repository. ChatGPT's GitHub and Cloudflare plugins are useful where available; Claude Code or other coding assistants can work with a clone and authorized command-line tools. Never paste passwords, account tokens, or secret keys into chat.

## Prompt 1: Configure my copy

> I am building an independent 2027 ADEM slate website for California Assembly District [DISTRICT NUMBER]. I have created a new GitHub repository from an ADEM slate template: [OWNER/REPOSITORY].
>
> Inspect the README and repository source first. Use only this repository. Keep the existing Astro site structure, responsive navigation, candidate profiles, printable roster, election calendar, FAQ and sample ballot. Do not touch the original template, another slate's repository, or any other website.
>
> Ask me for the slate name, district, region, approved descriptions and priorities, contact email, brand colors, logo, candidate roster in SIF/OSIF categories, desired display order, photos and statements. Do not invent details or infer gender categories. Preserve my approved candidate statements and paragraph breaks. Use clear placeholders when details are missing. Validate district-specific CADEM links and election rules against official materials. Explain any uncertainties rather than guessing. Keep the preview labels and noindex safeguards in place.
>
> Customize src/data/content.ts and the palette in src/styles/main.css, plus other files only as needed. Build and test locally before committing. Tell me what changed and what is still missing.

## Prompt 2: Set up hosting and deployment

> My copy of the ADEM website is in [OWNER/REPOSITORY]. I have my own Cloudflare account. Please review README.md, package.json and cloudflare.config.ts and help me set up a unique Worker, [MY-WORKER-NAME], for my own slate. Do not modify any other Cloudflare projects or DNS records. Do not change billing, custom domains, permissions or public launch settings without my approval.
>
> Configure GitHub-based builds if supported, or guide me through the dashboard steps. Build command: npm run build. Deploy command: npm run deploy. Production branch: main; repository root: /. Verify the test build, preview URL, and that draft/noindex safeguards remain in place. Stop and ask me if authorization or action on my end is required. Explain which parts you verified.

## Prompt 3: Maintain the site

> Update only my slate website in [OWNER/REPOSITORY] with the following approved changes: [CHANGES]. Keep the existing design and other candidate profiles unchanged unless requested. Use candidate data exactly as supplied and do not guess missing information. Test the build, functionality affected by the change and the live preview if deployed. Commit changes to my repository and verify the deployment. Tell me what was changed and flag any unresolved issues. Keep preview mode until I explicitly approve launch.

## Prompt 4: Final review and launch

> Review my ADEM site and identify all remaining placeholders, draft claims, missing candidate information, election-rule uncertainties, print/mobile issues and broken links. Verify dates and rules against the current official CADEM sources. Do not remove preview safeguards or publish to a custom domain yet. Give me a review checklist and ask for explicit approval before launch.
