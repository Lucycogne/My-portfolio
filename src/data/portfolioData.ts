export type ProjectCategory =
  | 'cinema'
  | 'journalism'
  | 'digital'
  | 'brand'
  | 'marketing';

export interface FilterOption {
  id: 'all' | ProjectCategory;
  label: string;
}

export interface ExperienceEntry {
  id: string;
  period: string;
  company: string;
  role: string;
  metrics: {
    value: string;
    label: string;
  }[];
  responsibilitiesHeading: string;
  responsibilities: string[];
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
}

export interface ProjectItem {
  id: string;
  categories: ProjectCategory[];
  categoryLabel: string;
  contextLabel: string;
  title: string;
  summary: string;
  fullNotes?: string;
  highlights?: string[];
  role: string;
  discipline: string;
  imageUrl?: string;
  imageAlt: string;
  imagePosition?: 'center' | 'top';
  isEditableSlot?: boolean;
}

export const HERO_MEDIA = {
  imageUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrCa2CUbV2mePqwfbGL53TvINgclTl02vNi7GpdYJ3FnlP7b5_AeqIeU4v5-RsWW7T48zhinGgiNr-LavGMCacN7uZvgT5oBkLpLGiXZ9DtB9wxTuEj-B3T8htJvfXWm41cIKqGTbvnWn1PzRKY-mdfWoHnzD_z4m6jgjMHfqIKNAvMayjKGBR_WBAJ5_GgrPldKO1FVEPUy_GQ-o7sv3whoZYyck3cQPume1GXtXRY3lwXuF9tewq6-hVC3Cw',
  imageAlt:
    'Atmospheric cinema theatre with red velvet seats and projector beam',
};

export const ABOUT_PROFILE = {
  portraitUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrCmygHx9B1dThxjeqS4G0VZo_qokj3EoJXwMdU6DovzDYVXqiY92wmETPk-TINeImF4cEvxIYmE_VNe9HuZAk9H13a2RINGkmPNtKCTbZEwu0yEZ-j3sL9tYj3CJlwlDKkbNDYp970GwimCr91KHiuYS0j1gLN7hh24OrbUoZFacngNf8nJMaLVkK4wVuvHCUyGaY99lB8Y0EZI2LVe4yW4B7ciAM_xaKTmXVEOfKsu8u3H1mGhSSpo',
  portraitAlt: 'Portrait of Lucy Cogne',
  kicker: '01 — Profile',
  heading: 'A little about me.',
  schoolTag: 'EFAP Paris — MBA',
  locationTag: 'Paris, France',
  backgroundDomains: [
    { index: '01', label: 'Digital content creation' },
    { index: '02', label: 'Journalism & storytelling' },
    { index: '03', label: 'Cinema & film promotion' },
    { index: '04', label: 'Brand communication' },
    { index: '05', label: 'Marketing strategy' },
    { index: '06', label: 'E-commerce' },
  ],
};

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'snd',
    period: 'January – July 2026',
    company: 'SND',
    role: 'Communication & Promotional Marketing Assistant',
    metrics: [
      { value: '13', label: 'Film Releases' },
      { value: '4', label: 'Film Premieres' },
      { value: '5', label: 'Press Junkets' },
      { value: '2', label: 'Influencer Campaigns' },
    ],
    responsibilitiesHeading: 'Scope & Responsibilities',
    responsibilities: [
      'Contributed to the communication and promotional strategies of 13 film releases.',
      'Organized 4 film premieres, overseeing guest flow and media atmosphere.',
      'Coordinated 5 press junkets with talent, journalists, and production teams.',
      'Participated in 2 influencer marketing campaigns tailored to target cinema audiences.',
      'Worked across film promotion, public relations, and media communication.',
    ],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB6H-7k1RlHTmhp4Lg4sBYOZRbvnIeSvX0l2AqZlx5-KPljQi-v23ymMOGNRGBnjm0phAUkSlEg7VTIXQHfRRwpG1tWSipxbSR0ybD-ouPdr7ZCT4Z1cVAWa94d_asQbbnl0mR_5jkRQDGbkZKonwTrTI2KbFeIU2pz96IpuPXAnM-lTsCn2YWDZ9fZM_gsk5skZTvfECrR5LhL_I2Oo_122Za0jruYBYkHi7BWH_UJZHr0fvV9NwD0',
    imageAlt: 'Parisian cinema premiere atmosphere with burgundy velvet',
    imageCaption: 'Film Promotion & PR Still',
  },
  {
    id: 'ontime',
    period: 'November 2022 – Present',
    company: 'ONTIME',
    role: 'Freelance Journalist',
    metrics: [
      { value: '50+', label: 'Interviews Prepared & Conducted' },
    ],
    responsibilitiesHeading: 'Editorial & Video Production',
    responsibilities: [
      'Developed editorial content strategies across cultural and lifestyle formats.',
      'Prepared and conducted more than 50 interviews with artists, creators, and industry voices.',
      'Hosted and presented original video formats on camera.',
      'Covered live cultural events including the Festival de Cannes red carpet, TV lines, and photocalls.',
      'Filmed, framed, and edited video content from raw capture to final cut.',
    ],
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAXTNYgwWZSIm4pBYpj2FTUSCc5ZBuaGRaCLdwWXYgnh4TsjbCm9D6pJs5od3bzwfn_nx_SkMgeaYDC7s6hfq6FgPeVHfUkW0L0PLkpzssAhkkIzMZbF72MFYxNmnDNbm388QjQgmvOXUO3hbNNNn_6DgpkCRsSHTHjoOVAF52-_WnfdcB8w2rlJ85wQrdxn52rQtG91ueH3ItpayAvLvR72xm3nFiaWIt4vxHzSP7k3vguJ4Za4HDweRM',
    imageAlt: 'Lucy Cogne on set with OnTime microphone and interview notes',
    imageCaption: 'OnTime Set & Production',
  },
];

