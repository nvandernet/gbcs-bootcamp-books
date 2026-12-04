# The Bootcamp Bookstall

The reading list for the GBC Summer Ministry Bootcamp (Grace Bible Church), as a small website. It lists the recommended books by topic, says what each one is about, and links to Australian Christian bookshops that stock it.

It is a plain static site. There is nothing to install and nothing to build. Copy this folder to any web host and it works.

## What is in the folder

| File or folder | What it is |
|---|---|
| `index.html` | The page |
| `data/books.js` | **All the content.** Every book, topic, store link and bootcamp date lives here |
| `covers/` | Two JPGs per book, named after the book's `id`: a large one in `covers/` and a small one in `covers/s/` |
| `css/style.css` | The design |
| `js/app.js` | The light on the title, the topic tiles, the bar that shows where you are, search, the book pages, My list |
| `fonts/` | Libre Caslon and Work Sans, hosted with the site |
| `img/` | Church logo, icons and the image shown when the link is shared |

## Changing the content

Open `data/books.js` in any text editor. Each book looks like this:

```js
{
  "id": "the-cross-of-christ",
  "topic": "systematic-theology",
  "title": "The Cross of Christ",
  "authors": ["John Stott"],
  "publisher": "IVP",
  "year": 2021,
  "pages": 464,
  "isbn": "9781789742893",
  "short": "One or two sentences for the grid.",
  "long": ["First paragraph.", "Second paragraph."],
  "cover": "covers/the-cross-of-christ.jpg",
  "thumb": "covers/s/the-cross-of-christ.jpg",
  "coverRatio": 0.6392,
  "color": "#cdaf58",
  "glow": "#cdaf58",
  "links": {
    "reformers": "https://reformers.com.au/products/...",
    "koorong": "https://koorong.com/products/...",
    "amazon": "https://www.amazon.com.au/dp/..."
  }
}
```

- **Add a book:** copy an entry, change the details, give it a new `id` (lower case, hyphens, no spaces).
- **Remove a book:** delete its entry.
- **Change the order:** move the entry. Books appear in the order they are listed.
- **Stores:** a store button only shows when the book has a link for that store. The store order is set once, in the `stores` list at the top of the file.
- **Look inside:** `preview.googleId` is the book's Google Books ID. `excerpt` is a link to a free sample.
- **Author links:** on a book's page each author's name opens a page about them in a new tab. The links live in the `authors` list near the end of the file, one entry per author, with the name spelt exactly as in the books. Change `url` to point somewhere else, or delete the entry to make the name plain text again.
- **Bootcamp dates:** the `courseText`, `topics[].program` and `program` sections hold the reading schedule and the Schedule section (the six evenings).

Keep the commas and quote marks as they are. If the page goes blank after an edit, a comma or quote mark is usually missing.

## Covers

Each book has two cover files with the same name:

- `covers/<book id>.jpg`, 560 pixels wide, used in the book's own page
- `covers/s/<book id>.jpg`, 300 pixels wide, used in the grid, the topic tiles and My list

To replace a cover, save the new image over **both** files, at those widths. Then update three values in the book's entry in `books.js`:

- `coverRatio`: the image's width divided by its height
- `color`: the colour of the plain cloth cover that shows if the image fails to load
- `glow`: the colour of the light the cover throws on the page behind it

A book with no `cover` in `books.js` gets a plain cloth cover with its title.

## The design

The page is a bookshop window at night: a dark navy room, covers lit from the front, gold lettering. The colours are set once at the top of `css/style.css`. Each topic has its own colour (`cloth` in the `topics` list in `books.js`), which marks its tab, its heading and its tile. A topic can also have a shorter `nav` name for the bar at the top.

## Putting it online

Upload the whole folder to any static host. All links inside the site are relative, so it can sit at the top of a domain or in a subfolder.

- **GitHub Pages:** push the folder to a repository, then Settings, Pages, deploy from the `main` branch.
- **Netlify or Cloudflare Pages:** drag the folder onto the dashboard.
- **The church's own host:** copy the folder up with the file manager or FTP.

After moving it, set `og:image` in `index.html` to the full web address of `img/share.jpg` so link previews show the picture.

## Notes

- No tracking, no cookies and no outside scripts. "My list" is kept in the visitor's own browser.
- "Look inside" loads a preview from Google Books only when a visitor asks for it.
- Store links were checked on 3 December 2026. Shops change their pages, so check them again before each bootcamp.
- Fonts are used under the SIL Open Font License (see `fonts/LICENSE.txt`).

## After changing a file

`index.html` loads the stylesheet and scripts as `css/style.css?v=8`, `data/books.js?v=8` and `js/app.js?v=8`. When you change any of those files, raise the number in all three (to `?v=9`, and so on). That makes every visitor's browser fetch the new files instead of using an old copy.
