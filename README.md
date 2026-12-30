# Putul Foundation website (Next.js, no database)

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static site is created in /out

## Weekly post
1. Put the photo in `public/images/`.
2. In `data.js`, add a new block at the top of `posts` (unique `slug`, date as YYYY-MM-DD,
   a `category` slug from the list).
3. Save and push to GitHub. A host such as Vercel or Netlify rebuilds the site.

## Before going live
- Delete the sample posts (keep at least one real post, as a static export needs one).
- Fill in address, phone, email, members and donation details in `data.js`.
- Check the About text.

## Colours (app/globals.css)
Red #C4161C, Maroon #5E160D, Flame #E1442C, Gold #F2B33D, Ivory #FFF9F0, Sand #F8EBD8, Ink #1C1410
