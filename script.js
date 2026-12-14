/* =========================================================
   CONTENUS : à remplacer par tes vrais textes / images
   ========================================================= */

const about = {
  intro: [
    "Product Designer at Amaris Belgium (Mantu Group)",
    "I bridge the gap between your ambitions and your users.",
    "I help my clients transform complex ideas into fluid, aesthetic interfaces with one core obsession: performance driven by emotion."
  ],
  experiences: [
    { name: "Amaris Belgium (Mantu Group)", dates: "10/2025 - Now" },
    { name: "Freelance", dates: "01/2025 - Now" },
    { name: "Sopra Steria Next", dates: "04/2024 - 12/2024" },
    { name: "Disneyland Paris", dates: "11/2022 - 11/2023" },
    { name: "Mediflash", dates: "05/2022 - 11/2022" },
    { name: "Kwerk", dates: "05/2021 - 11/2021" }
  ]
};

const projects = [
  { slug: "109mag", title: "109MAG", year: 2026 },
  {
    slug: "outside-details",
    title: "Outside Details",
    year: 2026,
    role: "UX/UI Designer & Framer Developer",
    overview:
      "I designed and developed the website for Outside Details, an independent media exploring outdoor culture, fashion, sports, and visual arts. The website embraces a bold, editorial, and immersive approach, reflecting the brand's independent spirit and authentic vision while putting its stories and imagery at the forefront.",
    // Galerie : photos pleine largeur ou captures posées sur un aplat de couleur (bg)
    gallery: [
      { src: "assets/outside-details/outside-details-magazine-flip-700.webp", srcset: "assets/outside-details/outside-details-magazine-flip-700.webp 700w, assets/outside-details/outside-details-magazine-flip-1400.webp 1400w", w: 680, h: 410, alt: "Hands flipping through an Outside Details print magazine" },
      { src: "assets/outside-details/outside-details-homepage-700.webp", srcset: "assets/outside-details/outside-details-homepage-700.webp 700w, assets/outside-details/outside-details-homepage-1400.webp 1400w", sizes: "(max-width: 900px) 84vw, 624px", pad: true, w: 1400, h: 893, bg: "#ffeb17", alt: "Outside Details homepage featuring the article “Still Out”" },
      { video: "assets/outside-details/outside-details-homepage-scroll.mp4", poster: "assets/outside-details/outside-details-homepage-scroll-poster.webp", w: 1280, h: 816, alt: "Screen recording scrolling through the Outside Details homepage" },
      { src: "assets/outside-details/outside-details-magazine-page-700.webp", srcset: "assets/outside-details/outside-details-magazine-page-700.webp 700w, assets/outside-details/outside-details-magazine-page-1400.webp 1400w", w: 680, h: 410, alt: "Close-up of a hand on an open page of the magazine" },
      { src: "assets/outside-details/outside-details-articles-700.webp", srcset: "assets/outside-details/outside-details-articles-700.webp 700w, assets/outside-details/outside-details-articles-1400.webp 1400w", sizes: "(max-width: 900px) 84vw, 624px", pad: true, w: 1400, h: 893, bg: "#ffeb17", alt: "Outside Details recent articles page, shown as a grid of stories" },
      { video: "assets/outside-details/outside-details-article-scroll.mp4", poster: "assets/outside-details/outside-details-article-scroll-poster.webp", w: 1280, h: 816, alt: "Screen recording scrolling through the “Still Out” article page" }
    ]
  },
  {
    slug: "lootaloop-by-univet",
    title: "Lootaloop by Univet",
    year: 2025,
    role: "UX/UI Designer & Framer Developer",
    overview:
      "I designed and developed the website for Lootaloop by Univet, a program making professional custom-made optical loupes more accessible to students in medical and dental fields. The website adopts a clean, modern, and approachable visual language, translating the brand's focus on accessibility, ergonomics, and innovation into a clear and intuitive digital experience.",
    gallery: [
      { src: "assets/lootaloop-by-univet/lootaloop-loupes-700.webp", srcset: "assets/lootaloop-by-univet/lootaloop-loupes-700.webp 700w, assets/lootaloop-by-univet/lootaloop-loupes-1400.webp 1400w", w: 680, h: 410, alt: "Univet custom-made optical loupes on a two-tone background" },
      { video: "assets/lootaloop-by-univet/lootaloop-website-scroll.mp4", poster: "assets/lootaloop-by-univet/lootaloop-website-scroll-poster.webp", w: 1400, h: 892, alt: "Screen recording scrolling through the Lootaloop website" },
      { src: "assets/lootaloop-by-univet/lootaloop-dentist-700.webp", srcset: "assets/lootaloop-by-univet/lootaloop-dentist-700.webp 700w, assets/lootaloop-by-univet/lootaloop-dentist-1400.webp 1400w", w: 680, h: 410, alt: "Dental practitioner wearing loupes with a headlight" },
      { video: "assets/lootaloop-by-univet/lootaloop-form-scroll.mp4", poster: "assets/lootaloop-by-univet/lootaloop-form-scroll-poster.webp", w: 1400, h: 892, alt: "Screen recording of the Lootaloop sign-up page and the benefits of the program" }
    ]
  },
  {
    slug: "ministere-de-la-justice",
    title: "Ministère de la Justice",
    year: 2024,
    role: "UX/UI Designer",
    overview:
      "I developed the UX framework for a project at the Ministry of Justice, my role was to design the interface for an application intended for correctional officers, enabling them to efficiently manage daily operations within correctional facilities.",
    cover: { src: "assets/ministere-de-la-justice/mdlj-cover-700.webp", srcset: "assets/ministere-de-la-justice/mdlj-cover-700.webp 700w, assets/ministere-de-la-justice/mdlj-cover-1400.webp 1400w", w: 680, h: 410, alt: "Corridor of cells in a correctional facility" },
    // Chaque section : titre, paragraphes (optionnels), image (optionnelle)
    sections: [
      {
        title: "Context",
        text: [
          "Correctional officers use various tools, including an application called GENESIS, which assists them in their daily tasks and in managing inmates.",
          "One of the system’s key features is the management of inmate movements, ranging from cell transfers to court appearances.",
          "My role in this project focuses on optimizing the user experience for this specific feature."
        ]
      },
      {
        title: "Roadmap",
        image: { src: "assets/ministere-de-la-justice/mdlj-roadmap-700.webp", srcset: "assets/ministere-de-la-justice/mdlj-roadmap-700.webp 700w, assets/ministere-de-la-justice/mdlj-roadmap-1400.webp 1400w", w: 1400, h: 526, alt: "Project roadmap in three phases: frame, understand and co-design, test" }
      },
      {
        title: "Heuristic Evaluation",
        text: ["Analyze the existing GENESIS application and identify usability issues, design flaws, and areas for improvement in order to develop a new version of GENESIS that will enhance efficiency and user satisfaction."],
        image: { src: "assets/ministere-de-la-justice/mdlj-heuristic-evaluation-700.webp", srcset: "assets/ministere-de-la-justice/mdlj-heuristic-evaluation-700.webp 700w, assets/ministere-de-la-justice/mdlj-heuristic-evaluation-1400.webp 1400w", w: 1400, h: 520, alt: "Heuristic evaluation results across eight criteria, shown as pie charts, with a summary" }
      },
      {
        title: "Interviews",
        text: ["Identify the members involved in prison movements and understand the processes involved. Understand how GENESIS is used in the context of these movements. Identify the strengths that are working, those that are having an impact, and those that can be improved."],
        image: { src: "assets/ministere-de-la-justice/mdlj-interviews-700.webp", srcset: "assets/ministere-de-la-justice/mdlj-interviews-700.webp 700w, assets/ministere-de-la-justice/mdlj-interviews-1400.webp 1400w", w: 1400, h: 136, alt: "Interview schedule by date and user profile: detention, registry, PREJ" }
      },
      {
        title: "User Flow",
        text: ["Following the user interviews, we conducted field observations to observe and better understand the daily lives of correctional officers. This day was crucial in developing the user flow and understanding when and how the officers use their software."],
        image: { src: "assets/ministere-de-la-justice/mdlj-user-flow-700.webp", srcset: "assets/ministere-de-la-justice/mdlj-user-flow-700.webp 700w, assets/ministere-de-la-justice/mdlj-user-flow-1400.webp 1400w", w: 1400, h: 137, alt: "User flow of a judicial extraction, from the PREJ to the magistrate and back" }
      },
      {
        title: "Personas",
        text: ["During the user interviews, we were able to create personas to identify the various target roles for the project."],
        image: { src: "assets/ministere-de-la-justice/mdlj-personas-700.webp", srcset: "assets/ministere-de-la-justice/mdlj-personas-700.webp 700w, assets/ministere-de-la-justice/mdlj-personas-1400.webp 1400w", w: 1400, h: 952, alt: "Persona sheet for Lucie Leroy, prison registry clerk: biography, daily tools, motivations, positives and pain points" }
      },
      {
        title: "Results",
        text: [
          "Feedback from user testing was very positive: the various participants surveyed reported that they were satisfied with the tests conducted with them.",
          "However, the project could not be implemented due to the ministry’s budget constraints."
        ]
      }
    ]
  },
  {
    slug: "disneyland-paris",
    title: "Disneyland Paris",
    year: 2023,
    role: "Product Designer",
    overview:
      "As a Product Designer in the Discovery & Navigation squad at Disneyland Paris, I designed features and marketing pages for the resort’s B2C and B2B platforms. My work focused on helping visitors explore the parks’ experiences and find the right information easily, turning the magic of Disneyland Paris into a clear and engaging digital journey.",
    // Images sans "src" : emplacement provisoire, en attente des exports
    cover: { src: "assets/disneyland-paris/disneyland-paris-castle-night-700.webp", srcset: "assets/disneyland-paris/disneyland-paris-castle-night-700.webp 700w, assets/disneyland-paris/disneyland-paris-castle-night-1400.webp 1400w", w: 680, h: 410, alt: "Sleeping Beauty Castle at night with a drone show drawing the 30th anniversary logo" },
    sections: [
      {
        title: "Price calendar",
        parts: [
          { label: "Problems", lines: [
            "In the booking flow, users only see the price per person once they have already started the purchase, so they can’t compare options or plan ahead before committing.",
            "Once the price is displayed, they don’t always understand how the total was calculated, which can create distrust right at the moment of payment.",
            "Finally, the infant fare is sometimes misused: some users register 3-year-old children as infants aged 0 to 2 to pay less."
          ] },
          { label: "Goals", lines: [
            "The first goal was to improve the price calendar so that users could browse dates and fares more smoothly.",
            "The second was to make pricing more transparent, so that users clearly understand what they pay and why, and can trust the price shown to them."
          ] },
          { compare: [
            { caption: "Before", frame: true, src: "assets/disneyland-paris/disneyland-paris-price-calendar-before-700.webp", srcset: "assets/disneyland-paris/disneyland-paris-price-calendar-before-700.webp 700w, assets/disneyland-paris/disneyland-paris-price-calendar-before-1400.webp 1400w", w: 700, h: 394, alt: "Price calendar before the redesign" },
            { caption: "After", frame: true, src: "assets/disneyland-paris/disneyland-paris-price-calendar-after-700.webp", srcset: "assets/disneyland-paris/disneyland-paris-price-calendar-after-700.webp 700w, assets/disneyland-paris/disneyland-paris-price-calendar-after-1400.webp 1400w", w: 700, h: 394, alt: "Price calendar after the redesign, with color-coded prices per night" }
          ] },
          { label: "Results", lines: ["Following the redesign of the price calendar, the conversion rate at this step increased by 8%, and the click-through rate on dates rose by 15%."] }
        ]
      },
      {
        title: "Hub Shows & characters",
        parts: [
          { label: "Problems", lines: [
            "On the Disneyland Paris website, the Shows and Characters hubs still used the legacy visual identity (Legacy Content, also found on the US pages).",
            "This design did not showcase live shows and characters well, and the text content didn’t stand out either. The page layout made it hard to tell shows and character meet-and-greets apart, so users struggled to find what they were looking for.",
            "As a result, visitors didn’t stay long on these pages, and retention needed to improve."
          ] },
          { label: "Goals", lines: [
            "The aim was to introduce users to the magic of the parks in a captivating way, while giving them detailed information about each experience so they could understand what to expect.",
            "To make the content clearer, the single hub was split into two distinct pages, one for shows and one for character meet-and-greets. The project also involved adopting the new design system and phasing out all Legacy pages.",
            "Finally, the goal was to increase traffic to these pages through targeted strategies to draw users in."
          ] },
          { compare: [
            { caption: "Before", frame: true, src: "assets/disneyland-paris/disneyland-paris-shows-hub-before-700.webp", srcset: "assets/disneyland-paris/disneyland-paris-shows-hub-before-700.webp 700w, assets/disneyland-paris/disneyland-paris-shows-hub-before-1400.webp 1400w", w: 700, h: 394, alt: "Shows and characters hub before the redesign, legacy design" },
            { caption: "After", frame: true, src: "assets/disneyland-paris/disneyland-paris-shows-hub-after-700.webp", srcset: "assets/disneyland-paris/disneyland-paris-shows-hub-after-700.webp 700w, assets/disneyland-paris/disneyland-paris-shows-hub-after-1400.webp 1400w", w: 700, h: 394, alt: "New shows hub after the redesign, with Broadway-style show cards" }
          ] },
          { shot: { video: "assets/disneyland-paris/disneyland-paris-shows-hub-scroll.mp4", poster: "assets/disneyland-paris/disneyland-paris-shows-hub-scroll-poster.webp", w: 1280, h: 816, bg: "linear-gradient(to right, #0033cc, #005bfa)", alt: "Screen recording scrolling through the new Shows hub page" } },
          { label: "Results", lines: ["The launch of these new hub pages led to an 8% increase in visits."] }
        ]
      }
    ]
  },
  {
    slug: "mediflash",
    title: "Mediflash",
    year: 2022,
    role: "Product Designer",
    overview:
      "I joined Mediflash as a Product Designer. Mediflash is a platform connecting freelance healthcare professionals with temporary assignments in healthcare facilities. As part of the product team, I designed features for both sides of the platform, healthcare professionals and facilities. I also worked with the marketing team on the website redesign.",
    cover: { src: "assets/mediflash/mediflash-cover-700.webp", srcset: "assets/mediflash/mediflash-cover-700.webp 700w, assets/mediflash/mediflash-cover-1400.webp 1400w", w: 680, h: 410, alt: "Healthcare professional putting on protective equipment and an FFP2 mask" },
    sections: [
      {
        // Pas de titre de section : les sous-titres suffisent
        parts: [
          { label: "Problems", lines: ["On the Mediflash platform, the operations teams found the mission creation process unclear. On the other side, healthcare professionals lacked key information, especially about the progress of their assignments and the documents they needed to provide. The website also lacked clarity, which made it harder for users to understand the service. Together, these issues contributed to a high disengagement rate among healthcare professionals registered on the platform."] },
          { label: "Goals", lines: ["The overall aim was to improve the experience of both healthcare professionals and healthcare facilities on the platform. For the operations teams, this meant simplifying the mission creation process to make their work more efficient. For healthcare professionals, the goal was to gather feedback and insights directly from them, so the solution would meet their specific needs and keep improving over time. On the business side, the project aimed to increase the number of healthcare professionals recruiting through Mediflash."] },
          { compare: [
            { caption: "Before", frame: true, src: "assets/mediflash/mediflash-homepage-before-700.webp", srcset: "assets/mediflash/mediflash-homepage-before-700.webp 700w, assets/mediflash/mediflash-homepage-before-1400.webp 1400w", w: 700, h: 379, alt: "Mediflash website homepage before the redesign" },
            { caption: "After", frame: true, src: "assets/mediflash/mediflash-homepage-after-700.webp", srcset: "assets/mediflash/mediflash-homepage-after-700.webp 700w, assets/mediflash/mediflash-homepage-after-1400.webp 1400w", w: 700, h: 379, alt: "Mediflash website homepage after the redesign" }
          ] },
          { label: "Results", lines: ["Quantitative studies showed high satisfaction among healthcare facilities working with Mediflash, confirming strong interest in a dedicated platform. Thanks to the new internal features, operations teams can now create and publish a mission in under 5 minutes. To keep churn low, a proactive process was put in place: inactive healthcare professionals, who haven’t completed any assignment since signing up, receive alerts asking them to confirm their interest in working with Mediflash. Finally, the launch of the new website led to a 6% increase in clicks on the sign-up CTAs for healthcare professionals."] }
        ]
      }
    ]
  },
  {
    slug: "kwerk",
    title: "Kwerk",
    year: 2021,
    role: "Product Owner & UX/UI Designer",
    overview:
      "I joined Kwerk, a provider of premium managed office spaces, as a Junior Product Owner & UX/UI Designer within the Marketing department. I worked on the Kwerk members app and the company website, from defining features to designing the interfaces. Alongside this, I created marketing visuals and videos with Kwerk's video team.",
    cover: { src: "assets/kwerk/kwerk-cover-700.webp", srcset: "assets/kwerk/kwerk-cover-700.webp 700w, assets/kwerk/kwerk-cover-1400.webp 1400w", w: 680, h: 410, alt: "Interior of a Kwerk workspace with warm lighting, lounge seating and a bar" },
    sections: [
      {
        parts: [
          { label: "Problems", lines: ["Kwerk's digital presence no longer reflected the brand accurately and had drifted away from its defined strategy. On top of that, much of the information available was outdated, which made it less reliable and less relevant for users."] },
          { label: "Goals", lines: ["The website redesign aimed to redefine Kwerk's brand positioning and bring it back in line with its strategy. It also set out to improve Kwerk's SEO to strengthen its online visibility and to generate more leads, through a redesigned homepage, location pages and brand manifesto. Beyond the website, the goal was to improve the user experience of both the website and the members app, making it easier for members to interact with Kwerk."] },
          { compare: [
            { caption: "Before", frame: true, src: "assets/kwerk/kwerk-homepage-before-600.webp", srcset: "assets/kwerk/kwerk-homepage-before-600.webp 600w, assets/kwerk/kwerk-homepage-before-1200.webp 1200w", w: 600, h: 383, alt: "Kwerk website homepage before the redesign" },
            { caption: "After", frame: true, src: "assets/kwerk/kwerk-homepage-after-600.webp", srcset: "assets/kwerk/kwerk-homepage-after-600.webp 600w, assets/kwerk/kwerk-homepage-after-1200.webp 1200w", w: 600, h: 383, alt: "Kwerk website homepage after the redesign" }
          ] },
          { label: "Results", lines: ["The new website marked a significant shift in Kwerk's positioning, now aligned with the codes of luxury brands. Combined with the work of our Growth Marketer, the launch also significantly improved Kwerk's SEO, which in turn led to more requests for office visits."] }
        ]
      }
    ]
  }
];

