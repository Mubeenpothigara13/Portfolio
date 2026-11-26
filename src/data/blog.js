// Starter posts. Edit or replace them with your own writing.
// `body` is a list of blocks: { p }, { h }, { list: [] }, { code }.
export const posts = [
  {
    slug: "billing-dashboard-that-people-use",
    title: "Building a Billing Dashboard People Actually Use",
    date: "2025-10-12",
    readTime: "5 min",
    tag: "Product",
    excerpt: "What I learned building BizPilot AI: fewer charts, clearer numbers, and screens that match how a shop owner thinks.",
    body: [
      { p: "When I started BizPilot AI, my first dashboard had eleven charts. It looked impressive and nobody could read it. The people using billing software want three answers fast: how much did I sell, what is running low, and who still owes me money." },
      { h: "Start from the questions" },
      { p: "I rewrote the home screen around those questions. Each one became a single card with one big number and a small trend underneath. Everything else moved one click deeper." },
      { list: ["Today's sales, with the change from yesterday", "Items below their reorder level", "Unpaid invoices, sorted by how late they are"] },
      { h: "Make the common action one tap" },
      { p: "Creating an invoice is what people do fifty times a day, so it lives in the header on every screen. Search finds a customer or product by name, code or phone number." },
      { h: "Takeaway" },
      { p: "A dashboard is not a place to show everything you can calculate. It is a place to answer the questions your user asks every morning." },
    ],
  },
  {
    slug: "react-native-music-player",
    title: "Lessons From Building a Music App in React Native",
    date: "2025-08-03",
    readTime: "4 min",
    tag: "Mobile",
    excerpt: "Playback state, background audio and keeping the UI smooth while songs load: notes from building Sonio.",
    body: [
      { p: "Sonio started as a weekend experiment and turned into my favourite project. A music app looks simple, but audio brings problems that normal screens never have." },
      { h: "One source of truth for playback" },
      { p: "The player, the mini-bar and the lock screen all show the same song. I keep the current track, position and queue in one store, and every screen reads from it. No screen keeps its own copy." },
      { h: "Keep the list fast" },
      { p: "Long song lists need virtualised lists, small cached cover images and memoised rows. Without these, scrolling stutters on mid-range phones." },
      { code: "const Row = React.memo(({ song, onPress }) => (\n  <SongRow song={song} onPress={() => onPress(song.id)} />\n));" },
      { p: "Test on a cheap phone early. It shows you the real performance of your app." },
    ],
  },
  {
    slug: "data-science-for-web-developers",
    title: "What a Data Science Course Taught Me as a Web Developer",
    date: "2025-09-28",
    readTime: "3 min",
    tag: "Learning",
    excerpt: "I joined a data science course to learn Python. I came out writing better SQL, better dashboards and better product decisions.",
    body: [
      { p: "From May to September 2025 I did a data science course at DataMites. I expected to learn Python and some machine learning. The bigger change was in how I build normal web features." },
      { h: "Clean data first" },
      { p: "Most of the work in data science is cleaning data. Now I validate inputs harder in my apps, because I know how painful messy data is later." },
      { h: "Ask the database, not the browser" },
      { p: "Grouping and summarising in SQL is much faster than pulling every row into JavaScript. My analytics pages load in a fraction of the time." },
      { h: "Numbers need context" },
      { p: "A number alone means little. Show it next to last week, last month or a target, and people understand it at a glance." },
    ],
  },
];

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));
