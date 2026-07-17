# portfolio

Personal portfolio site for Carla Boggio — Computer Engineering student
specializing in Computer Vision, AI, and Blockchain.

Static site, no build step: `index.html`, `styles.css`, `script.js`.

## Editing content

Project and hackathon cards are data-driven — edit the `PROJECTS` and
`HACKATHONS` arrays in `script.js` to add repo links or new entries.

## Local preview

```
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy

Deployed via [Vercel](https://vercel.com):

```
vercel deploy --prod
```