export const PROJECT_FILTERS: FilterOption[] = [
  { id: 'all', label: 'All' },
  { id: 'cinema', label: 'Cinema & Film Promotion' },
  { id: 'journalism', label: 'Journalism & Interviews' },
  { id: 'digital', label: 'Digital Content Creation' },
  { id: 'brand', label: 'Brand Communication' },
  { id: 'marketing', label: 'Marketing & Creative Strategy' },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'theatrical-releases',
    categories: ['cinema'],
    categoryLabel: 'Cinema & Film Promotion',
    contextLabel: 'SND · 2026',
    title: 'Theatrical Release & Premiere Campaigns',
    summary:
      'Promotional rollout support across 13 theatrical film releases, including 4 premieres, 5 press junkets, and 2 influencer campaigns. [Add specific film titles & campaign visuals here.]',
    fullNotes:
      'Executed multi-channel promotional rollouts within the SND theatrical marketing department in Paris, bridging press junket logistics, premiere hospitality, and targeted creator collaborations.',
    highlights: [
      '13 theatrical release campaigns supported end-to-end',
      '4 Parisian film premieres coordinated on site',
      '5 press junkets with talent, press attachés, and film crews',
      '2 tailored influencer campaigns for cinema audiences',
    ],
    role: 'Promotional Marketing Assistant',
    discipline: 'PR · Events · Media',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAFqrSWMiy6ziIeTw4Aen8B65JvBicTNkl5ZvociOVOlAy-6AML79hJaLd8hld2NpxTl-ye_2YM0pnDVuN8bJDQL87QwIqoJ1pl8nTtoaE0YC7cdDpZ9ujY-eNchv3Dp05XLOspjYdOCQzbQwEd3doqFwWFh4ZrxDudKHZs60hMuKUr6HS1SLYrAcFubpcEQiK-RUOfTzXUtT0vPb0DxpYVqPAyCDHVpgEytWOhGvbl1NQ6zS47IesIy0AheA',
    imageAlt: '35mm cinema projector beam and burgundy velvet foreground',
    imagePosition: 'center',
  },
  {
    id: 'cinema-interviews-cannes',
    categories: ['journalism'],
    categoryLabel: 'Journalism & Interviews',
    contextLabel: 'ONTIME · 2022–Present',
    title: 'Cinema Interviews & Cannes Coverage',
    summary:
      'Conducted 50+ interviews including Pierre Olivier Persin (The Substance), Stéphane Demoustier (L’inconnu de la grande arche), and Golshifteh Farahani & Mina Kavani (Reading Lolita in Tehran), plus solo Festival de Cannes red-carpet coverage.',
    fullNotes:
      'Editorial research, angle writing, on-camera hosting, framing, and post-production editing across 50+ long-form and junket conversations for ONTIME, alongside solo accreditation coverage at the Festival de Cannes.',
    highlights: [
      'Pierre Olivier Persin — The Substance',
      'Stéphane Demoustier — L’inconnu de la grande arche',
      'Golshifteh Farahani & Mina Kavani — Reading Lolita in Tehran',
      'Solo Festival de Cannes red carpet, TV lines & photocalls',
    ],
    role: 'Journalist, Host & Camera',
    discipline: 'Interviewing · Framing',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC1bQL2dOtXDzbWKhNzDGTXLMzZtqZ58Wy4Jj-pOrQ_qsVsyYFSzZKoLu-awVDtTYIQYSDVFObHAv0vcSHDDcWpdP6biSkzwNIVGeDBehkkQU3OHV7s2L4s2CUGbNWpRbVVJna5_sraDy8IcgDWmjpkjvEHWz-LtPhKUz63QjFQZk6f8Q7c1er9bRvaBpQ2tM1pmjejkUm9c2XSsuv0rvVVs0rULoLWykgzXiqKAMcBcVp6dmtdVp9lTytCf5Mf',
    imageAlt: 'Lucy Cogne conducting a film interview on sofa',
    imagePosition: 'center',
  },
  {
    id: 'gastronomy-storytelling',
    categories: ['digital', 'marketing'],
    categoryLabel: 'Digital Content Creation',
    contextLabel: 'Up to 4.2M Views',
    title: 'Gastronomy & Chef Video Storytelling',
    summary:
      'Partnered with chefs and fine-dining restaurants to elevate their social media presence from concept to filming, editing, and performance reporting, reaching 4.2M, 599k, and 284k+ views.',
    fullNotes:
      'Built organic short-form video concepts tailored to culinary craftsmanship—handling creative direction, on-location capture, rhythmic editing, and post-campaign analytics for chefs and Parisian dining houses.',
    highlights: [
      'Top performing culinary reel: 4.2M organic views',
      'Additional standout campaigns reaching 599k and 284k+ views',
      'Full pipeline: concepting, filming, editing & KPI reporting',
    ],
    role: 'Concept, Shoot & Edit',
    discipline: 'Social Strategy · Video',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAlB7XsieMa9A3WOmuOvQWThcT4qautUiq_UMXVR6rb3JVVLtIo3uaVrvTMmzyOuTPvJjUhFSgzpZKlT4FLcOfVXFnG6Rzg230s8e6m29B2tPLl9KGd2uIylRaBnxFAeLwwxHRI4RaX0Au2TABep2rad9C5jddV2JHw3tNAY_Zvuz7vjTLflJC1G6am_8G9GRio7AGW64zlteTPGFAFC4k47x1jKqLUngGhK-OrA5U5Wcl9sezHrZglE7sZPDU',
    imageAlt:
      'Artisanal praline chocolate bars photographed for gastronomy social content',
    imagePosition: 'center',
  },
  {
    id: 'film-pics-carousels',
    categories: ['cinema', 'digital'],
    categoryLabel: 'Cinema & Digital Content',
    contextLabel: '@film_pics_',
    title: 'Editorial Writing & Cinephile Carousels',
    summary:
      'Directed content creation for Instagram account @film_pics_: collaborated with a graphic designer on visual carousels, researched archival film photography, and edited film excerpts in Premiere Pro.',
    fullNotes:
      'Curated archival film stills, authored editorial carousel copy, and cut vertical film excerpts in Adobe Premiere Pro to engage a dedicated community of cinephiles on @film_pics_.',
    highlights: [
      'Archival film photography curation & fact verification',
      'Art direction collaboration on editorial Instagram carousels',
      'Film excerpt editing & pacing in Adobe Premiere Pro',
    ],
    role: 'Content Creator & Writer',
    discipline: 'Premiere Pro · Research',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrATctlPyfUK_c0h5dm3aOgW4j56wj08Ysn01bV9l3i_IzrIH204uO5jiKgQPGIooeapisZbERYPSKwmzJbP-By1LTO06fnxKm9Ps-Pd292rzBt6ldYuJpArx4_ixEadYOWe3vpR_ffeYLVXVipgeF-vs-g3Vq0xA5EerFN12sVTpe_LLiHsh49lxdlhP-K1DD7ZWI-cJ5XUtYgr5iTBnKfbm378UfpKaKW0cVVjUYXCzdg2689GjU6wyBWQ',
    imageAlt:
      'Editorial cinema carousel graphic for @film_pics_ featuring Charlie Chaplin',
    imagePosition: 'top',
  },
  {
    id: 'louise-paris-styling',
    categories: ['brand', 'marketing'],
    categoryLabel: 'Brand Communication & E-Commerce',
    contextLabel: 'Louise Paris',
    title: 'Luxury Consignment Styling & Shoots',
    summary:
      'Styled curated luxury looks and directed editorial photoshoots for second-hand designer pieces, building cohesive visual universes for social media storytelling and online e-commerce listings.',
    fullNotes:
      'Directed editorial styling and still-life photography for curated vintage and designer garments at Louise Paris, elevating digital merchandising across e-commerce product pages and social storytelling.',
    highlights: [
      'Curated luxury consignment lookbooks & outfit styling',
      'Editorial photoshoot direction for e-commerce listings',
      'Visual universe consistency across social channels',
    ],
    role: 'Styling & Digital Content',
    discipline: 'Styling · E-Commerce',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBZO_xE78DxmJCO3Uol4fY8m4ePuqUy2Zamf6o6qA1bwlFlthgk-7-BOvvGi5ITaNcSdi-KTb6oBG_ATPErsY8nA-kNojJwhxwNd8YEYNonDnkxMWDqa9DucstG19knRO1MIcCOXxN9pH6ASi-yrqyI8Kv3nVSJiflLyNrwrqKmzXLqVCfBhxriY48W7ZoNJW4l24aWeTL7wnjpL0AS9XovDFZtTbO200HPJM-gPxyy5N19T4nX5QYnkj4rx0nXckIF',
    imageAlt:
      'Parisian luxury consignment editorial styling with vintage silk scarves and linen garments',
    imagePosition: 'center',
  },
];