const sides = [
  {
    slug: "bubble-my-tea",
    title: "Bubble My Tea",
    year: 2024,
    role: "Graphic Designer",
    // Plusieurs paragraphes possibles : tableau de textes
    overview: [
      "Bubble My Tea is a Parisian chain specializing in bubble tea, with two charming locations in the 6th arrondissement.",
      "These shops stand out for their warm atmosphere and kawaii-inspired decor, offering a welcoming setting to enjoy a drink on-site or to go."
    ],
    gallery: [
      { src: "assets/bubble-my-tea/bubble-my-tea-cup-logo.webp", w: 680, h: 410, alt: "Bubble My Tea logo, a lucky cat holding a bubble tea, on a takeaway cup" },
      { src: "assets/bubble-my-tea/bubble-my-tea-shop-sign.webp", w: 680, h: 410, alt: "Shop sign with the Bubble My Tea logo on a facade" },
      { src: "assets/bubble-my-tea/bubble-my-tea-posters.webp", w: 680, h: 410, alt: "Two framed posters with the cat mascot, “welcome!” and “meow!”" },
      { src: "assets/bubble-my-tea/bubble-my-tea-cup-in-hand.webp", w: 680, h: 410, alt: "Hand holding a white Bubble My Tea cup" },
      { src: "assets/bubble-my-tea/bubble-my-tea-loyalty-cards.webp", w: 680, h: 410, alt: "Stacks of Bubble My Tea loyalty cards" },
      { src: "assets/bubble-my-tea/bubble-my-tea-sidewalk-sign.webp", w: 680, h: 410, alt: "Sidewalk A-frame sign with the welcome poster" }
    ]
  },
  {
    slug: "31-days-of-anime-characters",
    title: "31 Days of Anime Characters",
    year: 2022,
    role: "Graphic Designer",
    overview: "A 31-day challenge to practise using Illustrator",
    // { row: [...] } : images côte à côte
    gallery: [
      { src: "assets/31-days-of-anime-characters/anime-01-chisaki-700.webp", srcset: "assets/31-days-of-anime-characters/anime-01-chisaki-700.webp 700w, assets/31-days-of-anime-characters/anime-01-chisaki-1400.webp 1400w", w: 680, h: 410, alt: "Vector illustration of an anime character" },
      { row: [
        { src: "assets/31-days-of-anime-characters/anime-02-mononoke-700.webp", srcset: "assets/31-days-of-anime-characters/anime-02-mononoke-700.webp 700w, assets/31-days-of-anime-characters/anime-02-mononoke-1400.webp 1400w", sizes: "(max-width: 900px) 80vw, 580px", w: 336, h: 320, alt: "Vector illustration of an anime character" },
        { src: "assets/31-days-of-anime-characters/anime-03-tanjiro-700.webp", srcset: "assets/31-days-of-anime-characters/anime-03-tanjiro-700.webp 700w, assets/31-days-of-anime-characters/anime-03-tanjiro-1400.webp 1400w", sizes: "(max-width: 900px) 80vw, 580px", w: 336, h: 320, alt: "Vector illustration of an anime character" }
      ] },
      { src: "assets/31-days-of-anime-characters/anime-04-kirishima-700.webp", srcset: "assets/31-days-of-anime-characters/anime-04-kirishima-700.webp 700w, assets/31-days-of-anime-characters/anime-04-kirishima-1400.webp 1400w", w: 680, h: 410, alt: "Vector illustration of an anime character" },
      { row: [
        { src: "assets/31-days-of-anime-characters/anime-05-izuku-700.webp", srcset: "assets/31-days-of-anime-characters/anime-05-izuku-700.webp 700w, assets/31-days-of-anime-characters/anime-05-izuku-1400.webp 1400w", sizes: "(max-width: 900px) 46vw, 340px", w: 336, h: 200, alt: "Vector illustration of an anime character" },
        { src: "assets/31-days-of-anime-characters/anime-06-chihiro-700.webp", srcset: "assets/31-days-of-anime-characters/anime-06-chihiro-700.webp 700w, assets/31-days-of-anime-characters/anime-06-chihiro-1400.webp 1400w", sizes: "(max-width: 900px) 46vw, 340px", w: 336, h: 200, alt: "Vector illustration of an anime character" }
      ] },
      { row: [
        { src: "assets/31-days-of-anime-characters/anime-07-yoshioka-700.webp", srcset: "assets/31-days-of-anime-characters/anime-07-yoshioka-700.webp 700w, assets/31-days-of-anime-characters/anime-07-yoshioka-1400.webp 1400w", sizes: "(max-width: 900px) 46vw, 340px", w: 336, h: 200, alt: "Vector illustration of an anime character" },
        { src: "assets/31-days-of-anime-characters/anime-08-juzo-700.webp", srcset: "assets/31-days-of-anime-characters/anime-08-juzo-700.webp 700w, assets/31-days-of-anime-characters/anime-08-juzo-1400.webp 1400w", sizes: "(max-width: 900px) 46vw, 340px", w: 336, h: 200, alt: "Vector illustration of an anime character" }
      ] },
      { src: "assets/31-days-of-anime-characters/anime-09-urie-700.webp", srcset: "assets/31-days-of-anime-characters/anime-09-urie-700.webp 700w, assets/31-days-of-anime-characters/anime-09-urie-1400.webp 1400w", w: 680, h: 410, alt: "Vector illustration of an anime character" },
      { row: [
        { src: "assets/31-days-of-anime-characters/anime-10-oikawa-700.webp", srcset: "assets/31-days-of-anime-characters/anime-10-oikawa-700.webp 700w, assets/31-days-of-anime-characters/anime-10-oikawa-1400.webp 1400w", sizes: "(max-width: 900px) 80vw, 580px", w: 336, h: 320, alt: "Vector illustration of an anime character" },
        { src: "assets/31-days-of-anime-characters/anime-11-aizawa-700.webp", srcset: "assets/31-days-of-anime-characters/anime-11-aizawa-700.webp 700w, assets/31-days-of-anime-characters/anime-11-aizawa-1400.webp 1400w", sizes: "(max-width: 900px) 80vw, 580px", w: 336, h: 320, alt: "Vector illustration of an anime character" }
      ] }
    ]
  },
  {
    slug: "31-days-of-low-poly",
    title: "31 Days of Low Poly",
    year: 2022,
    role: "Designer",
    overview: "A 31-day challenge to practise using Blender",
    gallery: [
      { src: "assets/31-days-of-low-poly/lowpoly-01-desk-setup.webp", w: 680, h: 410, alt: "Low poly 3D render of a desk setup with a monitor, speakers and a chair" },
      { row: [
        { src: "assets/31-days-of-low-poly/lowpoly-02-lec-trophy.webp", w: 336, h: 320, alt: "Low poly 3D render of the LEC trophy on a hexagonal pedestal" },
        { src: "assets/31-days-of-low-poly/lowpoly-03-plant.webp", w: 336, h: 320, alt: "Low poly 3D render of a flower in a concrete pot" }
      ] },
      { row: [
        { src: "assets/31-days-of-low-poly/lowpoly-04-sword.webp", w: 336, h: 200, alt: "Low poly 3D render of a sword" },
        { src: "assets/31-days-of-low-poly/lowpoly-05-snowy-village.webp", w: 336, h: 200, alt: "Low poly 3D render of a snowy village street at night" }
      ] },
      { row: [
        { src: "assets/31-days-of-low-poly/lowpoly-06-lighthouse.webp", w: 336, h: 200, alt: "Low poly 3D render of a lighthouse at sea at night" },
        { src: "assets/31-days-of-low-poly/lowpoly-07-fnatic-logo.webp", w: 336, h: 200, alt: "Low poly 3D render of the Fnatic esports team logo" }
      ] }
    ]
  },
  {
    slug: "grave-of-the-fireflies",
    title: "Grave of the Fireflies",
    year: 2021,
    role: "Graphic Designer",
    overview: "The goal was to take an element from one scene and integrate it seamlessly into another, matching light, color, perspective and texture so that it felt like part of the original shot.",
    gallery: [
      { src: "assets/grave-of-the-fireflies/grave-of-the-fireflies-scene.webp", w: 680, h: 410, alt: "Night scene by a river with fireflies, two children standing in the grass" },
      { row: [
        { src: "assets/grave-of-the-fireflies/grave-of-the-fireflies-poster-doorway.webp", w: 336, h: 475, alt: "Poster with Japanese title: two children by a fire, framed by a doorway" },
        { src: "assets/grave-of-the-fireflies/grave-of-the-fireflies-poster-fireflies.webp", w: 336, h: 475, alt: "Poster with Japanese title: two children by a fire, surrounded by fireflies and foliage" }
      ] }
    ]
  },
  {
    slug: "lcs-2020-season-dataviz",
    title: "LCS 2020 Season Dataviz",
    year: 2020,
    role: "UX/UI Designer",
    overview: "This project is a data visualization of the statistics from the League of Legends LCS Summer Split. The goal was to turn a large set of match data into clear, engaging visuals that help fans quickly understand team and player performance over the season.",
    galleryGap: 8,
    gallery: [
      { src: "assets/lcs-2020-season-dataviz/lcs-dataviz-trophy-700.webp", srcset: "assets/lcs-2020-season-dataviz/lcs-dataviz-trophy-700.webp 700w, assets/lcs-2020-season-dataviz/lcs-dataviz-trophy-1360.webp 1360w", w: 680, h: 410, alt: "LCS trophy on a pedestal under stage lights" },
      { src: "assets/lcs-2020-season-dataviz/lcs-dataviz-champions-700.webp", srcset: "assets/lcs-2020-season-dataviz/lcs-dataviz-champions-700.webp 700w, assets/lcs-2020-season-dataviz/lcs-dataviz-champions-1360.webp 1360w", w: 680, h: 416, alt: "Champions screen: most picked, supports picked and most banned champions" },
      { src: "assets/lcs-2020-season-dataviz/lcs-dataviz-overview-700.webp", srcset: "assets/lcs-2020-season-dataviz/lcs-dataviz-overview-700.webp 700w, assets/lcs-2020-season-dataviz/lcs-dataviz-overview-1360.webp 1360w", w: 680, h: 416, alt: "Season 2020 overview: top KDA, most picked champions, player of the series and latest result" },
      { src: "assets/lcs-2020-season-dataviz/lcs-dataviz-roster-700.webp", srcset: "assets/lcs-2020-season-dataviz/lcs-dataviz-roster-700.webp 700w, assets/lcs-2020-season-dataviz/lcs-dataviz-roster-1360.webp 1360w", w: 680, h: 416, alt: "Team SoloMid roster page with the six players" },
      { src: "assets/lcs-2020-season-dataviz/lcs-dataviz-results-700.webp", srcset: "assets/lcs-2020-season-dataviz/lcs-dataviz-results-700.webp 700w, assets/lcs-2020-season-dataviz/lcs-dataviz-results-1360.webp 1360w", w: 680, h: 416, alt: "Summer playoffs results screen with match scores" }
    ]
  },
  {
    slug: "plume",
    title: "Plume",
    year: 2020,
    role: "Designer",
    // "\n" = simple retour à la ligne, sans espace entre paragraphes
    overview: "A newspaper that talks about music. How they influence our world through their music? Do they play other roles?\nMy group and I are organized into several teams to successfully complete this project.",
    gallery: [
      { src: "assets/plume/cover.webp", w: 680, h: 410, alt: "Cover of Plume magazine, a music magazine with a lilac cover" },
      { row: [
        { src: "assets/plume/contents.webp", w: 336, h: 360, alt: "Open magazine showing the table of contents and the editorial" },
        { src: "assets/plume/spread.webp", w: 336, h: 360, alt: "Magazine spread about K-pop with a concert photo" }
      ] },
      { src: "assets/plume/overview.webp", w: 680, h: 410, alt: "Several open copies of Plume showing different spreads" }
    ]
  }
];

