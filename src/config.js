// Add photo1.jpg, photo2.jpg, photo3.jpg to the public/ folder
export const PHOTOS = [
  { src: "photo1.jpg", caption: "Where it all started" },
  { src: "photo2.jpg", caption: "Our silly moments" },
  { src: "photo3.jpg", caption: "Us, always" },
];

export const CHAPTERS = {
  0: { numeral: "I", title: "Sankara Prison" },
  1: { numeral: "II", title: "The You I See" },
  2: { numeral: "III", title: "All You Did for Me" },
  4: { numeral: "IV", title: "My Astatine" },
  6: { numeral: "V", title: "Beyond College" },
  7: { numeral: "VI", title: "A Little Secret" },
  9: { numeral: "VII", title: "Happy Birthday" },
  10: { numeral: "VIII", title: "Always Here" },
};

export const CHAPTER_LIST = Object.entries(CHAPTERS).map(([idx, meta]) => ({
  id: `chapter-${idx}`,
  ...meta,
}));

// Envelope stays sealed until this local time (Jan 9, 2027 12:00 AM)
export const UNLOCK = new Date(2027, 0, 9, 0, 0, 0).getTime();
export const TIMER_ON = false; // Set back to true before sharing

// Phone number for the final birthday call button
export const PHONE = "+919344107990";

