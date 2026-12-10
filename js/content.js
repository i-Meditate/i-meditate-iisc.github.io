/* =====================================================================
   i-Meditate Club IISc — WEBSITE CONTENT
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit for day-to-day updates.
   - Change text between the quotes "..." or backticks `...`.
   - To add an item to a list, copy an existing { ... } block,
     paste it below, put a comma between blocks, and edit it.
   - Photos live in the  images/  folder. Put the new photo in the
     right sub-folder and write its path here.
   Save the file and refresh the browser to see your change.
   ===================================================================== */

const SITE = {

  /* ---------- Basic club details ---------- */
  club: {
    name: "i-Meditate",              // shown in the logo spot (swap for a logo image later)
    fullName: "i-Meditate Club, IISc",
    motto: "Let your smile change the world…",
    tagline: "A sanctuary of calm and balance amid the rigour of IISc",
    email: "",                       // e.g. "imeditate@iisc.ac.in" — leave "" to hide
  },

  /* ---------- Home page: rotating hero photos ---------- */
  heroPhotos: [
    { src: "images/events/international-yoga-day/iyd-2025-1.jpg", caption: "International Yoga Day 2025, Football Ground" },
    { src: "images/events/meditation-program/music-meditation-evening-group.jpg", caption: "Music & Meditation Evening, SAC" },
    { src: "images/events/outdoor-programs/sankey-tank-2.jpg", caption: "Outdoor meditation at Sankey Tank" },
    { src: "images/events/world-meditation-day/wmd-2025-tmc-group.jpg", caption: "World Meditation Day 2025, TMC" },
    { src: "images/events/outdoor-programs/ashram-visit.jpg", caption: "Club outing" },
  ],

  /* ---------- Home page: introduction ---------- */
  shortIntro:
    "We are a close-knit community at IISc dedicated to mental clarity, emotional well-being and inner peace through meditation. Our free guided sessions give students a space to pause, breathe and reconnect with themselves.",

  // Each string is one paragraph of the "About us" section.
  about: [
    "In the midst of the rigorous academic challenges at IISc, where deadlines, research pressure, and demanding coursework often weigh heavily on students, the i-Meditate Club emerges as a sanctuary of calm and balance. We are a close-knit community dedicated to fostering mental clarity, emotional well-being, and inner peace through the power of meditation.",
    "At i-Meditate, we believe that meditation is not just a practice but a way of life — one that helps enhance focus, reduce stress, and cultivate a deep sense of happiness. Our free regular meditation sessions provide a much-needed break from the academic grind, and on weekends we host special follow-up sessions to reinforce techniques.",
    "Whether you are an experienced meditator or someone who has never tried it before, our club welcomes everyone with open arms. Here, you'll find a supportive community that encourages self-discovery, emotional resilience, and a balanced lifestyle.",
  ],

  // The three "what we do" cards on the home page.
  offerings: [
    { icon: "🧘", title: "Guided meditation", text: "Free regular sessions, plus weekend follow-ups to deepen the practice." },
    { icon: "🎶", title: "Music & Meditation Evenings", text: "Soulful melodies and guided relaxation — rhythm, silence and collective harmony." },
    { icon: "🌿", title: "Treks & nature retreats", text: "Trips outside campus to step away from screens and return refreshed." },
  ],

  closingLine:
    "Let's make IISc not just a place of academic brilliance but also a hub of peace, positivity, and holistic well-being.",

  /* ---------- Home page: Latest updates (newest first) ---------- */
  updates: [
    { date: "June 2026",  title: "International Yoga Day 2026", text: "Yoga Day celebrated on 21 June 2026 with a large group session on the IISc grounds.", event: "international-yoga-day" },
    { date: "March 2026", title: "Meditation Program — March 2026", text: "A new batch learnt meditation and breathing practices in the March program.", event: "meditation-program" },
    { date: "Jan 2026",   title: "Meditation Program — January 2026", text: "The New Year began with a fresh meditation program for students.", event: "meditation-program" },
    { date: "Dec 2025",   title: "World Meditation Day 2025 @ TMC", text: "A packed World Meditation Day celebration with talks, music and guided meditation.", event: "world-meditation-day" },
    { date: "Oct 2025",   title: "Diwali Celebrations 2025", text: "Club members came together to celebrate Diwali.", event: "meditation-program" },
  ],

  /* ---------- Home page: Experience sharing ---------- */
  testimonials: [
    { name: "Soumdeep",     text: "This club literally changed my life; my 5 years of long depression & OCD got cured by practicing Sudarshan Kriya Yoga (S.K.Y.)." },
    { name: "Arpita",       text: "Always feel grateful & blessed to be part of i-Meditate Club. These meditation practices are my daily dose of peace & happiness to handle all life situations :)" },
    { name: "Dr. Arnab",    text: "From weak, nervous, low confidence, unfit to… strong, happy, confident, peaceful leader." },
    { name: "Rani",         text: "After S.K.Y., I have found a deep sense of freedom within. These days, I don't need anything to make me happy — because I already am." },
    { name: "Dr. Ipsita",   text: "This club transformed me; it helped me discover myself, express with confidence & embrace a happier, more positive life." },
    { name: "Ramdev",       text: "This club is like a family away from home. I received so much love & blessings from this. I will always stay connected to my practices I learnt here." },
    { name: "Monica",       text: "After doing S.K.Y., I am feeling more relaxed and my sleep quality improved a lot." },
    { name: "Dr. Shifali",  text: "Became very calm; I can now analyse the situations from a better perspective; my restlessness goes away after the practice. Blessed to be part of this family." },
    { name: "Vaibhav",      text: "After joining this club and doing S.K.Y. practice, I feel a little smoother — like we don't have to deal with the problems; just do kriya! That's it!" },
    { name: "Dr. Namita",   text: "The practice of S.K.Y. helps me stay energetic & peaceful throughout the day." },
    { name: "Moupiya",      text: "S.K.Y. has brought a sense of calm and balance into my life. I feel much more confident now, and there's a mental peace that wasn't there before." },
    { name: "Bhagya",       text: "I feel I have been more focused and calm after practicing S.K.Y. I lose all the noisy thoughts and have a clear view of my moments." },
    { name: "Dr. Malay",    text: "Regular practice of S.K.Y. not only helps my physical & mental health, but also gives me a new direction in life. Always feel a sense of abundance, bliss and gratitude for learning S.K.Y." },
    { name: "Avi",          text: "I get deep rest and relaxation after doing S.K.Y. I feel very happy & grateful for no reason. I'm able to work better & focus easily." },
    { name: "Utkarsh",      text: "A simple practice that brought calm to my chaos and made my mind feel lighter." },
    { name: "Ram Thapa",    text: "This club feels like a family; it offers support, connection & positivity. Practicing S.K.Y. & breathing techniques helped me stay calm & focused at work." },
    { name: "Prabhav",      text: "After doing S.K.Y. and meditation, my mind becomes clear & calm. I'm able to make rational decisions amidst chaos, with inner peace and outer dynamism." },
    { name: "Noorie",       text: "Kriya helped me gain self confidence." },
    { name: "Archana",      text: "Association with i-Meditate club and particularly the meditation practices (S.K.Y.) brings a sense of discipline and stillness back in my life." },
    { name: "Vitul",        text: "I am so grateful to be part of this group. Learning new things, confidence booster, communication skills and most important — a home far from home ❤️" },
    { name: "Aditya",       text: "This club refined and made me a more social and people person. It taught me skills to manage my mind and daily challenges with a smile on the face." },
  ],
  // The original experience-sharing posters (shown as "View posters" link).
  testimonialPosters: [
    "images/testimonials/experience-sharing-1.jpg",
    "images/testimonials/experience-sharing-2.jpg",
  ],

  /* ---------- Events tab: GOOGLE DRIVE (recommended) ----------
     When this is filled in, the Events tab is built automatically from a
     shared Google Drive folder — nobody needs to touch the code to add photos:

        Events/                          ← the folder whose ID goes below
          World Meditation Day/          ← becomes a TAB on the Events page
            World Meditation Day 2026/   ← becomes a SECTION with that title
              photo1.jpg, photo2.jpg…    ← shown in that section
          Outdoor Programs/
            Trek to Nandi Hills 2026/
              ...

     Tip: start a folder name with a number to control tab order, e.g.
     "1 World Meditation Day" — the number is hidden on the website.
     Setup steps are in README.md. Leave apiKey "" to use the local photos below. */
  driveGallery: {
    apiKey: "",            // Google API key (restricted to your website address)
    eventsFolderId: "",    // ID of the "Events" folder (from its Drive link)
  },

  /* ---------- Events tab: LOCAL PHOTOS (used when Drive is not set up) ----------
     Each category has an id, a title, a description and a list of photos.
     Photos with the same caption are grouped into one section.
     Photo format:  { src: "path/to/photo.jpg", caption: "Section title" }
     The descriptions here are also used for Drive tabs with the same title. */
  events: [
    {
      id: "world-meditation-day",
      title: "World Meditation Day",
      description: "Celebrating World Meditation Day (21 December) every year with guided sessions open to the whole campus.",
      photos: [
        { src: "images/events/world-meditation-day/wmd-2025-tmc-group.jpg", caption: "World Meditation Day 2025 @ TMC" },
        { src: "images/events/world-meditation-day/wmd-2025-tmc-1.jpg", caption: "World Meditation Day 2025 @ TMC" },
        { src: "images/events/world-meditation-day/wmd-2025-tmc-2.jpg", caption: "World Meditation Day 2025 @ TMC" },
        { src: "images/events/world-meditation-day/wmd-2025-tmc-3.jpg", caption: "World Meditation Day 2025 @ TMC" },
        { src: "images/events/world-meditation-day/wmd-2025-tmc-4.jpg", caption: "World Meditation Day 2025 @ TMC" },
        { src: "images/events/world-meditation-day/wmd-2025-tmc-5.jpg", caption: "World Meditation Day 2025 @ TMC" },
        { src: "images/events/world-meditation-day/wmd-2025-tmc-6.jpg", caption: "World Meditation Day 2025 @ TMC" },
        { src: "images/events/world-meditation-day/wmd-2025-tmc-7.jpg", caption: "World Meditation Day 2025 @ TMC" },
        { src: "images/events/world-meditation-day/wmd-2025-tmc-8.jpg", caption: "World Meditation Day 2025 @ TMC" },
        { src: "images/events/world-meditation-day/wmd-2025-tmc-9.jpg", caption: "World Meditation Day 2025 @ TMC" },
        { src: "images/events/world-meditation-day/wmd-2025-tmc-10.jpg", caption: "World Meditation Day 2025 @ TMC" },
        { src: "images/events/world-meditation-day/wmd-2024-rbm-hall.jpg", caption: "World Meditation Day 2024 with Wellness Centre, IISc @ RBM Hall, Chemical Science" },
        { src: "images/events/world-meditation-day/wmd-cce-hall-1.jpg", caption: "World Meditation Day session @ CCE Hall" },
        { src: "images/events/world-meditation-day/wmd-cce-hall-2.jpg", caption: "World Meditation Day session @ CCE Hall" },
      ],
    },
    {
      id: "meditation-program",
      title: "Meditation Program",
      description: "Regular meditation programs and workshops for students, Music & Meditation Evenings, and celebrations together.",
      photos: [
        { src: "images/events/meditation-program/program-mar-2026.jpg", caption: "Meditation Program — March 2026" },
        { src: "images/events/meditation-program/program-jan-2026.jpg", caption: "Meditation Program — January 2026" },
        { src: "images/events/meditation-program/program-jun-2025-group.jpg", caption: "Meditation Program — June 2025" },
        { src: "images/events/meditation-program/program-jun-2025-collage.jpg", caption: "Meditation Program — June 2025" },
        { src: "images/events/meditation-program/diwali-2025.jpg", caption: "Diwali Celebrations 2025" },
        { src: "images/events/meditation-program/program-group-1.jpg", caption: "Meditation Program" },
        { src: "images/events/meditation-program/program-group-2.jpg", caption: "Meditation Program" },
        { src: "images/events/meditation-program/music-meditation-evening-group.jpg", caption: "Music & Meditation Evening with Dr. Julia Stenzel @ SAC" },
        { src: "images/events/meditation-program/music-meditation-evening-sac.jpg", caption: "Music & Meditation Evening with Dr. Julia Stenzel @ SAC" },
        { src: "images/events/meditation-program/health-happiness-workshop-1.jpg", caption: "Health and Happiness Workshop by Dr. Namita with Wellness Centre, IISc @ Faculty Club" },
        { src: "images/events/meditation-program/health-happiness-workshop-2.jpg", caption: "Health and Happiness Workshop @ Faculty Club" },
        { src: "images/events/meditation-program/fitness-meditation-challenge.jpg", caption: "7 days Fitness and Meditation Challenge" },
        { src: "images/events/meditation-program/student-workshops.jpg", caption: "Meditation Workshops for students" },
        { src: "images/events/meditation-program/student-workshops-collage.jpg", caption: "Meditation Workshops for students" },
        { src: "images/events/meditation-program/student-workshops-collage-2.jpg", caption: "Meditation Workshops for students" },
        { src: "images/events/meditation-program/session-1.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-2.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-3.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-4.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-5.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-6.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-7.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-8.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-9.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-10.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-11.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-12.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-13.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-14.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-15.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-16.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-17.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-18.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-19.jpg", caption: "Meditation session" },
        { src: "images/events/meditation-program/session-20.jpg", caption: "Meditation session" },
      ],
    },
    {
      id: "meditation-for-staff",
      title: "Meditation for Staff",
      description: "Free meditation workshops for the people who keep IISc running — housekeeping, security and construction teams — and outreach to local schoolchildren.",
      photos: [
        { src: "images/events/meditation-for-staff/bvg-staff-ugf08-1.jpg", caption: "3 days Meditation program for BVG Staff @ UG F08" },
        { src: "images/events/meditation-for-staff/bvg-staff-ugf08-2.jpg", caption: "3 days Meditation program for BVG Staff @ UG F08" },
        { src: "images/events/meditation-for-staff/bvg-staff-ugf08-3.jpg", caption: "3 days Meditation program for BVG Staff @ UG F08" },
        { src: "images/events/meditation-for-staff/bvg-staff-ngh-1.jpg", caption: "3 days Meditation program for BVG Staff @ NGH & UG F08" },
        { src: "images/events/meditation-for-staff/bvg-staff-ngh-2.jpg", caption: "3 days Meditation program for BVG Staff @ NGH & UG F08" },
        { src: "images/events/meditation-for-staff/cleaning-staff.jpg", caption: "Meditation Workshop for cleaning staff, IISc" },
        { src: "images/events/meditation-for-staff/security-guards-5.jpg", caption: "Meditation Workshop for security guards, IISc" },
        { src: "images/events/meditation-for-staff/security-guards-6.jpg", caption: "Meditation Workshop for security guards, IISc" },
        { src: "images/events/meditation-for-staff/security-guards-7.jpg", caption: "Meditation Workshop for security guards, IISc" },
        { src: "images/events/meditation-for-staff/security-guards-8.jpg", caption: "Meditation Workshop for security guards, IISc" },
        { src: "images/events/meditation-for-staff/security-guards-9.jpg", caption: "Meditation Workshop for security guards, IISc" },
        { src: "images/events/meditation-for-staff/security-guards-4.jpg", caption: "Meditation Workshop for security guards, IISc" },
        { src: "images/events/meditation-for-staff/security-guards-1.jpg", caption: "Meditation Workshop for security guards, IISc" },
        { src: "images/events/meditation-for-staff/security-guards-2.jpg", caption: "Meditation Workshop for security guards, IISc" },
        { src: "images/events/meditation-for-staff/security-guards-3.jpg", caption: "Meditation Workshop for security guards, IISc" },
        { src: "images/events/meditation-for-staff/construction-workers-1.jpg", caption: "Free Meditation Workshop for construction workers @ IISc" },
        { src: "images/events/meditation-for-staff/construction-workers-2.jpg", caption: "Free Meditation Workshop for construction workers @ IISc" },
        { src: "images/events/meditation-for-staff/kids-government-school.jpg", caption: "Meditation Workshops for kids, Government School, IISc Gymkhana" },
      ],
    },
    {
      id: "international-yoga-day",
      title: "International Yoga Day",
      description: "Celebrating International Yoga Day (21 June) with group yoga and meditation on campus.",
      photos: [
        { src: "images/events/international-yoga-day/iyd-2026-group.jpg", caption: "International Yoga Day — 21 June 2026" },
        { src: "images/events/international-yoga-day/iyd-2026-field.jpg", caption: "International Yoga Day — 21 June 2026" },
        { src: "images/events/international-yoga-day/iyd-2025-1.jpg", caption: "International Yoga Day 2025 @ Football Ground, IISc" },
        { src: "images/events/international-yoga-day/iyd-2025-2.jpg", caption: "International Yoga Day 2025 @ Football Ground, IISc" },
        { src: "images/events/international-yoga-day/iyd-2025-3.jpg", caption: "International Yoga Day 2025 @ Football Ground, IISc" },
        { src: "images/events/international-yoga-day/iyd-2025-football-ground.jpg", caption: "International Yoga Day 2025 @ Football Ground, IISc" },
        { src: "images/events/international-yoga-day/iyd-2025-group.jpg", caption: "International Yoga Day 2025" },
        { src: "images/events/international-yoga-day/iyd-yogathon-108-surya-namaskar.jpg", caption: "Yogathon: 108 Surya Namaskar Challenge" },
        { src: "images/events/international-yoga-day/iyd-group.jpg", caption: "International Yoga Day celebrations" },
        { src: "images/events/international-yoga-day/iyd-session.jpg", caption: "International Day of Yoga" },
        { src: "images/events/international-yoga-day/iyd-poster.jpg", caption: "International Day of Yoga" },
      ],
    },
    {
      id: "covid-programs",
      title: "Covid Programs",
      description: "During the Covid lockdowns the club kept going online, with free meditation sessions for students.",
      photos: [
        { src: "images/events/covid-programs/online-sessions-covid.jpg", caption: "Free Online Meditation sessions for students during Covid" },
      ],
    },
    {
      id: "outdoor-programs",
      title: "Outdoor Programs",
      description: "Meditation in nature, treks and outings beyond campus.",
      photos: [
        { src: "images/events/outdoor-programs/sankey-tank-2.jpg", caption: "Outdoor Meditation Session at Sankey Tank" },
        { src: "images/events/outdoor-programs/sankey-tank-1.jpg", caption: "Outdoor Meditation Session at Sankey Tank" },
        { src: "images/events/outdoor-programs/ashram-visit.jpg", caption: "Club outing" },
        { src: "images/events/outdoor-programs/outing-smile.jpg", caption: "Let your smile change the world…" },
      ],
    },
  ],

  /* ---------- Forms tab ---------- */
  forms: [
    {
      title: "Registration",
      description: "Register for upcoming i-Meditate programs and sessions.",
      url: "https://tinyurl.com/form-i-meditate-IISc",
      button: "Open registration form",
    },
    {
      title: "Happiness Survey",
      description: "Take a few minutes to reflect on your well-being.",
      url: "https://my.artofliving.org/happiness-survey-form?uuid=4lUqeck9Lg%3D%3D",
      button: "Take the survey",
    },
  ],

  /* ---------- Articles tab ----------
     Add articles like this (link can be an external URL or a PDF in the site):
     { title: "...", author: "...", date: "...", summary: "...", url: "https://..." }  */
  articles: [],

  /* ---------- Coordinators tab ----------
     Add people like this (photo is optional):
     { name: "...", role: "...", department: "...", email: "...", photo: "images/coordinators/name.jpg" }  */
  coordinators: [],

  /* ---------- Visitor counter ----------
     Uses the free service at https://counterapi.dev
     1. Sign up (free) and create a workspace.
     2. Put the workspace name below. Leave "" to hide the counter.      */
  visitorCounter: {
    workspace: "",              // e.g. "imeditate-iisc"
    counterName: "site-visits",
  },
};
