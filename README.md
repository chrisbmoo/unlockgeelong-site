# Fix Market Square — unlockgeelong.com

Static campaign site for Fix Market Square (Unlock Geelong's City Heart).

Plain HTML/CSS/JS with no build step:

```
index.html
css/style.css
js/script.js
assets/            header image + logo
assets/images/     sketch + vision renders
robots.txt
```

## Deploying on Cloudflare Pages

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Pick this repository.
3. Build settings:
   - Framework preset: **None**
   - Build command: *(leave blank)*
   - Build output directory: `/`
4. Deploy, then add the custom domain `unlockgeelong.com` (and `www.unlockgeelong.com`) under the project's **Custom domains** tab.

Every push to `main` redeploys the site automatically.

## Editing

Change the text in `index.html` and styles in `css/style.css`, commit, and push.