/* =========================================================
   RENDU
   ========================================================= */

const panel = document.getElementById("panel");
const content = document.getElementById("content");
const navLinks = document.querySelectorAll("[data-nav]");

/* URL propres (/projects/slug) sur le site en ligne ; ancres (#slug) dans l'aperçu */
const PRETTY = /(^|\.)andychea\.com$|\.github\.io$|^localhost$|^127\.0\.0\.1$/.test(location.hostname);
const SECTIONS = ["about", "projects", "sides"];
const sectionOf = slug => sides.some(p => p.slug === slug) ? "sides" : "projects";
const urlFor = key => !PRETTY ? `#${key}` : SECTIONS.includes(key) ? `/${key}` : `/${sectionOf(key)}/${key}`;
function currentKey() {
  const raw = location.hash.length > 1 || !PRETTY ? location.hash.replace(/^#\/?/, "") : location.pathname.replace(/index\.html$/, "");
  const parts = raw.split("/").filter(Boolean);
  return parts[parts.length - 1] || "projects";
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const listHTML = (section, label, items, activeSlug) => `
  <h2 class="label">${label}</h2>
  <ul class="list">
    ${items.map(p => `
      <li>
        <a href="${urlFor(p.slug)}" class="${p.slug === activeSlug ? "is-active" : ""}">${esc(p.title)}</a>
        <span>${p.year}</span>
      </li>`).join("")}
  </ul>`;

const aboutHTML = () => `
  <h2 class="label">About</h2>
  <div class="about__intro">${about.intro.map(t => `<p>${esc(t)}</p>`).join("")}</div>
  <h2 class="label">Experiences</h2>
  <ul class="xp">
    ${about.experiences.map(e => `<li><span>${esc(e.name)}</span><span>${esc(e.dates)}</span></li>`).join("")}
  </ul>`;

/* Chargement rapide des images :
   - aperçu flou instantané (LQIP) affiché en fond le temps que l'image arrive
   - les 3 premières images d'une page se chargent tout de suite, les autres à l'approche du scroll */
let imgIndex = 0;
const EAGER_COUNT = 3;

function imgHTML(img, cls = "", eager = false) {
  if (!img.src) {
    return `<div class="ph${cls ? " " + cls : ""}" style="aspect-ratio:${img.w}/${img.h}" role="img" aria-label="${esc(img.alt || "")}">Image à venir</div>`;
  }
  const first = eager || imgIndex++ < EAGER_COUNT;
  // pas d'aperçu pour les PNG (fonds transparents : il resterait visible derrière)
  const lqip = (!/\.png$/i.test(img.src) && typeof LQIP !== "undefined" && LQIP[img.src]) || "";
  const bg = lqip ? `;background:url(${lqip}) center/cover no-repeat` : "";
  // aspect-ratio : le cadre garde les proportions prévues, l'image est recadrée si besoin
  return `<img${cls ? ` class="${cls}"` : ""} src="${esc(img.src)}" width="${img.w}" height="${img.h}" style="aspect-ratio:${img.w}/${img.h}${bg}"${img.srcset ? ` srcset="${esc(img.srcset)}" sizes="${img.sizes || "(max-width: 900px) 92vw, 680px"}"` : ""} alt="${esc(img.alt || "")}" ${first ? `loading="eager"${eager ? ' fetchpriority="high"' : ""}` : 'loading="lazy"'} decoding="async">`;
}

/* Précharge les premières images d'un projet (survol du lien, ou en tâche de fond) */
const preloaded = new Set();
function firstImages(p, n = EAGER_COUNT) {
  const out = [];
  const add = i => { if (i && i.src && out.length < n) out.push(i.src); };
  add(p.cover);
  (p.sections || []).forEach(s => { add(s.image); (s.parts || []).forEach(pt => { add(pt.image); add(pt.shot); (pt.compare || []).forEach(add); }); });
  (p.gallery || []).forEach(g => (g.row ? g.row.forEach(add) : add(g)));
  return out;
}
function preloadProject(slug) {
  const p = [...projects, ...sides].find(x => x.slug === slug);
  if (!p) return;
  firstImages(p).forEach(src => {
    if (preloaded.has(src)) return;
    preloaded.add(src);
    const im = new Image(); im.decoding = "async"; im.src = src;
  });
}

// Vidéo en boucle : sans son, lecture auto, sans contrôles (comme une image animée)
const videoHTML = v => `<video src="${esc(v.video)}" poster="${esc(v.poster || "")}" width="${v.w}" height="${v.h}" style="aspect-ratio:${v.w}/${v.h}" muted loop playsinline preload="metadata" aria-label="${esc(v.alt || "")}"></video>`;
const shotHTML = it => `<div class="shot${it.video || it.pad ? " shot--fit" : ""}" style="background:${esc(it.bg)}">${it.video ? videoHTML(it) : imgHTML(it)}</div>`;

// Capture d'écran : coins arrondis + ombre, sans barre de navigateur
const browserHTML = img => `<div class="browser-frame">${imgHTML(img)}</div>`;

// Éléments d'une section : sous-titre + texte, avant/après, capture sur aplat
function partHTML(part) {
  if (part.compare) {
    return `<div class="compare">${part.compare.map(c => `
          <figure>${c.frame ? browserHTML(c) : imgHTML(c, "browser")}<figcaption>${esc(c.caption)}</figcaption></figure>`).join("")}
        </div>`;
  }
  if (part.shot) return shotHTML(part.shot);
  if (part.image) return imgHTML(part.image);
  return `<div class="sub">
          <h3 class="label">${esc(part.label)}</h3>
          <div class="lines">${part.lines.map(t => `<p>${esc(t)}</p>`).join("")}</div>
        </div>`;
}

function sectionHTML(sec) {
  const text = (sec.text || []).map(t => `<p>${esc(t)}</p>`).join("");
  return `
      <section class="block">
        ${sec.title ? `<h2 class="label">${esc(sec.title)}</h2>` : ""}
        ${text ? `<div class="block__text">${text}</div>` : ""}
        ${sec.image ? imgHTML(sec.image, "block__img") : ""}
        ${(sec.parts || []).map(partHTML).join("")}
      </section>`;
}

function galleryHTML(items, gap) {
  return `
      <div class="gallery"${gap ? ` style="--gap:${gap}px"` : ""}>
        ${items.map(it => it.row
          ? `<div class="row">${it.row.map(r => imgHTML(r, "photo")).join("")}</div>`
          : it.bg ? shotHTML(it) : it.video ? videoHTML(it) : imgHTML(it, "photo")).join("")}
      </div>`;
}

function projectHTML(p) {
  imgIndex = 0;
  // Projet sans contenu : simple message centré
  if (!p.overview) return `<div class="soon">Coming soon</div>`;

  return `
    <article class="project">
      <div class="project__head">
        <div><h2 class="label">Overview</h2>${[].concat(p.overview).map(t => `<p>${esc(t)}</p>`).join("")}</div>
        <div><h2 class="label">Role</h2><p class="role-text">${esc(p.role || "")}</p></div>
      </div>
      ${p.cover ? imgHTML(p.cover, "cover", true) : ""}
      ${(p.sections || []).map(sectionHTML).join("")}
      ${p.gallery ? galleryHTML(p.gallery, p.galleryGap) : ""}
    </article>`;
}

/* =========================================================
   ROUTAGE  (#about, #projects, #sides, #<slug-du-projet>)
   Des ancres simples, compatibles avec l'aperçu en ligne.
   La version Astro aura de vraies URL (/projects/slug).
   ========================================================= */

const SITE = "Andy Chea — Product Designer";

function route() {
  // Accepte aussi les anciens liens du type #slug ou #/projects/slug
  const key = currentKey();
  if (PRETTY && location.hash.length > 1) history.replaceState(null, "", urlFor(key));
  let current = ["about", "projects", "sides"].includes(key) ? key : null;
  let slug = null;
  if (!current) {
    slug = key;
    current = sides.some(p => p.slug === key) ? "sides" : "projects";
  }

  navLinks.forEach(a => a.classList.toggle("is-active", a.dataset.nav === current));

  panel.classList.toggle("is-about", current === "about");

  let title = SITE;
  let item = null;

  if (current === "about") {
    panel.innerHTML = aboutHTML();
    title = `About — ${SITE}`;
  } else {
    const items = current === "projects" ? projects : sides;
    item = items.find(p => p.slug === slug) || null;
    panel.innerHTML = listHTML(current, current === "projects" ? "Projects" : "Sides", items, item?.slug);
    if (item) title = `${item.title} — Andy Chea, Product Designer`;
    else if (current === "sides") title = `Sides — ${SITE}`;
  }

  content.innerHTML = item ? projectHTML(item) : "";
  if (item) { window.scrollTo({ top: 0 }); heavyScroll.reset(); reveal(content); loadRest(content); setupVideos(content); }
  document.title = title;
}

/* =========================================================
   SCROLL "LOURD" (molette / trackpad, desktop uniquement)
   La page suit la molette avec du retard et de l'inertie.
   EASE : plus petit = plus lourd (0.06 très lourd, 0.15 léger).
   Désactivé au tactile et si "réduire les animations" est actif.
   ========================================================= */
const heavyScroll = (() => {
  const EASE = 0.05;
  let target = window.scrollY, current = target, running = false;
  const max = () => document.documentElement.scrollHeight - innerHeight;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;

  function tick() {
    current += (target - current) * EASE;
    if (Math.abs(target - current) < 0.5) { current = target; running = false; }
    window.scrollTo(0, current);
    if (running) requestAnimationFrame(tick);
  }

  if (!reduce && fine) {
    addEventListener("wheel", e => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;  // zoom, défilement horizontal
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
      if (!running) current = window.scrollY;
      target = Math.max(0, Math.min(max(), target + e.deltaY * unit));
      if (!running) { running = true; requestAnimationFrame(tick); }
    }, { passive: false });
    // Clavier, barre de défilement… : on se recale sur la position réelle
    addEventListener("scroll", () => { if (!running) target = current = window.scrollY; }, { passive: true });
  }
  return { reset() { running = false; target = current = window.scrollY; } };
})();

/* =========================================================
   APPARITION AU SCROLL
   Chaque visuel apparaît en fondu, avec une légère montée,
   quand il entre à l'écran. Deux images côte à côte : la
   seconde arrive un peu après. Désactivé si "réduire les
   animations" est actif.
   ========================================================= */
const REVEAL = ".cover, .block__img, .photo, .shot, .compare figure, .ph, .gallery > video";
const revealIO = "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches
  ? new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      revealIO.unobserve(e.target);
      // On attend que l'image soit arrivée (max 1,5 s) : elle apparaît directement nette
      const img = e.target.tagName === "IMG" ? e.target : e.target.querySelector("img");
      const show = () => e.target.classList.add("is-in");
      if (!img || img.complete) return show();
      img.addEventListener("load", show, { once: true });
      img.addEventListener("error", show, { once: true });
      setTimeout(show, 1500);
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
  : null;

/* Les images d'un projet sont légères : une fois les premières arrivées,
   on charge tout le reste sans attendre le scroll (plus de flou en scroll rapide) */
function loadRest(root) {
  const idle = window.requestIdleCallback || (cb => setTimeout(cb, 300));
  idle(() => root.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = "eager"; }), { timeout: 800 });
}

