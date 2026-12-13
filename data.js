/* =====================================================================
   MY PORTFOLIO CONTENT
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update your website.
   Your CV (cv.html) is built from this file too, so it stays up to date.

   How to update:
     1. Add a new entry to the right list below (copy an existing one).
     2. Save the file and check the site with Live Server.
     3. Push to GitHub. Your live site updates in a minute or two.

   Shortcut: open update.html in your browser. Fill in the form and it
   writes the entry for you, ready to paste here.

   Dates are written as "YYYY-MM" (e.g. "2026-12") or just "YYYY".
   Newest items appear first automatically.
   ===================================================================== */


/* ---------- 1. ABOUT ME ---------- */
const PROFILE = {
  name: "Samson Ariba",
  role: "Aspiring web developer & graphic designer",
  badge: "First-year Computer Science student",
  location: "Kenya",
  website: "https://aribasamson7-arch.github.io",
  intro: "I'm based in Kenya and studying for a BSc in Computer Science at Maseno University. I'm at the start of my coding journey, building with HTML and CSS and learning something new every week.",
  about: [
    "I'm a first-year Computer Science student who loves the place where code meets design. I'm learning to build websites with HTML and CSS, and I'm growing my skills as a graphic designer at the same time.",
    "My goal is to make websites that work well and look great. Every project I build is a step towards that."
  ],
  facts: [
    { icon: "cap",  label: "Studying",   value: "BSc Computer Science, first year" },
    { icon: "uni",  label: "University", value: "Maseno University" },
    { icon: "pin",  label: "Based in",   value: "Kenya" },
    { icon: "code", label: "Focus",      value: "Web development & graphic design" }
  ],

  /* Your phone and email are split into pieces on purpose.
     Spam robots search websites for complete numbers and email addresses,
     so they won't find them here. The site joins the pieces back together
     only when a visitor taps Call, WhatsApp or Email.
     phone: country code first, then the rest of the number in groups.
     email: the part before the @, then the part after it.               */
  phone: ["254", "797", "400", "495"],
  email: ["aribasamson7", "gmail.com"],

  github: "aribasamson7-arch",

  /* Your LinkedIn profile link, e.g. "https://www.linkedin.com/in/samson-ariba"
     Leave it as "" until you have one: the LinkedIn button stays hidden. */
  linkedin: "",

  /* Shown as "Currently learning" at the top of the site and on your CV. */
  currentlyLearning: ["JavaScript"],

  /* Shown on your CV. Change or add to these. */
  languages: ["English", "Kiswahili"],
  interests: ["Web design", "Graphic design", "Learning new technologies"]
};


/* ---------- SITE SETTINGS (free services) ----------
   formspree:   your Formspree form ID, so visitors can message you from the site.
                Sign up free at formspree.io, create a form, and copy the ID
                from the form's link (https://formspree.io/f/THIS-PART).
                Leave "" to hide the message form.
   goatcounter: your GoatCounter code, to count visitors.
                Sign up free at goatcounter.com, choose a code (e.g. "samsonariba")
                and put it here. See your visitors at https://CODE.goatcounter.com
                Leave "" to turn counting off.                                  */
const SETTINGS = {
  formspree: "xbgyojjw",
  goatcounter: ""
};


/* ---------- 2. EDUCATION ----------
   Shown in your progress timeline and on your CV.
   end: leave as "Present" while you're still studying.                  */
const EDUCATION = [
  { school: "Maseno University", course: "BSc Computer Science", start: "2026", end: "Present", note: "First year. Core units in programming, mathematics and computer systems." }
];


/* ---------- 3. SKILLS ----------
   type:  "code" (languages, tools)  or  "design" (graphic design skills)
   level: 1 = Just started, 2 = Beginner, 3 = Improving, 4 = Confident, 5 = Advanced
   started (optional): when you began. If you add it, the skill also
   appears in your progress timeline.
   When you improve, just raise the level number.                        */
const SKILLS = [
  { name: "HTML", type: "code", level: 2, note: "Structuring pages with headings, text, links, images and lists." },
  { name: "CSS", type: "code", level: 2, note: "Styling pages with colours, fonts, spacing and simple layouts." },
  { name: "Graphic design", type: "design", level: 1, note: "Exploring colour, typography and layout to make clear, good-looking visuals." }
  // Example for later:
  // { name: "JavaScript", type: "code", level: 1, started: "2027-01", note: "Making web pages interactive." },
];


/* ---------- 4. PROJECTS ----------
   live:  link to the working website (optional)
   code:  link to the GitHub repository (optional)
   image: a screenshot in the images folder (optional)               */
const PROJECTS = [
  {
    title: "Study tracker",
    type: "Web app",
    date: "2026-12",
    description: "A focus timer, study log, weekly chart and exam countdown for students. Built with the help of Claude (AI).",
    tags: ["HTML", "CSS", "JavaScript"],
    live: "https://aribasamson7-arch.github.io/sams_study_tracker/",
    code: "https://github.com/aribasamson7-arch/sams_study_tracker",
    image: "study-tracker.jpg"
  }
  // Example for later:
  // {
  //   title: "Event poster",
  //   type: "Design",
  //   date: "2027-02",
  //   description: "A poster I designed for a campus event.",
  //   tags: ["Canva"],
  //   image: "images/event-poster.jpg"
  // },
];


/* ---------- 5. MILESTONES ----------
   Other moments worth showing in your progress timeline and CV
   (courses, certificates, events, hackathons, awards...).
   Projects, education and dated skills are added automatically.      */
const MILESTONES = [
  { date: "2026-12", title: "Launched my portfolio website", text: "My first personal website, built with HTML, CSS and JavaScript and hosted on GitHub Pages." }
];
