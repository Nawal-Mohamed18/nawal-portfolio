/*
  ALL PROJECTS LIVE HERE.

  To add a project:
  1. Put the image in images/work/ (and the video in videos/).
  2. Copy one block below, from { to }, and paste it where you want it to appear.
     The first block is shown first.
  3. Change the text. Delete any line you do not need.

  id          short name for the link: small letters, numbers and dashes
  categories  the first one is the main category
  images      the first image is the cover. width and height are the size in pixels
  original    optional: the full-size file that opens from the image viewer
  video       optional: an MP4 file, or a YouTube or Vimeo link
  process     optional: ["First step", "Second step"]
  software    optional: "Adobe Photoshop, Adobe Illustrator"
  closeUp     optional: which part to enlarge, left and top
*/

const PROJECTS = [
  {
    id: "keep-it-simple",
    title: "Keep It Simple",
    categories: ["Graphic Design"],
    description: "A poster about doing more with less.",
    about: "One pencil, one circle and four short lines of text. The pencil divides the page: the shape sits on the left and the message on the right. Navy, teal and a soft paper texture carry the whole design.",
    role: "Graphic design",
    images: [
      { file: "images/work/keep-it-simple-poster.webp", original: "images/originals/keep-it-simple-poster.png", width: 1067, height: 1600, alt: "Poster with a tall navy pencil in front of a teal circle, and the words Keep It Simple. Simple designs make a bigger impact." },
    ],
    colors: ["#fbf8f3", "#008c9b", "#1a3855", "#e7bc8a", "#000000"],
    closeUp: "34% 18%",
  },
  {
    id: "inside-the-hackers-mind",
    title: "Inside the Hacker’s Mind",
    categories: ["Graphic Design", "Social Media Design"],
    description: "A seminar announcement on how hackers break systems and how ethical hackers defend them.",
    about: "The announcement has a lot to say: a topic, a speaker, a date, a place and who can attend. The speaker and the topic share the main space, and each practical detail has its own icon and green heading, so it is easy to find.",
    year: 2026,
    client: "Hormuud University, Faculty of Computer Science & IT",
    role: "Graphic design",
    images: [
      { file: "images/work/inside-the-hackers-mind-seminar-poster.webp", original: "images/originals/inside-the-hackers-mind-seminar-poster.png", width: 1280, height: 1600, alt: "Seminar poster for the Faculty of Computer Science and IT: Inside the Hacker’s Mind, with a portrait of the speaker, the date, location and eligibility" },
    ],
    colors: ["#fcfdfd", "#c9d8e7", "#16a355", "#002b75", "#4898d9"],
    closeUp: "88% 34%",
  },
  {
    id: "start-first",
    title: "Start First",
    categories: ["Video Editing", "Motion Graphics"],
    description: "A short motivational video in Somali about starting before you feel ready.",
    about: "The message is simple: do not wait for confidence. Start first, and confidence follows. Large moving words sit behind the speaker, captions follow her voice, and purple and yellow keep every scene in one style.",
    role: "Video editing and motion graphics",
    video: "videos/start-first.mp4",
    images: [
      { file: "images/work/start-first.jpg", width: 1080, height: 1920, alt: "Still from the video: a speaker in a purple hijab on a yellow background, with large Somali text behind her" },
    ],
    colors: ["#ffc020", "#4a1637", "#f7f2e8"],
  },
  {
    id: "hilaac-internet-services",
    title: "Hilaac Internet Services",
    categories: ["Motion Graphics", "Video Editing", "Advertising & Campaign Design"],
    description: "A vertical promotional video in Somali for an internet service.",
    about: "The video opens with a problem, slow internet shown as a snail, and then introduces Hilaac as the answer. Animated 3D objects and moving type follow the voice-over through study, business and home, and it ends with a call to get in touch.",
    role: "Video editing and motion graphics",
    video: "videos/hilaac-internet-services.mp4",
    images: [
      { file: "images/work/hilaac-internet-services.webp", width: 900, height: 1600, alt: "Still from the video: a blue lightning bolt above the words Hilaac Internet Services" },
    ],
    colors: ["#e9f3ff", "#a2ccfc", "#292d39", "#4481db"],
  },
  {
    id: "smart-international-schools",
    title: "Smart International Schools",
    categories: ["Branding & Visual Identity", "Social Media Design", "Advertising & Campaign Design", "Graphic Design"],
    description: "A logo and an enrollment poster for a school.",
    about: "The logo brings together a graduation cap, an open book with growing leaves and an arc of stars. Its navy and orange continue through the enrollment poster, so both clearly belong to the same school.",
    year: 2025,
    client: "Smart International Schools",
    role: "Graphic design",
    images: [
      { file: "images/work/smart-international-schools-logo.webp", original: "images/originals/smart-international-schools-logo.jpg", width: 1080, height: 1080, alt: "Smart International Schools logo: graduation cap over an open book with leaves, six stars, and the line Quality over quantity" },
      { file: "images/work/smart-international-schools-enrollment-poster.webp", original: "images/originals/smart-international-schools-enrollment-poster.jpg", width: 607, height: 1080, alt: "Enrollment poster in orange and navy with photos of pupils and a list of school services", caption: "Enrollment poster" },
    ],
    colors: ["#ffffff", "#11224e", "#f77b1b"],
    closeUp: "50% 45%",
  },
  {
    id: "faculty-election",
    title: "Faculty Representative Election",
    categories: ["Social Media Design", "Graphic Design"],
    description: "Two announcements for a faculty election: the results and a congratulations poster.",
    about: "The results poster gives the winner the widest panel and sets the other three candidates side by side below, each with a photo, votes and percentage. The congratulations poster then gives the elected representative a page of her own. Both use the blue and green of the faculty.",
    year: 2026,
    client: "Hormuud University, Faculty of Computer Science & IT",
    role: "Graphic design",
    images: [
      { file: "images/work/faculty-election-election-results.webp", original: "images/originals/faculty-election-election-results.png", width: 1280, height: 1600, alt: "Election results poster with photos, votes and percentages for four candidates" },
      { file: "images/work/faculty-election-congratulations.webp", original: "images/originals/faculty-election-congratulations.png", width: 1280, height: 1600, alt: "Congratulations poster for the elected faculty representative", caption: "Congratulations poster" },
    ],
    colors: ["#fefeff", "#149498", "#a8dcf1", "#69c3e7", "#22aadd"],
    closeUp: "18% 40%",
  },
  {
    id: "lg-leaf-logo",
    title: "LG Leaf Logo",
    categories: ["Branding & Visual Identity", "Graphic Design"],
    description: "A round logo that joins the letters L and G with growing leaves.",
    about: "The two letters stand close together inside an open ring, with three leaves growing from between them. Two colors, navy and green, are used in both the letters and the ring.",
    role: "Logo design",
    images: [
      { file: "images/work/lg-leaf-logo-logo.webp", original: "images/originals/lg-leaf-logo-logo.png", width: 1600, height: 1600, alt: "Logo with the letters L and G in navy and green, three green leaves above them and an open ring around them" },
    ],
    colors: ["#ffffff", "#00a82d", "#061a33"],
    closeUp: "50% 28%",
  },
  {
    id: "a-fresh-start",
    title: "A Fresh Start",
    categories: ["Motion Graphics", "Video Editing", "Social Media Design"],
    description: "A short vertical video where every spoken line is shown as moving captions and icons.",
    about: "A personal voice recording about getting back to speaking practice and starting fresh in 2027. The captions highlight each word as it is spoken, and simple blue icons show what is being said.",
    role: "Video editing and motion graphics",
    video: "videos/a-fresh-start.mp4",
    images: [
      { file: "images/work/a-fresh-start.webp", width: 360, height: 640, alt: "Still from the video: the number 2027 and the words and a fresh start" },
    ],
    colors: ["#f8fafc", "#1538b7", "#b9d6fb"],
  },
  {
    id: "keep-it-simple-animated",
    title: "Keep It Simple, animated",
    categories: ["Motion Graphics", "Video Editing"],
    description: "The Keep It Simple poster in motion, in just over two seconds.",
    about: "The poster builds itself: the pencil slides in, the circle appears behind it, and the message grows into place.",
    role: "Video editing and motion graphics",
    video: "videos/keep-it-simple-animated.mp4",
    images: [
      { file: "images/work/keep-it-simple-animated.webp", width: 1066, height: 1600, alt: "Still from the animation: a navy pencil, a teal circle and the words Keep It Simple" },
    ],
    colors: ["#f9f7f2", "#0c9a9b", "#1b3851", "#647585"],
  },
];
