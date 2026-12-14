# Reactive Perspectives – Ethiopia

Final project for CIT 31300 (Commercial Website Design) by Fetume Teklu.

This is a React app about Ethiopian history and culture. It covers ancient Aksum, the rock-hewn churches in Lalibela, the Ethiopian Orthodox Tewahedo Church, the coffee ceremony, and some of the food, music and clothing. My full write-up is in `FetumeTeklu.pdf` in this repo.

## Running it

You'll need Node.js installed (I'd use version 20 or newer). Run `node -v` to check what you have.

```bash
git clone <repo url>
cd reactive-perspectives
npm install
npm start
```

It should open at http://localhost:3000. If you want the production build, run `npm run build`.

## How I set it up

I made the project with Create React App, then added React Router and Tailwind:

```bash
npx create-react-app reactive-perspectives
cd reactive-perspectives
npm install react-router-dom
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

After that I deleted the starter files I wasn't using (App.test.js, logo.svg, reportWebVitals.js, setupTests.js). Then I moved the routes into index.js, the same way we did in the routing tutorial.

## Pages

- **Home** (`/`): intro, a carousel of the UNESCO heritage sites, and some quick culture cards. Hover over the Amharic words to see what they mean.
- **History** (`/about`): a timeline from the D'mt kingdom up to 1963, plus an FAQ accordion.
- **Orthodox Heritage** (`/orthodox`): how Christianity came to Aksum and grew from there, a carousel of famous churches, and cards for the big holy days that open a modal.
- **Cultural Stories** (`/stories`): story cards you can filter by category. "Read more" opens the full story in a modal.
- **Contact** (`/contact`): a form that checks your input and shows a thank-you modal. It doesn't actually send anything.

Any other URL goes to a 404 page.

## How the code is organized

```
src/
  index.js              routes live here
  index.css             Tailwind + a few custom styles
  App.css               nav, modal and card styles
  data/ethiopiaData.js  all the content for the site
  pages/                Layout, Navbar and each page
  components/           Header, Footer, Carousel, Accordion, Modal, StoryCard, Tooltip
```

All the text and images for the site are in `ethiopiaData.js`. The pages import what they need and pass it down to the components as props, so none of the components have content hard-coded in them.

`Layout` wraps every page. It shows the Navbar at the top, the current page in the middle (through `<Outlet />`), and the Footer at the bottom.

I used `useState` for these:

- the hamburger menu (`isOpen` in Navbar)
- which carousel slide is showing
- opening and closing each accordion item
- the category filter and which story is open in the modal
- the contact form inputs, errors, and thank-you modal

The hamburger menu shows up below 768px. That breakpoint is set in `pages/Layout.css`.

## Images

The photos are in `public/images/`. I found them online, and where each one came from is listed in the image credits section of my PDF.
