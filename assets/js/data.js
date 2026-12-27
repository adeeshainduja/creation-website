/* ==========================================================================
   MALI CREATION (PVT) LTD — Centralized Reusable Asset, Project & Service Data
   Update image paths here whenever new enhanced batches arrive.
   ========================================================================== */

window.MALI_DATA = {
  company: {
    name: "Mali Creation (Pvt) Ltd",
    shortName: "Mali Creation",
    established: "2024",
    tagline: "Your Vision. Our Creation.",
    address: "Egodawatta Road, Gangodawila, Nugegoda, Sri Lanka",
    addressShort: "Egodawatta Road, Gangodawila, Nugegoda",
    phoneDisplay: "072 635 8976",
    whatsappDisplay: "+94 72 635 8976",
    whatsappNumber: "94726358976",
    whatsappUrl: "https://wa.me/94726358976",
    email: "malicreation@gmail.com",
    facebookUrl: "https://web.facebook.com/malicreation780/",
    coverage: "Islandwide Sri Lanka",
    profilePdf: "assets/docs/Mali-Creation-Company-Profile.pdf"
  },

  /* Hero Slides — crisp full-bleed enhanced & verified photography + responsive mobile crops */
  heroSlides: [
    {
      kicker: "Established 2024 • Islandwide Sri Lanka",
      headlineLines: ["Making Brands", "Impossible to Ignore."],
      description: "Creative advertising and branding solutions crafted for businesses across Sri Lanka.",
      image: "assets/images/enhanced/fotora-studio-wood-slat-wall-sign.webp",
      mobileImage: "assets/images/generated/mobile/hero-01-mobile.webp",
      alt: "FOTORA Studio custom 3D wall signage mounted on vertical timber slats",
      primaryCta: { label: "Explore Our Work", href: "portfolio.html" },
      secondaryCta: { label: "Request a Quote", href: "quote.html" },
      projectRef: "fotora-studio"
    },
    {
      kicker: "Illuminated Signage & 3D Fabrication",
      headlineLines: ["Signage That", "Stands Out."],
      description: "Custom illuminated signage and architectural branding built with precision.",
      image: "assets/images/enhanced/hope-storefront-3d-signboard.webp",
      mobileImage: "assets/images/generated/mobile/hero-02-mobile.webp",
      alt: "HOPE Delkanda illuminated 3D storefront fascia signboard",
      primaryCta: { label: "Explore Our Work", href: "portfolio.html#signage-light-boards" },
      secondaryCta: { label: "Request a Quote", href: "quote.html" },
      projectRef: "hope-delkanda"
    },
    {
      kicker: "Exhibitions & Branded Environments",
      headlineLines: ["Spaces That", "Tell Your Story."],
      description: "Creative exhibition stands and branded environments designed to connect with your audience.",
      image: "assets/images/enhanced/zydus-nu-d3-globac-exhibition-stall.webp",
      mobileImage: "assets/images/generated/mobile/hero-03-mobile.webp",
      alt: "Zydus Healthcare custom corporate exhibition booth with halo-lit branding",
      primaryCta: { label: "Explore Our Work", href: "portfolio.html#exhibition-stands" },
      secondaryCta: { label: "Request a Quote", href: "quote.html" },
      projectRef: "zydus-healthcare"
    },
    {
      kicker: "Corporate Events & Activations",
      headlineLines: ["Creating Memorable", "Experiences."],
      description: "Corporate events, product launches and brand activations brought to life.",
      image: "assets/images/gallery/checkmate-2026-mall-event-stage.webp",
      mobileImage: "assets/images/generated/mobile/hero-04-mobile.webp",
      alt: "Checkmate 2026 Blitz Fiesta large-scale mall event stage setup",
      primaryCta: { label: "Explore Our Work", href: "portfolio.html#event-branding" },
      secondaryCta: { label: "Request a Quote", href: "quote.html" },
      projectRef: "checkmate-2026-event"
    },
    {
      kicker: "Medical Conferences & Trade Shows",
      headlineLines: ["Built to Perform", "On Any Stage."],
      description: "End-to-end design, workshop fabrication and islandwide on-site installation.",
      image: "assets/images/enhanced/abbott-exhibition-stall.webp",
      mobileImage: "assets/images/generated/mobile/hero-05-mobile.webp",
      alt: "Abbott corporate exhibition stall featuring custom backlit displays",
      primaryCta: { label: "Explore Our Work", href: "portfolio.html#exhibition-stands" },
      secondaryCta: { label: "Request a Quote", href: "quote.html" },
      projectRef: "abbott-exhibition"
    }
  ],

  /* Portfolio Categories (matching exact ColorMix-inspired jump cards + filters) */
  categories: [
    {
      id: "corporate-branding",
      name: "Corporate Branding",
      icon: "building-2",
      accent: false,
      description: "Cohesive brand identity environments, reception feature walls and illuminated corporate signage."
    },
    {
      id: "indoor-branding",
      name: "Indoor Branding",
      icon: "lamp-wall-down",
      accent: false,
      description: "Architectural interior feature walls, boutique halo signage and refined retail environments."
    },
    {
      id: "outdoor-branding",
      name: "Outdoor Branding",
      icon: "map-pin",
      accent: true,
      description: "High-visibility pylon signs, monument structures, dealer fascia boards and kiosk exteriors."
    },
    {
      id: "signage-light-boards",
      name: "Signage & Light Boards",
      icon: "sun",
      accent: false,
      description: "Custom-shaped LED light boxes, circular halo signs and precision 3D acrylic storefront boards."
    },
    {
      id: "exhibition-stands",
      name: "Exhibition Stands",
      icon: "layout-grid",
      accent: true,
      description: "Custom-built conference booths, modular mall partitions and 3D exhibition stall concepts."
    },
    {
      id: "event-branding",
      name: "Event Branding",
      icon: "sparkles",
      accent: true,
      description: "Custom stage fabrication, branded backdrops, milestone celebrations and mall activation stages."
    },
    {
      id: "brand-activations",
      name: "Brand Activations",
      icon: "megaphone",
      accent: false,
      description: "High-traffic cinema standees, retail display counters and experiential promotional setups."
    },
    {
      id: "seasonal-decorations",
      name: "Seasonal Decorations",
      icon: "palette",
      accent: false,
      description: "Hand-crafted Sinhala & Tamil New Year (Avurudu) backdrops, entrance arches and cultural themes."
    },
    {
      id: "custom-fabrication",
      name: "Custom Fabrication",
      icon: "hammer",
      accent: true,
      description: "Bespoke wooden slat structures, 3D sculpted displays and precision steel-and-cladding builds."
    }
  ],

  /* 10 Individual Services (matching prompt Section 14) */
  services: [
    {
      slug: "corporate-branding",
      num: "01",
      title: "Corporate Branding",
      shortDesc: "Complete office environments, reception feature walls and unified brand signage built for lasting corporate presence.",
      heroImage: "assets/images/enhanced/sanofi-backlit-channel-letter-sign.webp",
      thumb: "assets/images/thumbnails/sanofi-backlit-channel-letter-sign-800w.webp",
      categoryId: "corporate-branding",
      capabilities: [
        "Reception feature walls & backlit marble panels",
        "Office wayfinding & interior 3D logo signs",
        "Corporate facade & glass frosting graphics",
        "Brand guideline-compliant color matching",
        "In-house production & neat on-site mounting",
        "Islandwide corporate branch rollouts"
      ],
      applications: ["Corporate Headquarters", "Healthcare & Clinics", "Banks & Offices", "Educational Institutions"],
      relatedProjects: ["sanofi-sign", "feeding-3d-sign", "carewells-healthcare", "fotora-studio"]
    },
    {
      slug: "sign-boards-led-light-boxes",
      num: "02",
      title: "Sign Boards and LED Light Boxes",
      shortDesc: "High-brightness LED light boxes, circular halo signs, storefront fascia boards and roadside illuminated displays.",
      heroImage: "assets/images/enhanced/camera-tek-red-halo-light-box.webp",
      thumb: "assets/images/thumbnails/camera-tek-red-halo-light-box-800w.webp",
      categoryId: "signage-light-boards",
      capabilities: [
        "Custom-contour acrylic LED light boxes",
        "Circular & geometric halo-lit wall signs",
        "Front-lit & backlit ACP storefront boards",
        "Weather-resistant outdoor flex & LED framing",
        "Energy-efficient uniform LED illumination",
        "Safe elevated steel mounting structures"
      ],
      applications: ["Retail Stores", "Boutiques & Cafes", "Electronics Shops", "Roadside Businesses"],
      relatedProjects: ["camera-tek", "lemonade-halo-sign", "hope-delkanda", "adora-clothing-store"]
    },
    {
      slug: "3d-acrylic-metal-letters",
      num: "03",
      title: "3D Acrylic and Metal Letters",
      shortDesc: "Precision laser-cut 3D channel letters, brushed gold finishes and backlit halo lettering mounted on custom backdrops.",
      heroImage: "assets/images/enhanced/fotora-studio-wood-slat-wall-sign.webp",
      thumb: "assets/images/thumbnails/fotora-studio-wood-slat-wall-sign-800w.webp",
      categoryId: "indoor-branding",
      capabilities: [
        "Matte-black & metallic gold 3D acrylic lettering",
        "Warm-white & cool-white LED halo backlighting",
        "Vertical wood-slat & fluted panel backdrops",
        "Custom monogram emblems & shield crests",
        "Exterior weatherproof channel letter builds",
        "Clean concealed wiring & mounting hardware"
      ],
      applications: ["Studios & Agencies", "Salons & Showrooms", "Hotel Lobbies", "Retail Fascia Boards"],
      relatedProjects: ["fotora-studio", "adora-clothing-store", "feeding-3d-sign", "mashi-bridal"]
    },
    {
      slug: "outdoor-advertising",
      num: "04",
      title: "Outdoor Advertising",
      shortDesc: "Heavy-duty LED pylon signs, estate monument structures, dealer fascia boards and complete outdoor kiosk branding.",
      heroImage: "assets/images/enhanced/tesco-auto-care-pylon-sign.webp",
      thumb: "assets/images/thumbnails/tesco-auto-care-pylon-sign-800w.webp",
      categoryId: "outdoor-branding",
      capabilities: [
        "Reinforced steel & cladding LED pylon signs",
        "Concrete-finish architectural monument signage",
        "Vertical illuminated roadside signboards",
        "Large-format outdoor dealer signage",
        "Weather-resistant vinyl & UV-protected prints",
        "Islandwide logistics & field installation"
      ],
      applications: ["Auto Care Centers", "Factories & Estates", "Dealer Networks", "Outdoor Food Kiosks"],
      relatedProjects: ["tesco-auto-care", "marcoop-tea-factory", "falcon-tours", "i-roof-kurunegala"]
    },
    {
      slug: "exhibition-stands",
      num: "05",
      title: "Exhibition Stands",
      shortDesc: "Custom L-shaped conference booths, backlit reception counters, modular partitions and 3D exhibition stall concepts.",
      heroImage: "assets/images/enhanced/zydus-nu-d3-globac-exhibition-stall.webp",
      thumb: "assets/images/thumbnails/zydus-nu-d3-globac-exhibition-stall-800w.webp",
      categoryId: "exhibition-stands",
      capabilities: [
        "3D concept visualization & floor planning",
        "Custom carpentry & aluminum booth builds",
        "Halo-lit brand walls & display screen integration",
        "Branded reception counters & product shelving",
        "Recessed spotlighting & carpeted platforms",
        "On-time venue setup & dismantling"
      ],
      applications: ["Medical Conferences", "Trade Exhibitions", "Mall Expos", "Corporate Summits"],
      relatedProjects: ["zydus-healthcare", "abbott-exhibition", "mall-art-exhibition", "milan-group-india"]
    },
    {
      slug: "corporate-events",
      num: "06",
      title: "Corporate Events",
      shortDesc: "Impactful stage backdrops, anniversary setups, lighting frames and complete event venue production.",
      heroImage: "assets/images/gallery/checkmate-2026-mall-event-stage.webp",
      thumb: "assets/images/gallery/checkmate-2026-mall-event-stage-800w.webp",
      categoryId: "event-branding",
      capabilities: [
        "Custom stage backdrop fabrication",
        "Elevated platform & carpet finishing",
        "Branded podiums & photo-op zones",
        "Ambient & accent event lighting",
        "Mall & indoor venue compliance",
        "Dedicated on-site production crews"
      ],
      applications: ["Annual General Meetings", "Award Nights", "University Milestones", "Mall Tournaments"],
      relatedProjects: ["checkmate-2026-event", "criminology-30th-anniversary", "milestone-50th-celebration"]
    },
    {
      slug: "product-launches",
      num: "07",
      title: "Product Launches",
      shortDesc: "High-impact launch displays, retail demonstration counters and eye-catching promotional structures.",
      heroImage: "assets/images/enhanced/tecno-retail-display-counter.webp",
      thumb: "assets/images/thumbnails/tecno-retail-display-counter-800w.webp",
      categoryId: "brand-activations",
      capabilities: [
        "Custom branded product display counters",
        "Die-cut 3D multi-layered launch standees",
        "True-color large-format digital print panels",
        "Interactive showroom launch corners",
        "Matte anti-glare lamination finishes",
        "Fast turnaround for launch schedules"
      ],
      applications: ["Mobile & Tech Launches", "Cinema Promotions", "FMCG Releases", "Showroom Reveals"],
      relatedProjects: ["tecno-retail-counter", "avatar-fire-and-ash", "abbott-exhibition"]
    },
    {
      slug: "brand-activations",
      num: "08",
      title: "Brand Activations",
      shortDesc: "Full-scale outdoor kiosks, cinema lobbies and interactive mall setups built to attract high foot traffic.",
      heroImage: "assets/images/enhanced/happy-corn-outdoor-kiosk-side.webp",
      thumb: "assets/images/thumbnails/happy-corn-outdoor-kiosk-side-800w.webp",
      categoryId: "brand-activations",
      capabilities: [
        "360-degree branded outdoor kiosks",
        "Illuminated menu lightboxes & fascia wraps",
        "3D oversized product toppers & cutouts",
        "Mall atrium exhibition setups",
        "Durable weatherproof outdoor graphics",
        "Islandwide multi-location deployment"
      ],
      applications: ["Food & Beverage Kiosks", "Shopping Malls", "Cinema Lobbies", "Roadshows"],
      relatedProjects: ["happy-corn", "avatar-fire-and-ash", "tecno-retail-counter", "checkmate-2026-event"]
    },
    {
      slug: "seasonal-decorations",
      num: "09",
      title: "Seasonal Decorations",
      shortDesc: "Authentic Sinhala & Tamil New Year (Avurudu) backdrops, hand-painted cultural motifs and festive entrance arches.",
      heroImage: "assets/images/gallery/traditional-avurudu-backdrop.webp",
      thumb: "assets/images/gallery/traditional-avurudu-backdrop-800w.webp",
      categoryId: "seasonal-decorations",
      capabilities: [
        "Custom hand-painted Avurudu backdrops",
        "Decorative entrance arches & cutout pillars",
        "Corporate-branded Soorya Mangalyaya stages",
        "Traditional motifs (Sun, Lotus, Oil Lamp, Liyawela)",
        "Private celebration & themed balloon styling",
        "On-site setup & timely post-event removal"
      ],
      applications: ["Avurudu Celebrations", "Corporate Galas", "Community Festivals", "Milestone Parties"],
      relatedProjects: ["traditional-avurudu", "soorya-mangalyaya-2026", "intervest-avurudu-2024", "milestone-50th-celebration"]
    },
    {
      slug: "custom-fabrication",
      num: "10",
      title: "Custom Fabrication",
      shortDesc: "One-off wooden slat displays, steel monument bases, 3D sculpted props and bespoke exhibition partitions.",
      heroImage: "assets/images/enhanced/mall-wooden-slat-exhibition-setup.webp",
      thumb: "assets/images/thumbnails/mall-wooden-slat-exhibition-setup-800w.webp",
      categoryId: "custom-fabrication",
      capabilities: [
        "Modular wooden slat exhibition structures",
        "Architectural gallery partition walls",
        "Reinforced steel & cladding signage frames",
        "Multi-layered contour-cut 3D standees",
        "Custom retail counters & display fixtures",
        "End-to-end workshop engineering in Nugegoda"
      ],
      applications: ["Art Exhibitions", "Mall Installations", "Industrial Monuments", "Specialty Retail"],
      relatedProjects: ["mall-wooden-slat-setup", "mall-art-exhibition", "marcoop-tea-factory", "avatar-fire-and-ash"]
    }
  ],

  /* Verified Projects & Clearly Labeled Concept Designs */
  projects: [
    {
      id: "fotora-studio",
      title: "FOTORA Studio",
      category: "Indoor Branding",
      categoryId: "indoor-branding",
      client: "FOTORA Studio",
      location: "Sri Lanka",
      featured: true,
      isConcept: false,
      description: "Custom matte-black 3D acrylic logo emblem and raised studio lettering mounted over a warm vertical wood-slat feature wall.",
      scope: [
        "Precision laser-cut 3D monogram emblem",
        "Raised matte-black studio wordmark",
        "Vertical timber-slat feature wall installation",
        "Clean concealed pin-mounting for studio lighting"
      ],
      materials: ["Laser-cut Matte Black Acrylic", "Vertical Wood-Slat Paneling", "Concealed Mounting Studs"],
      services: ["3D Acrylic and Metal Letters", "Indoor Branding"],
      thumbnail: "assets/images/thumbnails/fotora-studio-wood-slat-wall-sign-800w.webp",
      coverImage: "assets/images/enhanced/fotora-studio-wood-slat-wall-sign.webp",
      gallery: [
        { src: "assets/images/enhanced/fotora-studio-wood-slat-wall-sign.webp", caption: "FOTORA Studio — 3D matte-black signage on vertical wood-slat backdrop" }
      ]
    },
    {
      id: "tesco-auto-care",
      title: "Tesco Auto Care",
      category: "Outdoor Branding",
      categoryId: "outdoor-branding",
      client: "Tesco Auto Care",
      location: "Sri Lanka",
      featured: true,
      isConcept: false,
      description: "Heavy-duty roadside LED pylon sign engineered for maximum day-and-night visibility with blue LED edge lighting and illuminated service panels.",
      scope: [
        "Custom steel & matte-black cladding pylon structure",
        "Illuminated 3D Tesco Auto Care header logo",
        "Vibrant blue LED edge strip lighting",
        "Backlit service menu panels (Full Service, Body Wash, Detailing, Running Repairs, Auto A/C, Ceramic Coating)",
        "Reinforced concrete base mounting"
      ],
      materials: ["Heavy-Duty Steel Frame", "Matte-Black ACP Cladding", "Internal LED Modules", "Blue LED Edge Strips", "Translucent Acrylic Service Panels"],
      services: ["Outdoor Advertising", "Sign Boards and LED Light Boxes"],
      thumbnail: "assets/images/thumbnails/tesco-auto-care-pylon-sign-800w.webp",
      coverImage: "assets/images/enhanced/tesco-auto-care-pylon-sign.webp",
      gallery: [
        { src: "assets/images/enhanced/tesco-auto-care-pylon-sign.webp", caption: "Tesco Auto Care — Illuminated roadside 3D LED pylon sign" }
      ]
    },
    {
      id: "hope-delkanda",
      title: "HOPE Delkanda",
      category: "Signage & Light Boards",
      categoryId: "signage-light-boards",
      client: "HOPE",
      location: "Delkanda, Sri Lanka",
      featured: true,
      isConcept: false,
      description: "Bold gloss-black exterior storefront fascia signboard featuring crisp white interconnected 3D channel lettering and matching window branding.",
      scope: [
        "Gloss-black ACP/acrylic fascia backing board",
        "Custom-connected raised 3D white channel letters",
        "Crisp white perimeter border trim",
        "Coordinated storefront window vinyl branding"
      ],
      materials: ["Gloss Black ACP", "3D White Acrylic Channel Letters", "Storefront Window Vinyl"],
      services: ["Sign Boards and LED Light Boxes", "3D Acrylic and Metal Letters"],
      thumbnail: "assets/images/thumbnails/hope-storefront-3d-signboard-800w.webp",
      coverImage: "assets/images/enhanced/hope-storefront-3d-signboard.webp",
      gallery: [
        { src: "assets/images/enhanced/hope-storefront-3d-signboard.webp", caption: "HOPE Delkanda — Gloss-black 3D storefront fascia signboard" }
      ]
    },
    {
      id: "zydus-healthcare",
      title: "Zydus Healthcare — NU-D3 & Globac",
      category: "Exhibition Stands",
      categoryId: "exhibition-stands",
      client: "Zydus Healthcare",
      location: "Medical Conference, Sri Lanka",
      featured: true,
      isConcept: false,
      description: "Sleek L-shaped corporate medical conference booth celebrating '40 Years of Care for the Nation' with halo-lit 3D product logos and backlit counter.",
      scope: [
        "L-shaped gradient blue-and-magenta feature wall",
        "Halo-lit 3D NU-D3 and Globac product logo branding",
        "Custom backlit branded reception counter with bar stools",
        "Recessed ceiling spotlights & integrated wall display screen",
        "Blue carpeted exhibition platform"
      ],
      materials: ["Custom Timber & Cladding Structure", "Halo-Lit 3D Acrylic", "LED Spotlight Rig", "Display Carpet"],
      services: ["Exhibition Stands", "Corporate Events"],
      thumbnail: "assets/images/thumbnails/zydus-nu-d3-globac-exhibition-stall-800w.webp",
      coverImage: "assets/images/enhanced/zydus-nu-d3-globac-exhibition-stall.webp",
      gallery: [
        { src: "assets/images/enhanced/zydus-nu-d3-globac-exhibition-stall.webp", caption: "Zydus Healthcare — L-shaped medical conference booth with halo-lit branding" }
      ]
    },
    {
      id: "abbott-exhibition",
      title: "Abbott Exhibition Stall",
      category: "Exhibition Stands",
      categoryId: "exhibition-stands",
      client: "Abbott",
      location: "Sri Lanka",
      featured: true,
      isConcept: false,
      description: "Modern corporate exhibition stall engineered with illuminated brand headers, backlit product graphics, meeting stools and literature stand.",
      scope: [
        "Custom curved header fascia with backlit Abbott logo",
        "Illuminated vertical product showcase lightboxes",
        "Branded reception desk with consultation seating",
        "Brochure rack and overhead track lighting"
      ],
      materials: ["Modular Timber & ACP Finish", "Backlit Fabric & Acrylic Graphics", "LED Spotlights"],
      services: ["Exhibition Stands", "Corporate Events"],
      thumbnail: "assets/images/thumbnails/abbott-exhibition-stall-800w.webp",
      coverImage: "assets/images/enhanced/abbott-exhibition-stall.webp",
      gallery: [
        { src: "assets/images/enhanced/abbott-exhibition-stall.webp", caption: "Abbott — Corporate exhibition stall with illuminated product bays" }
      ]
    },
    {
      id: "checkmate-2026-event",
      title: "Checkmate 2026 Blitz Fiesta",
      category: "Event Branding",
      categoryId: "event-branding",
      client: "Checkmate 2026 Blitz Fiesta",
      location: "Sri Lanka",
      featured: true,
      isConcept: false,
      description: "High-impact mall atrium tournament stage featuring a custom checkered floor deck, oversized 3D chess piece sculptures and central LED screen backdrop.",
      scope: [
        "Elevated red-carpeted stage & checkered arena floor",
        "Oversized sculptural black & white chess props",
        "Branded side tower pillars & points table stands",
        "LED screen framing & overhead truss integration"
      ],
      materials: ["Elevated Timber Stage Deck", "Custom 3D Props", "Printed Side Towers", "Event Carpet"],
      services: ["Corporate Events", "Custom Fabrication"],
      thumbnail: "assets/images/gallery/checkmate-2026-mall-event-stage-800w.webp",
      coverImage: "assets/images/gallery/checkmate-2026-mall-event-stage.webp",
      gallery: [
        { src: "assets/images/gallery/checkmate-2026-mall-event-stage.webp", caption: "Checkmate 2026 Blitz Fiesta — Mall atrium event stage & 3D chess display" }
      ]
    },
    {
      id: "happy-corn",
      title: "Happy Corn Kiosk Branding",
      category: "Outdoor Branding",
      categoryId: "outdoor-branding",
      client: "Happy Corn",
      location: "Sri Lanka",
      featured: true,
      isConcept: false,
      description: "Complete exterior transformation for a Happy Corn retail kiosk featuring raised green 3D fascia lettering, cylindrical corner cup topper and backlit base menus.",
      scope: [
        "High-contrast white-and-green fascia cladding",
        "Raised green 3D Happy Corn lettering",
        "Oversized 3D cylindrical corner cup feature for 360-degree visibility",
        "Weather-resistant vinyl pillar wraps & illuminated lower menu lightboxes"
      ],
      materials: ["ACP Fascia Panels", "3D Acrylic Lettering", "Weatherproof Outdoor Vinyl", "LED Menu Lightboxes"],
      services: ["Outdoor Advertising", "Brand Activations"],
      thumbnail: "assets/images/thumbnails/happy-corn-outdoor-kiosk-side-800w.webp",
      coverImage: "assets/images/enhanced/happy-corn-outdoor-kiosk-side.webp",
      gallery: [
        { src: "assets/images/enhanced/happy-corn-outdoor-kiosk-side.webp", caption: "Happy Corn — Side view of completed kiosk exterior & 3D corner cup topper" },
        { src: "assets/images/gallery/happy-corn-outdoor-kiosk-front.webp", caption: "Happy Corn — Front view showing illuminated menu lightboxes and pillar wrap" }
      ]
    },
    {
      id: "marcoop-tea-factory",
      title: "Markoop Tea Factory Monument",
      category: "Outdoor Branding",
      categoryId: "outdoor-branding",
      client: "Markoop Tea Factory",
      location: "Maranggala, Sri Lanka",
      featured: true,
      isConcept: false,
      description: "Architectural outdoor concrete-finish monument sign topped with an oversized 3D green tea-leaf emblem and multi-tone raised channel lettering.",
      scope: [
        "Concrete-finish architectural monument base & wall",
        "Oversized 3D green tea-leaf emblem fabrication",
        "Multi-tone 3D raised channel letters (green, white & matte black)",
        "Permanent exterior estate installation in Maranggala"
      ],
      materials: ["Concrete-Finish Architectural Structure", "3D Acrylic & Weatherproof Channel Letters"],
      services: ["Outdoor Advertising", "Custom Fabrication"],
      thumbnail: "assets/images/thumbnails/marcoop-tea-factory-monument-sign-800w.webp",
      coverImage: "assets/images/enhanced/marcoop-tea-factory-monument-sign.webp",
      gallery: [
        { src: "assets/images/enhanced/marcoop-tea-factory-monument-sign.webp", caption: "Markoop Tea Factory — Architectural outdoor monument sign in Maranggala" }
      ]
    },
    {
      id: "sanofi-sign",
      title: "Sanofi Backlit Channel Sign",
      category: "Corporate Branding",
      categoryId: "corporate-branding",
      client: "Sanofi",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Clean, precision-cut corporate halo-lit wordmark engineered with smooth uniform LED backlighting for crisp architectural wall presentation.",
      scope: [
        "Precision-cut dark corporate wordmark panel",
        "Soft uniform white LED halo backlighting",
        "Concealed wall standoff mounting"
      ],
      materials: ["Laser-Cut Acrylic", "LED Backlight Modules", "Standoff Hardware"],
      services: ["Corporate Branding", "3D Acrylic and Metal Letters"],
      thumbnail: "assets/images/thumbnails/sanofi-backlit-channel-letter-sign-800w.webp",
      coverImage: "assets/images/enhanced/sanofi-backlit-channel-letter-sign.webp",
      gallery: [
        { src: "assets/images/enhanced/sanofi-backlit-channel-letter-sign.webp", caption: "Sanofi — Precision backlit halo corporate wall sign" }
      ]
    },
    {
      id: "adora-clothing-store",
      title: "Adora Clothing Store",
      category: "Indoor Branding",
      categoryId: "indoor-branding",
      client: "Adora Clothing Store",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Elegant circular halo-lit boutique wall sign framed in matte black with laser-cut serif typography, botanical monogram detail and warm LED glow.",
      scope: [
        "Circular matte-black perimeter ring fabrication",
        "Laser-cut serif typography & botanical monogram",
        "Warm-white LED halo backlighting"
      ],
      materials: ["Matte-Black Acrylic", "Warm-White LED Strips", "Precision Laser-Cut Face"],
      services: ["Indoor Branding", "Sign Boards and LED Light Boxes"],
      thumbnail: "assets/images/thumbnails/adora-clothing-store-halo-sign-800w.webp",
      coverImage: "assets/images/enhanced/adora-clothing-store-halo-sign.webp",
      gallery: [
        { src: "assets/images/enhanced/adora-clothing-store-halo-sign.webp", caption: "Adora Clothing Store — Circular warm halo-lit boutique sign" }
      ]
    },
    {
      id: "camera-tek",
      title: "Camera Tek Illuminated Sign",
      category: "Signage & Light Boards",
      categoryId: "signage-light-boards",
      client: "Camera Tek",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Custom teardrop-contour illuminated acrylic light box in vibrant brand red with a crisp white perimeter LED rim and precision logo cut-out.",
      scope: [
        "Custom teardrop/leaf contour acrylic fabrication",
        "Crisp white perimeter LED rim lighting",
        "Warm halo wall backlighting",
        "Precision-cut translucent Camera Tek logo & wordmark"
      ],
      materials: ["Formed Red Acrylic", "White Perimeter LED Rim", "Translucent Vinyl Face"],
      services: ["Sign Boards and LED Light Boxes", "Indoor Branding"],
      thumbnail: "assets/images/thumbnails/camera-tek-red-halo-light-box-800w.webp",
      coverImage: "assets/images/enhanced/camera-tek-red-halo-light-box.webp",
      gallery: [
        { src: "assets/images/enhanced/camera-tek-red-halo-light-box.webp", caption: "Camera Tek — Custom contour red halo-lit LED logo sign" }
      ]
    },
    {
      id: "lemonade-halo-sign",
      title: "Lemonade Circular Halo Sign",
      category: "Signage & Light Boards",
      categoryId: "signage-light-boards",
      client: "Lemonade",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Minimalist circular wall sign accented with custom laser-cut illustrated drink icon, script typography and soft warm halo illumination.",
      scope: [
        "Circular black-rimmed acrylic faceplate",
        "Precision laser-cut logo & tagline graphics",
        "Integrated warm-white halo LED ring"
      ],
      materials: ["Laser-Cut Acrylic", "Matte Black Rim", "Warm LED Backlight"],
      services: ["Sign Boards and LED Light Boxes", "3D Acrylic and Metal Letters"],
      thumbnail: "assets/images/thumbnails/lemonade-circular-halo-sign-800w.webp",
      coverImage: "assets/images/enhanced/lemonade-circular-halo-sign.webp",
      gallery: [
        { src: "assets/images/enhanced/lemonade-circular-halo-sign.webp", caption: "Lemonade — Circular backlit halo logo sign" }
      ]
    },
    {
      id: "falcon-tours",
      title: "Falcon Tours Roadside Sign",
      category: "Outdoor Branding",
      categoryId: "outdoor-branding",
      client: "Falcon Tours",
      location: "No. 44, Pagoda Road, Nugegoda",
      featured: false,
      isConcept: false,
      description: "Tall, high-contrast red vertical roadside lightbox engineered for clear night-time legibility along Pagoda Road in Nugegoda.",
      scope: [
        "Vertical illuminated red roadside lightbox",
        "High-contrast stacked phone number layout",
        "Weatherproof exterior steel frame & mounting"
      ],
      materials: ["Internal LED Lighting", "Red Translucent Face", "Steel Frame"],
      services: ["Outdoor Advertising", "Sign Boards and LED Light Boxes"],
      thumbnail: "assets/images/thumbnails/falcon-tours-vertical-roadside-sign-800w.webp",
      coverImage: "assets/images/enhanced/falcon-tours-vertical-roadside-sign.webp",
      gallery: [
        { src: "assets/images/enhanced/falcon-tours-vertical-roadside-sign.webp", caption: "Falcon Tours — Illuminated vertical roadside sign in Nugegoda" }
      ]
    },
    {
      id: "tecno-retail-counter",
      title: "TECNO Retail Display Counter",
      category: "Brand Activations",
      categoryId: "brand-activations",
      client: "TECNO",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Sleek white retail mobile display counter featuring raised 3D blue TECNO lettering and angled security docks for hands-on product demonstrations.",
      scope: [
        "Custom white retail demonstration counter build",
        "Raised 3D blue front & side brand logos",
        "Top deck prepared for multi-device display stands"
      ],
      materials: ["Laminated Timber Board", "3D Blue Acrylic Lettering", "Display Security Mounts"],
      services: ["Product Launches", "Custom Fabrication"],
      thumbnail: "assets/images/thumbnails/tecno-retail-display-counter-800w.webp",
      coverImage: "assets/images/enhanced/tecno-retail-display-counter.webp",
      gallery: [
        { src: "assets/images/enhanced/tecno-retail-display-counter.webp", caption: "TECNO — Custom branded retail mobile display counter" }
      ]
    },
    {
      id: "mall-art-exhibition",
      title: "Mall Art Exhibition Partitions",
      category: "Exhibition Stands",
      categoryId: "exhibition-stands",
      client: "Shopping Mall Exhibition",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Modular multi-bay gallery partition system built on red exhibition carpeting for high-traffic indoor shopping mall showcases.",
      scope: [
        "Modular freestanding gallery display partitions",
        "Red carpeted atrium exhibition layout",
        "Clear visitor circulation pathways"
      ],
      materials: ["Modular Wood/Panel Framing", "Display Carpet", "Hanging Hardware"],
      services: ["Exhibition Stands", "Custom Fabrication"],
      thumbnail: "assets/images/thumbnails/mall-art-exhibition-partitions-800w.webp",
      coverImage: "assets/images/enhanced/mall-art-exhibition-partitions.webp",
      gallery: [
        { src: "assets/images/enhanced/mall-art-exhibition-partitions.webp", caption: "Mall Art Exhibition — Modular gallery partitions installed on red carpet" }
      ]
    },
    {
      id: "mall-wooden-slat-setup",
      title: "Mall Wooden Slat Exhibition Setup",
      category: "Custom Fabrication",
      categoryId: "custom-fabrication",
      client: "Shopping Mall Exhibition",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Custom natural-timber slatted display dividers arranged across a vibrant red atrium floor creating open, architectural exhibition zones.",
      scope: [
        "Custom-built natural timber slatted divider walls",
        "Geometric multi-zone layout across mall atrium",
        "Rapid overnight assembly & clean finish"
      ],
      materials: ["Natural Finished Timber Slats", "Red Atrium Exhibition Carpet"],
      services: ["Custom Fabrication", "Exhibition Stands"],
      thumbnail: "assets/images/thumbnails/mall-wooden-slat-exhibition-setup-800w.webp",
      coverImage: "assets/images/enhanced/mall-wooden-slat-exhibition-setup.webp",
      gallery: [
        { src: "assets/images/enhanced/mall-wooden-slat-exhibition-setup.webp", caption: "Mall Wooden Slat Setup — Custom architectural timber exhibition dividers" }
      ]
    },
    {
      id: "feeding-3d-sign",
      title: "FEEDING Backlit 3D Wall Sign",
      category: "Corporate Branding",
      categoryId: "corporate-branding",
      client: "FEEDING",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Precision-crafted matte-black 3D lettering with leaf motif icon, illuminated from behind with a rich warm amber LED halo glow.",
      scope: [
        "Custom 3D matte-black face letters with botanical motif",
        "Warm golden rear halo LED backlighting",
        "Mounted seamlessly on smooth white architectural backing"
      ],
      materials: ["Matte-Black 3D Fabricated Letters", "Warm LED Backlight Modules", "White Backing Panel"],
      services: ["3D Acrylic and Metal Letters", "Corporate Branding"],
      thumbnail: "assets/images/gallery/feeding-backlit-3d-sign-800w.webp",
      coverImage: "assets/images/gallery/feeding-backlit-3d-sign.webp",
      gallery: [
        { src: "assets/images/gallery/feeding-backlit-3d-sign.webp", caption: "FEEDING — Warm amber halo-lit 3D corporate wall sign" }
      ]
    },
    {
      id: "avatar-fire-and-ash",
      title: "Avatar: Fire and Ash Cinema Standee",
      category: "Brand Activations",
      categoryId: "brand-activations",
      client: "Theatrical Release Promotion",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Large-scale, multi-layered 3D contour-cut promotional cinema standee featuring dramatic extended wingspan cutouts and raised 3D title typography.",
      scope: [
        "Multi-layered die-cut structural standee build",
        "Oversized extended wing cutouts for 3D depth",
        "Raised 3D title lettering",
        "High-resolution matte print finish for cinema lobbies"
      ],
      materials: ["Rigid Structural Backing Board", "High-Res Matte Laminated Prints", "Die-Cut Layers"],
      services: ["Brand Activations", "Product Launches", "Custom Fabrication"],
      thumbnail: "assets/images/gallery/avatar-fire-and-ash-standee-800w.webp",
      coverImage: "assets/images/gallery/avatar-fire-and-ash-standee.webp",
      gallery: [
        { src: "assets/images/gallery/avatar-fire-and-ash-standee.webp", caption: "Avatar: Fire and Ash — Multi-layered 3D theatrical lobby standee" }
      ]
    },
    {
      id: "i-roof-kurunegala",
      title: "i-Roof Outdoor Dealer Signage",
      category: "Outdoor Branding",
      categoryId: "outdoor-branding",
      client: "i-Roof (Monara Constructions)",
      location: "Kurunegala, Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Large-format weather-resistant outdoor dealer fascia signboard fabricated and installed on-site in Kurunegala, demonstrating islandwide execution.",
      scope: [
        "Wide-format high-contrast red-and-white fascia print",
        "Heavy-duty steel frame fabrication & mounting",
        "Islandwide deployment & on-site installation in Kurunegala"
      ],
      materials: ["Weather-Resistant Flex/Vinyl", "Heavy-Duty Steel Mounting Frame"],
      services: ["Outdoor Advertising"],
      thumbnail: "assets/images/gallery/i-roof-kurunegala-signboard-800w.webp",
      coverImage: "assets/images/gallery/i-roof-kurunegala-signboard.webp",
      gallery: [
        { src: "assets/images/gallery/i-roof-kurunegala-signboard.webp", caption: "i-Roof (Monara Constructions) — On-site outdoor installation in Kurunegala" }
      ]
    },
    {
      id: "mashi-bridal",
      title: "Mashi Bridal & Beauty Care",
      category: "Signage & Light Boards",
      categoryId: "signage-light-boards",
      client: "Mashi Bridal & Beauty Care",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Refined gloss-black storefront fascia signboard accented with precision laser-cut brushed gold 3D monogram initials and raised metallic typography.",
      scope: [
        "Glossy black ACP/acrylic fascia backing board",
        "Precision laser-cut brushed gold 3D monogram emblem",
        "Raised metallic gold 3D salon lettering & contact details",
        "Clean perimeter aluminum trim (shown at workshop completion prior to wrap removal)"
      ],
      materials: ["Gloss-Black ACP", "Brushed Gold 3D Acrylic", "Perimeter Trim"],
      services: ["Sign Boards and LED Light Boxes", "3D Acrylic and Metal Letters"],
      thumbnail: "assets/images/gallery/mashi-bridal-gold-signboard-800w.webp",
      coverImage: "assets/images/gallery/mashi-bridal-gold-signboard.webp",
      gallery: [
        { src: "assets/images/gallery/mashi-bridal-gold-signboard.webp", caption: "Mashi Bridal & Beauty Care — Brushed gold 3D fascia signboard at workshop completion" }
      ]
    },
    {
      id: "traditional-avurudu",
      title: "Traditional Avurudu Backdrop",
      category: "Seasonal Decorations",
      categoryId: "seasonal-decorations",
      client: "Corporate New Year Event",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Vibrant hand-painted Sinhala & Tamil New Year backdrop showcasing traditional sun, lotus, clay oil lamp (Pahana) and yellow-teal Liyawela pillars.",
      scope: [
        "Custom hand-painted central cultural motif board",
        "Yellow-and-teal Liyawela decorative side pillars",
        "3D-style sun centerpiece, lotus blooms & clay lamp art",
        "Sculpted base scrollwork cutouts"
      ],
      materials: ["Rigid Structural Cutouts", "Hand-Painted Scenic Finish", "Timber Framing"],
      services: ["Seasonal Decorations", "Custom Fabrication"],
      thumbnail: "assets/images/gallery/traditional-avurudu-backdrop-800w.webp",
      coverImage: "assets/images/gallery/traditional-avurudu-backdrop.webp",
      gallery: [
        { src: "assets/images/gallery/traditional-avurudu-backdrop.webp", caption: "Traditional Avurudu — Hand-painted New Year backdrop & Liyawela pillars" }
      ]
    },
    {
      id: "soorya-mangalyaya-2026",
      title: "Soorya Mangalyaya 2026 Backdrops",
      category: "Seasonal Decorations",
      categoryId: "seasonal-decorations",
      client: "Avurudu Festival Celebrations",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Large-format branded festival backdrop walls designed and installed for outdoor Sinhala & Tamil New Year celebrations in 2026.",
      scope: [
        "Vibrant golden-yellow branded stage backdrop",
        "Festive red Youth Squad photo-op wall with traditional illustrations",
        "Rigid outdoor truss & base stability framing"
      ],
      materials: ["Large-Format Matte Flex Print", "Rigid Timber & Steel Frame"],
      services: ["Seasonal Decorations", "Corporate Events"],
      thumbnail: "assets/images/gallery/soorya-mangalyaya-2026-yellow-backdrop-800w.webp",
      coverImage: "assets/images/gallery/soorya-mangalyaya-2026-yellow-backdrop.webp",
      gallery: [
        { src: "assets/images/gallery/soorya-mangalyaya-2026-yellow-backdrop.webp", caption: "Soorya Mangalyaya 2026 — Branded yellow outdoor festival backdrop" },
        { src: "assets/images/gallery/soorya-mangalyaya-2026-red-backdrop.webp", caption: "Soorya Mangalyaya 2026 — Red illustrated cultural photo-op wall" }
      ]
    },
    {
      id: "intervest-avurudu-2024",
      title: "Intervest Avurudu Udaniya 2024",
      category: "Seasonal Decorations",
      categoryId: "seasonal-decorations",
      client: "Intervest",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Custom festive entrance arch constructed for Intervest's 2024 Avurudu celebration featuring hand-crafted traditional floral and lotus borders.",
      scope: [
        "Freestanding outdoor festival entrance arch",
        "Illustrated Avurudu lettering & floral accents",
        "Bright red-and-yellow decorative side pillars"
      ],
      materials: ["Die-Cut Structural Boards", "Scenic Print & Hand-Painted Details"],
      services: ["Seasonal Decorations", "Custom Fabrication"],
      thumbnail: "assets/images/gallery/intervest-avurudu-udaniya-2024-arch-800w.webp",
      coverImage: "assets/images/gallery/intervest-avurudu-udaniya-2024-arch.webp",
      gallery: [
        { src: "assets/images/gallery/intervest-avurudu-udaniya-2024-arch.webp", caption: "Intervest Avurudu Udaniya 2024 — Custom festive entrance arch" }
      ]
    },
    {
      id: "criminology-30th-anniversary",
      title: "30th Anniversary Stage Setup",
      category: "Event Branding",
      categoryId: "event-branding",
      client: "Dept. of Criminology & Criminal Justice",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Indoor anniversary celebration styling featuring raised metallic '30th Anniversary' wall lettering, custom balloon arch and branded podium setup.",
      scope: [
        "Metallic pink & gold 30th Anniversary backdrop styling",
        "Organic silver, black & white balloon arch",
        "Branded black presentation podium & ceremonial table layout"
      ],
      materials: ["Event Backdrops", "Metallic Letter Cutouts", "Balloon Installation", "Branded Podium"],
      services: ["Corporate Events"],
      thumbnail: "assets/images/gallery/criminology-30th-anniversary-stage-800w.webp",
      coverImage: "assets/images/gallery/criminology-30th-anniversary-stage.webp",
      gallery: [
        { src: "assets/images/gallery/criminology-30th-anniversary-stage.webp", caption: "30th Anniversary — Indoor ceremonial stage & balloon arch setup" }
      ]
    },
    {
      id: "milestone-50th-celebration",
      title: "50th Milestone Celebration Decor",
      category: "Event Branding",
      categoryId: "event-branding",
      client: "Private Milestone Event",
      location: "Sri Lanka",
      featured: false,
      isConcept: false,
      description: "Atmospheric evening event styling featuring illuminated marquee '50' numerals, blue-and-silver balloon framing and dramatic themed ambient lighting.",
      scope: [
        "Illuminated marquee '50' centerpiece numerals",
        "Blue, silver & white balloon backdrop arch",
        "Ambient magenta & cyan event uplighting"
      ],
      materials: ["Marquee Light Numerals", "Balloon Styling", "LED Ambient Lighting"],
      services: ["Corporate Events", "Seasonal Decorations"],
      thumbnail: "assets/images/gallery/milestone-50th-celebration-main-800w.webp",
      coverImage: "assets/images/gallery/milestone-50th-celebration-main.webp",
      gallery: [
        { src: "assets/images/gallery/milestone-50th-celebration-main.webp", caption: "50th Milestone Celebration — Illuminated numerals & themed event lighting" }
      ]
    },
    /* CLEARLY LABELED CONCEPT DESIGNS (separated visually from completed site photos) */
    {
      id: "carewells-healthcare",
      title: "Carewells Healthcare",
      category: "Corporate Branding",
      categoryId: "corporate-branding",
      client: "Carewells Healthcare",
      location: "Concept Design Visual",
      featured: false,
      isConcept: true,
      description: "Proposed 3D concept design for a warm vertical timber-slat reception feature wall with a backlit white marble-effect panel and 3D acrylic branding.",
      scope: [
        "3D reception feature wall design concept",
        "Warm-white backlit marble-finish centerpiece panel",
        "Multi-color 3D acrylic emblem & tagline typography",
        "Vertical timber-slat architectural partition"
      ],
      materials: ["Proposed: Timber Slat Wall", "Backlit Marble-Effect Panel", "3D Multi-Color Acrylic"],
      services: ["Corporate Branding", "3D Acrylic and Metal Letters"],
      thumbnail: "assets/images/concepts/carewells-reception-wall-concept-800w.webp",
      coverImage: "assets/images/concepts/carewells-reception-wall-concept.webp",
      gallery: [
        { src: "assets/images/concepts/carewells-reception-wall-concept.webp", caption: "Carewells Healthcare — 3D Concept Design for reception feature wall" }
      ]
    },
    {
      id: "milan-group-india",
      title: "Milan Group India — Stall RS-15",
      category: "Exhibition Stands",
      categoryId: "exhibition-stands",
      client: "Milan Group India",
      location: "3D Exhibition Concept",
      featured: false,
      isConcept: true,
      description: "3D architectural exhibition booth concept including front elevation, isometric view and spatial floor plan layout for Stall No. RS-15.",
      scope: [
        "Full 3D front elevation concept render",
        "Isometric spatial layout & visitor flow plan",
        "Detailed floor plan with lounge, display racks & reception counter"
      ],
      materials: ["Concept Visualization Only (3D Renders)"],
      services: ["Exhibition Stands"],
      thumbnail: "assets/images/concepts/milan-group-india-stall-r5-19-front-concept-800w.webp",
      coverImage: "assets/images/concepts/milan-group-india-stall-r5-19-front-concept.webp",
      gallery: [
        { src: "assets/images/concepts/milan-group-india-stall-r5-19-front-concept.webp", caption: "Milan Group India (Stall RS-15) — 3D Front Concept Render" },
        { src: "assets/images/concepts/milan-group-india-stall-r5-19-isometric-concept.webp", caption: "Milan Group India (Stall RS-15) — 3D Isometric View Concept" },
        { src: "assets/images/concepts/milan-group-india-stall-r5-19-floorplan-concept.webp", caption: "Milan Group India (Stall RS-15) — Spatial Floor Plan Concept" }
      ]
    }
  ],

  /* Verified Clients from Mali_Creation_Portfolio.pdf (Pages 24–29) */
  clients: [
    { name: "Maliban Biscuit", sector: "FMCG" },
    { name: "Dunhill", sector: "Consumer Brand" },
    { name: "Infinix Mobile", sector: "Technology" },
    { name: "Happy Corn", sector: "Food & Retail" },
    { name: "Zydus Healthcare", sector: "Healthcare" },
    { name: "Carewells Healthcare", sector: "Healthcare" },
    { name: "UNIMART", sector: "Supermarket" },
    { name: "Samarasinghe Food City", sector: "Supermarket" },
    { name: "Adora Clothing Store", sector: "Fashion" },
    { name: "HOPE", sector: "Retail" },
    { name: "Mashi Bridal & Beauty", sector: "Beauty Care" },
    { name: "MACART Motors", sector: "Automotive" },
    { name: "Tesco Auto Care", sector: "Automotive" },
    { name: "i-Roof", sector: "Construction" },
    { name: "Markoop Tea Factory", sector: "Industrial" },
    { name: "Milan Group India", sector: "Industrial" },
    { name: "Super United Indoor", sector: "Sports" },
    { name: "Camera Tek", sector: "Electronics" }
  ],

  /* FAQs for Contact Page Accordion */
  faqs: [
    {
      q: "Which areas of Sri Lanka do you serve?",
      a: "Our workshop is located at Egodawatta Road, Gangodawila, Nugegoda, and our dedicated logistics and installation teams operate islandwide across Sri Lanka — including Colombo, Kurunegala, Baddagama, Maranggala and every province."
    },
    {
      q: "Do you handle both design and fabrication in-house?",
      a: "Yes. Mali Creation handles end-to-end execution: initial consultation, 3D concept visualization, graphic design, printing, steel/acrylic/timber fabrication and final on-site installation."
    },
    {
      q: "How can I request a quotation for signage or an event?",
      a: "Use our Smart Quotation page to enter your required service, approximate dimensions, location and target date. It builds a formatted WhatsApp message you can review and send straight to +94 72 635 8976 for a prompt response."
    },
    {
      q: "Do you provide site inspections and 3D concepts before production?",
      a: "Yes. For storefront signage, pylon structures, reception feature walls and custom exhibition stalls, we arrange site measurements and provide visual concepts so you can approve every detail prior to fabrication."
    },
    {
      q: "What materials do you work with for outdoor signage?",
      a: "Depending on the project scope and budget, we fabricate with heavy-duty steel frames, weather-resistant ACP cladding, laser-cut 3D acrylic, translucent flex/acrylic faces, LED modules, concrete-finish monument bases and UV-protected outdoor vinyl."
    }
  ]
};
