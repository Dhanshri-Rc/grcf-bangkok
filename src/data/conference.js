export const event = {
  name: "Global Business & Emerging Challenges",
  fullName:
    "International Conference on Global Business and Emerging Challenges in Management, Humanities, Law, Science & Technology",
  year: 2027,
  dates: "4–5 May 2027",
  venue: "Ambassador Hotel Bangkok",
  city: "Bangkok, Thailand",
  theme:
    "Navigating the Future: Innovative Solutions & Multidisciplinary Approaches to Global Business & Societal Challenges",
  email: "info@globalresearchconference.com",
  alternateEmail: "globalresearchconference@gmail.com",
  phone: "+91 73873 55544",
  secondPhone: "+91 9423573130",
  website: "https://www.globalresearchconference.com",
  map: "https://www.google.com/maps/search/?api=1&query=Ambassador+Hotel+Bangkok+Thailand",
};
export const asset = (path) => import.meta.env.BASE_URL + "assets/" + path;
export const logo = (id) => asset("logos/logo-" + id + ".png");
export const organizers = [
 { name: "Researcher Connect", sub: "Nagpur, India", logo: 142},
  {
    name: "International Council of Jurists",
    sub: "London, United Kingdom",
    logo: 99,
  },
   
  { name: "Rajapark Institute", sub: "Bangkok, Thailand", logo: 95 },
  {
    name: "International Journalists and Media Network Association",
    sub: "Bangkok, Thailand",
    logo: 137,
  },
  { name: "Himalayan University", sub: "India", logo: 98 },
  {
    name: "Global Research Conference Forum",
    sub: "Academic collaboration",
    logo: 92,
  },
];
export const partners = [
  [118, "Mangalayatan University"],
  

  [119, "Central University of Kerala"],
  [109, "Himalayan University"],
  [120, "D Y Patil University, Navi Mumbai"],

  [108, "Research Junction"],
  [124, "Sinhgad Institutes"],
  [127, "Aryavart"],
  [126, "Academic partner emblem"],
  [111, "United Minds"],
  [135, "Academic partner emblem"],
  [134, "International Journal of Multidisciplinary Studies"],
  [140, "University of Perpetual Help System DALTA"],
  [143, "University of Batangas"],
    [94, "Suan Sunandha Rajabhat University"],
 
 
];
export const committee = [
  [
    "Dr. Chaiwat Phuakkhong",
    "Conference Executive Director",
    "Deputy Dean, Department of Political Science and Government, Suan Sunandha Rajabhat University, Thailand",
  ],
  [
    "Dr. Arun Chainit",
    "Conference Director",
    "Associate Professor, Phranakhon Rajabhat University, Bangkok, Thailand",
  ],
  [
    "Dr. Pastor R. Arguelles Jr.",
    "Conference Secretary",
    "Director, Research and Publication Office, University of Batangas, Philippines",
  ],
  [
  "Dr. Dharmesh Dhabliya",
  "Conference Organizing Secretary",
  "CEO & Director, Researcher Connect Innovation and Impact Pvt. Ltd., India",
],
[
  "Prof. Yogesh Nagargoge",
  "Conference Organizing Secretary",
  "Director & CMO, Researcher Connect Innovation and Impact Pvt. Ltd., India",
],
  [
    "Prof. Dr. Prakash Divakaran",
    "Conference Chairman",
    "Vice Chancellor, Himalayan University, India",
  ],
  [
    "Prof. Dr. J.P. Bhosale",
    "Conference Patron",
    "Global Research Conference Forum, Pune, India",
  ],
];
export const chairs = [
  ["Dr. Gireesh Kumar J", "Central University of Kerala, India"],
  ["Dr. Raza Hassan", "Suan Sunandha Rajabhat University, Bangkok"],
  ["Dr. Jidapa Thavarit", "Senior Academic and Business Consultant, Bangkok"],
  [
    "Dr. Archana Anant Gunjal",
    "B.J. College of Arts, Commerce & Science, Pune",
  ],
  ["Dr. Narayanan Pandala", "Kerala Law Academy Law College, Trivandrum"],
  ["Dr. Binu P.M", "Kerala Law Academy Law College, Trivandrum"],
  ["Dr. Nanoo Viswanathan", "Nanoo’s Group, Dubai, UAE"],
  [
    "Prof. Dr. Dakshina Saraswathy",
    "Noorul Islam Law Academy, NICHE University",
  ],
  ["Dr. Raja Hussain", "Himalayan University, India"],
  [
    "Prof. Dr. Ampu (Nair) Harikrishnan",
    "National University – Kyiv Aviation Institute, Ukraine",
  ],
  [
    "Prof. Dr. Nadiia P Reznik",
    "National University – Kyiv Aviation Institute, Ukraine",
  ],
];
export const speakers = [
  [
    "Dr. Adish C Aggarwala",
    "President, International Council of Jurists, London",
    "Chief Guest",
  ],
  [
    "Assoc. Prof. Pol. Gen. Dr. Sunthan Chayanon",
    "Dean, Department of Political Science & Government, Suan Sunandha Rajabhat University",
    "Presidential Address",
  ],
 
  [
    "Amb. Dr. Smily Mukta Ghoshal",
    "Founder and CEO, Natural Beauty, USA",
    "Keynote",
  ],
  [
    "Dr. Nishi Malhotra",
    "Singer and motivational speaker, London, UK",
    "Keynote",
  ],
  [
    "Dr. Rojanasakdi Sangthasirivilai",
    "President, International Association of Journalists",
    "Keynote",
  ],
  [
    "Dr. Cholaraja M.",
    "Campus Law Centre, University of Delhi",
    "Invited speaker",
  ],
  [
    "Prof. N. V. Sangavikar",
    "Vice Chancellor, Arunodhaya University, India",
    "Invited speaker",
  ],
 
  [
    "Dr. Anju Lekshmi S",
    "Consultant Psychologist & Social Worker, Kerala",
    "Invited speaker",
  ],
  [
    "Ms Ashsagan Ashghari",
    "Chairman, Phoenix Global Gold Co. Ltd., Bangkok",
    "Guest of Honour",
  ],
  [
    "Asst. Prof. Dr. Thanapon Sarunburana",
    "Vice Chancellor, Rajapark Institute, Bangkok",
    "Guest of Honour",
  ],
  [
    "Dr. Jeerabhan Chanwichian",
    "Associate Dean for Business Development, Faculty of Management Science, Suan Sunandha Rajabhat University",
    "Guest of Honour",
  ],
];
export const tracks = [
  {
    title: "Business & Management",
    icon: "briefcase",
    desc: "Strategic leadership, digital transformation and responsible growth.",
    topics: [
      "International business & trade",
      "Entrepreneurship & innovation",
      "Marketing, finance & HR management",
      "Organisational behaviour & leadership",
    ],
  },
  {
    title: "Humanities & Social Sciences",
    icon: "book",
    desc: "Culture, human values, social development and inclusive societies.",
    topics: [
      "Education & interdisciplinary studies",
      "Culture, ethics & human dignity",
      "Community development & social policy",
      "Media and communication",
    ],
  },
  {
    title: "Law, Justice & Governance",
    icon: "scale",
    desc: "Legal frameworks, constitutional rights, justice and emerging regulation.",
    topics: [
      "Human rights & constitutional law",
      "Criminal justice & legal reform",
      "Intellectual property & digital governance",
      "Public policy & accountability",
    ],
  },
  {
    title: "Science & Technology",
    icon: "cpu",
    desc: "Scientific inquiry and emerging technologies that address global challenges.",
    topics: [
      "Artificial intelligence & data science",
      "Cybersecurity & data privacy",
      "Engineering & applied sciences",
      "Responsible digital innovation",
    ],
  },
  {
    title: "Environment & Sustainability",
    icon: "leaf",
    desc: "Evidence-based responses to environmental and social challenges.",
    topics: [
      "Climate change & sustainable development",
      "Environmental law & policy",
      "Green technology & resource management",
      "Inclusive growth & sustainable communities",
    ],
  },
  {
  title: "Education & Academic Innovation",
  icon: "graduation",
  desc: "Digital learning, educational technology and innovative teaching practices.",
  topics: [
    "Digital education and e-learning",
    "Curriculum development",
    "Educational technology",
    "Higher education and academic innovation",
  ],
},
{
  title: "Healthcare & Public Health",
  icon: "health",
  desc: "Healthcare management, medical innovation and sustainable public health solutions.",
  topics: [
    "Public health and epidemiology",
    "Healthcare management",
    "Medical technology and innovation",
    "Health informatics",
  ],
},
{
  title: "Global Economics & International Relations",
  icon: "globe",
  desc: "International trade, economic development and global cooperation.",
  topics: [
    "International trade and economics",
    "Globalisation and emerging markets",
    "International relations",
    "Economic policy and development",
  ],
},
];

