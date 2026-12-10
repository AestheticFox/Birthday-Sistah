// ✏️ ONLY YOU edit this file (and the photos folder), then redeploy to Netlify.
// Visitors can only look — there is no edit button on the live website.
// Photos: put them in the "photos" folder. Write names WITHOUT .jpg/.png (any of jpg, jpeg, png, webp works).

const CONFIG = {
  // "Our Firsts" photo carousel (left to right). Use \n to break a title into 2 lines.
  firsts: [
    { src: "photos/first-sis",      title: 'The first time\nwe use "sis"' },
    { src: "photos/first-photo",    title: "Our first photo" },
    { src: "photos/first-hangout",  title: "Our first hangout" },
    { src: "photos/first-birthday", title: "First birthday" }
  ],

  // Memories: photos/2024-1 ... photos/2024-10, photos/2025-1 ... and so on
  years: [2024, 2025, 2026],
  photosPerYear: 10,

  // Your letter — write as long as you want. Enter = new line.
  letter: `Dear Sistah,

Write your letter here...

Love,
Me`,

  // Backgrounds: put an image in the "backgrounds" folder with these names.
  // No file = the built-in pattern is used.
  backgrounds: {
    cake:     "backgrounds/bg-cake",      // page 1 (cake)
    firsts:   "backgrounds/bg-firsts",    // page 2 (Our Firsts)
    memories: "backgrounds/bg-memories",  // page 3 (Our Memories)
    letter:   "backgrounds/bg-letter",    // page 4 (envelope & letter)
    song:     "backgrounds/bg-song"       // page 5 (song)
  },

  song: "song.mp3", // put your own "Blue" by yung kai mp3 next to index.html

  finalMessage: "We have been friends for almost 3 years now and it is the best gift that the world has given to me, I hope this birthday you are filled with happiness, and health, wealth and all kinds of wonderful things. Thank you for coming to my life, you are STUCK in my core memory. Happy Birthday Sistah, I love you dearly. 💖"
};