/* Les vidéos jouent quand elles sont à l'écran, se mettent en pause sinon.
   "Réduire les animations" actif : pas de lecture auto, contrôles affichés. */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const videoIO = "IntersectionObserver" in window ? new IntersectionObserver(entries => entries.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause();
}), { threshold: 0.25 }) : null;
function setupVideos(root) {
  root.querySelectorAll("video").forEach(v => {
    v.muted = true;                       // indispensable pour la lecture auto
    if (reduceMotion) { v.controls = true; return; }
    if (videoIO) videoIO.observe(v); else v.autoplay = true;
  });
}

function reveal(root) {
  if (!revealIO) return;
  root.querySelectorAll(REVEAL).forEach(el => {
    if (el.closest(".shot") && el !== el.closest(".shot")) return;   // capture sur aplat : on anime l'aplat
    const sib = el.parentElement.classList.contains("row") || el.closest(".compare");
    el.classList.add("reveal");
    if (sib && el.previousElementSibling) el.style.transitionDelay = ".12s";
    revealIO.observe(el);
  });
}

navLinks.forEach(a => { a.href = urlFor(a.dataset.nav); });
document.querySelectorAll(".name").forEach(a => { a.href = urlFor("projects"); });

if (PRETTY) {
  // Navigation sans rechargement : on intercepte les liens internes
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href^='/']");
    if (!a || a.target || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (a.getAttribute("href") !== location.pathname) history.pushState(null, "", a.getAttribute("href"));
    route();
  });
  window.addEventListener("popstate", route);
}
window.addEventListener("hashchange", route);
route();

// Image arrivée : on retire l'aperçu flou de son fond
document.addEventListener("load", e => { if (e.target.tagName === "IMG") e.target.style.background = "none"; }, true);

// Survol (desktop) ou toucher (mobile) d'un lien : on précharge le projet
const warm = e => { const a = e.target.closest && e.target.closest("a[href^='#'], a[href^='/']"); if (a) preloadProject(a.getAttribute("href").split(/[#/]/).filter(Boolean).pop()); };
document.addEventListener("pointerover", warm, { passive: true });
document.addEventListener("touchstart", warm, { passive: true });
// Une fois la page chargée et au calme : on précharge la première image de chaque projet
addEventListener("load", () => {
  const idle = window.requestIdleCallback || (cb => setTimeout(cb, 1500));
  idle(() => [...projects, ...sides].forEach(p => firstImages(p, 1).forEach(src => { if (!preloaded.has(src)) { preloaded.add(src); new Image().src = src; } })));
});