export const objectives = [
  "Present original research and innovative practices across disciplines.",
  "Examine global business challenges and implications for industries and society.",
  "Encourage interdisciplinary research and international collaboration.",
  "Explore AI, digital transformation and emerging technologies.",
  "Promote ethical leadership, responsible governance and sustainability.",
  "Strengthen academic partnerships and knowledge-sharing networks.",
  "Identify practical evidence-based responses to societal challenges.",
  "Inspire young researchers and emerging professionals.",
];
export const countries = [
  "Thailand",
  "India",
  "USA",
  "Canada",
  "Indonesia",
  "China",
  "Philippines",
  "United Kingdom",
  "Malaysia",
  "Sri Lanka",
];
export const program = [
  [
    {
      time: "Morning",
      title: "Registration & welcome",
      desc: "Delegate check-in and conference opening.",
    },
    {
      time: "Morning",
      title: "Inaugural & keynote sessions",
      desc: "Multidisciplinary perspectives from academic and professional leaders.",
    },
    {
      time: "Midday",
      title: "Invited presentations & networking",
      desc: "Knowledge exchange and lunch break.",
    },
    {
      time: "Afternoon",
      title: "Technical paper presentations",
      desc: "Parallel sessions and discussion.",
    },
  ],
  [
    {
      time: "Morning",
      title: "Technical sessions & research presentations",
      desc: "Research findings across conference tracks.",
    },
    {
      time: "Midday",
      title: "Networking & academic collaboration",
      desc: "Exchanging ideas and building research connections.",
    },
    {
      time: "Afternoon",
      title: "Panel discussions & track wrap-up",
      desc: "Interdisciplinary discussion and reflections.",
    },
    {
      time: "Afternoon",
      title: "Awards & valedictory",
      desc: "Closing ceremony and recognition, subject to confirmation.",
    },
  ],
];
export const faq = [
  [
    "Who can participate?",
    "Academicians, scholars, researchers, policymakers, legal professionals, industry practitioners and students are welcome to enquire.",
  ],
  [
    "How do I register?",
    "Complete the registration enquiry to prepare an email to the conference secretariat. Fees and acceptance will be confirmed by the organisers.",
  ],
  [
    "What are the submission deadlines and fees?",
    "The May 2027 deadlines and fees have not yet been provided. Contact the conference secretariat for confirmed details.",
  ],
  [
    "Will online participation be available?",
    "The previous edition offered online sessions. The May 2027 format and joining instructions are yet to be confirmed.",
  ],
  [
    "Will my paper be published?",
    "Publication options are subject to editorial review, originality, relevance and the applicable venue’s policies. Indexing and acceptance are not guaranteed. Any additional journal charges must be confirmed with the journal.",
  ],
  [
    "What are the presentation guidelines?",
    "The previous edition allotted 10-minute presentation slots. Prepare concise slides, keep a backup and await the May 2027 session instructions.",
  ],
];