export const DEFAULT_EDITABLE_PROJECT: ProjectItem = {
  id: 'editable-slot',
  categories: ['marketing', 'brand'],
  categoryLabel: 'Marketing & Creative Strategy',
  contextLabel: 'Editable Slot',
  title: '[Project Title — Upcoming Case Study]',
  summary:
    '[Editable description placeholder: Reserved for your next EFAP Paris MBA strategic marketing brief or creative campaign.]',
  fullNotes:
    'This interactive dossier slot can be customized directly in the portfolio to preview your upcoming EFAP Paris MBA brief, brand strategy deck, or creative production.',
  highlights: [
    'Customize title, category, role, and visual cover',
    'Saved automatically in your browser session',
  ],
  role: '[Your Role]',
  discipline: 'Strategy · Storytelling',
  imageUrl: undefined,
  imageAlt: 'Editable visual and case study slot preview',
  imagePosition: 'center',
  isEditableSlot: true,
};

export const SKILLS_LIST = [
  { index: '01', name: 'Strategic Communication' },
  { index: '02', name: 'Marketing Strategy' },
  { index: '03', name: 'Editorial Writing' },
  { index: '04', name: 'Journalism & Interviewing' },
  { index: '05', name: 'Video Production & Editing' },
  { index: '06', name: 'Digital Content Creation' },
  { index: '07', name: 'Brand Storytelling' },
  { index: '08', name: 'Public Relations' },
  { index: '09', name: 'Creative Direction' },
];

export const CONTACT_INFO = {
  email: 'lucycogne@icloud.com',
  phoneDisplay: '+33 6 42 55 45 19',
  phoneHref: '+33642554519',
  linkedinUrl: 'https://www.linkedin.com/in/lucy-cogne/',
  linkedinLabel: 'linkedin.com/in/lucy-cogne',
};
