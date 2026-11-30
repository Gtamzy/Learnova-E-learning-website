// Learnova Demo Data Model
const INITIAL_DATA = {
  "appName": "Learnova",
  "appTagline": "Build Skills That Move Your Future Forward",
  "appDescription": "Discover practical tech courses, learn from experienced industry professionals, and build real-world skills.",
  "platformSettings": {
    "brandName": "Learnova",
    "currency": "USD ($)",
    "maintenanceMode": false
  },
  "categories": [
    {
      "id": "design",
      "name": "UI/UX Design",
      "icon": "layout",
      "count": 3,
      "description": "Master user research, wireframing, Figma, design systems, and interaction design."
    },
    {
      "id": "web-dev",
      "name": "Web Development",
      "icon": "code",
      "count": 3,
      "description": "Build modern, accessible, and responsive websites using modern HTML, CSS, JavaScript & React."
    },
    {
      "id": "data",
      "name": "Data Analytics",
      "icon": "bar-chart-2",
      "count": 2,
      "description": "Analyze real datasets, build interactive dashboards, and query with Python and SQL."
    },
    {
      "id": "ai",
      "name": "AI & Automation",
      "icon": "sparkles",
      "count": 2,
      "description": "Understand workflow automation, n8n, AI agents, prompt engineering, and digital workflows."
    },
    {
      "id": "security",
      "name": "Cybersecurity",
      "icon": "shield",
      "count": 1,
      "description": "Protect networks, understand threat vectors, ethical hacking fundamentals, and system hardening."
    },
    {
      "id": "project",
      "name": "Project Management",
      "icon": "briefcase",
      "count": 1,
      "description": "Drive tech products and projects from ideation to launch with agile frameworks, metrics, sprint planning, and roadmaps."
    },
    {
      "id": "software-eng",
      "name": "Software Engineer",
      "icon": "terminal",
      "count": 2,
      "description": "Master core computer science algorithms, system design patterns, Git, and robust backends."
    },
    {
      "id": "ai-ml",
      "name": "AI & Machine Learning",
      "icon": "cpu",
      "count": 2,
      "description": "Explore deep learning, neural networks, PyTorch, predictive models, and LLM development."
    }
  ],
  "learningPaths": [
    {
      "id": "path-designer",
      "title": "Become a Product Designer",
      "category": "UI/UX Design",
      "duration": "6 months",
      "hours": "32 total hours",
      "coursesCount": 3,
      "level": "Beginner to Advanced",
      "description": "From design thinking fundamentals to scalable design systems, master the end-to-end product design workflow.",
      "courses": [
        1,
        2,
        3
      ],
      "badge": "Highest Hired"
    },
    {
      "id": "path-frontend",
      "title": "Become a Frontend Developer",
      "category": "Web Development",
      "duration": "5 months",
      "hours": "48 total hours",
      "coursesCount": 3,
      "level": "Beginner to Pro",
      "description": "Master modern web development starting with fundamentals, deep JavaScript, and modern React architectures.",
      "courses": [
        4,
        5,
        6
      ],
      "badge": "Most Popular"
    },
    {
      "id": "path-data",
      "title": "Start a Career in Data Analytics",
      "category": "Data Analytics",
      "duration": "4 months",
      "hours": "32 total hours",
      "coursesCount": 2,
      "level": "Beginner Friendly",
      "description": "Harness Python, SQL, and Excel to clean messy datasets, draw statistical conclusions, and build predictive dashboards.",
      "courses": [
        7,
        8
      ],
      "badge": "High Growth"
    },
    {
      "id": "path-ai",
      "title": "Learn AI & Workflow Automation",
      "category": "AI & Automation",
      "duration": "3 months",
      "hours": "18 total hours",
      "coursesCount": 2,
      "level": "Intermediate",
      "description": "Understand foundational AI principles and construct production-ready automated agents with n8n and LLMs.",
      "courses": [
        9,
        10
      ],
      "badge": "Trending"
    },
    {
      "id": "path-security",
      "title": "Become a Cybersecurity Analyst",
      "category": "Cybersecurity",
      "duration": "4 months",
      "hours": "15 total hours",
      "coursesCount": 1,
      "level": "Beginner to Intermediate",
      "description": "Build foundational defensive security skills, packet inspection, identity verification, and security auditing.",
      "courses": [
        11
      ],
      "badge": "High Demand"
    }
  ],
  "instructors": [
    {
      "id": "inst-1",
      "name": "Sarah Chen",
      "role": "Lead Product Designer & Design Systems Architect",
      "bio": "Former Staff Designer at Stripe and Airbnb. 12+ years designing consumer interfaces and mentoring over 15,000 students worldwide.",
      "avatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face",
      "rating": 4.9,
      "studentsCount": 14800,
      "coursesCount": 3,
      "verified": true
    },
    {
      "id": "inst-2",
      "name": "Marcus Rodriguez",
      "role": "Principal Frontend Engineer",
      "bio": "Core contributor to open-source UI libraries. Over a decade of experience engineering enterprise-grade single page applications and reactive architectures.",
      "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      "rating": 4.8,
      "studentsCount": 18200,
      "coursesCount": 3,
      "verified": true
    },
    {
      "id": "inst-3",
      "name": "Dr. Elena Rostova",
      "role": "Lead Data Scientist & Researcher",
      "bio": "PhD in Computational Mathematics. Specializes in practical database modeling, statistical algorithms, and teaching quantitative analytics.",
      "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face",
      "rating": 4.8,
      "studentsCount": 11400,
      "coursesCount": 2,
      "verified": true
    },
    {
      "id": "inst-4",
      "name": "Aiden Thorne",
      "role": "AI Workflow Architect & Systems Consultant",
      "bio": "Consults Fortune 500 automation teams on deploying generative models, low-code n8n pipelines, and multi-agent systems.",
      "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
      "rating": 4.9,
      "studentsCount": 9600,
      "coursesCount": 2,
      "verified": true
    },
    {
      "id": "inst-5",
      "name": "Maya Lin",
      "role": "Information Security Architect",
      "bio": "CISSP, CEH. Over 10 years defending cloud networks, hardening servers, and training enterprise engineering security teams.",
      "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      "rating": 4.8,
      "studentsCount": 7800,
      "coursesCount": 1,
      "verified": true
    },
    {
      "id": "inst-6",
      "name": "James Wilson",
      "role": "VP of Product & Agile Coach",
      "bio": "Former Head of Product at early-stage tech unicorns. Passionate about user-centric product discovery, business roadmaps, and lean delivery.",
      "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      "rating": 4.8,
      "studentsCount": 6500,
      "coursesCount": 1,
      "verified": true
    }
  ],
  "courses": [
    {
      "id": 1,
      "title": "Introduction to UI/UX Design",
      "slug": "intro-ui-ux-design",
      "description": "Master foundational UI/UX design principles. Learn user empathy, conducting field research, wireframing, and creating responsive interface systems.",
      "category": "UI/UX Design",
      "categoryId": "design",
      "instructorId": "inst-1",
      "instructorName": "Sarah Chen",
      "instructorAvatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face",
      "level": "Beginner",
      "duration": "7 hours",
      "durationHours": 7,
      "rating": 4.8,
      "reviewCount": 384,
      "enrolledCount": 2450,
      "price": 0,
      "originalPrice": 0,
      "isFree": true,
      "status": "published",
      "featured": true,
      "badge": "Free Starter",
      "thumbnail": "https://images.unsplash.com/photo-1561070791-36a4b98e17b0?w=600&h=340&fit=crop",
      "whatYouWillLearn": [
        "Conduct user research interviews and derive actionable empathy maps",
        "Synthesize customer journeys, user personas, and flowcharts",
        "Create low-fidelity paper wireframes and high-fidelity digital mockups",
        "Master typography hierarchy, 8pt spatial grids, and WCAG contrast rules",
        "Build reusable UI components and interactive prototypes in Figma",
        "Conduct remote usability tests and iterate based on quantitative feedback"
      ],
      "requirements": [
        "A laptop or desktop computer with internet access",
        "No previous design or drawing experience required",
        "A free Figma account"
      ],
      "whoFor": "Aspiring designers, software engineers seeking product design skills, and digital product managers.",
      "modules": [
        {
          "id": "m1",
          "title": "Module 1: Foundations of User Experience",
          "duration": "2h 30m",
          "resources": [
            {
              "title": "User-Empathy-Interview-Guide.pdf",
              "type": "resource",
              "url": "https://example.com/guide.pdf"
            },
            {
              "title": "Persona-Template-Figma.fig",
              "type": "resource",
              "url": "https://example.com/template.fig"
            }
          ],
          "lessons": [
            {
              "id": "l1-1",
              "title": "Welcome & Understanding UX vs UI",
              "duration": "14m",
              "description": "Learn the crucial differences between UX problem solving and UI visual design.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l1-2",
              "title": "The 5 Stages of Design Thinking",
              "duration": "18m",
              "description": "Discover the non-linear iterative loop: Empathize, Define, Ideate, Prototype, Test.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l1-3",
              "title": "User Research & Empathy Mapping",
              "duration": "25m",
              "description": "Synthesize real customer interviews into Says, Thinks, Does, Feels quadrants.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            },
            {
              "id": "l1-4",
              "title": "Defining Problem Statements & POV",
              "duration": "16m",
              "description": "Transform raw interview observations into actionable How-Might-We statements.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
            }
          ]
        },
        {
          "id": "m2",
          "title": "Module 2: Information Architecture & Wireframing",
          "duration": "3h 40m",
          "resources": [
            {
              "title": "Wireframe-Component-Kit.fig",
              "type": "resource",
              "url": "https://example.com/kit.fig"
            }
          ],
          "lessons": [
            {
              "id": "l1-5",
              "title": "Card Sorting & User Flows",
              "duration": "20m",
              "description": "Structure intuitive navigation paths and site taxonomies.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
            },
            {
              "id": "l1-6",
              "title": "Paper Wireframing Techniques",
              "duration": "28m",
              "description": "Rapid ideation methods using Crazy 8s and low-fidelity paper sketches.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4"
            },
            {
              "id": "l1-7",
              "title": "Digital Wireframes in Figma",
              "duration": "35m",
              "description": "Translate paper sketches into crisp grayscale digital wireframes.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
            },
            {
              "id": "l1-8",
              "title": "Usability Testing Your Wireframes",
              "duration": "22m",
              "description": "Run think-aloud usability testing sessions on early concepts.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
            }
          ]
        },
        {
          "id": "m3",
          "title": "Module 3: Visual Design & Design Systems",
          "duration": "4h 05m",
          "resources": [
            {
              "title": "Accessible-Color-Tokens.json",
              "type": "resource",
              "url": "https://example.com/tokens.json"
            }
          ],
          "lessons": [
            {
              "id": "l1-9",
              "title": "Color Theory & Accessible Contrast Ratios",
              "duration": "25m",
              "description": "Apply the 60-30-10 color rule and verify WCAG AA 4.5:1 standards.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4"
            },
            {
              "id": "l1-10",
              "title": "Typography Hierarchies & Pairings",
              "duration": "30m",
              "description": "Establish modular type scales for headings, body, and micro-copy.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
            },
            {
              "id": "l1-11",
              "title": "Auto-Layout & Reusable Components",
              "duration": "45m",
              "description": "Create responsive buttons, cards, and input fields that stretch gracefully.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"
            },
            {
              "id": "l1-12",
              "title": "Building an Interactive Clickable Prototype",
              "duration": "40m",
              "description": "Link frames with smart animations, overlays, and page transitions.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l1-13",
              "title": "Design Handoff & Developer Collaboration",
              "duration": "20m",
              "description": "Document design tokens, asset exports, and developer inspect specs.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l1-14",
              "title": "Final Project Submission & Capstone",
              "duration": "25m",
              "description": "Package your full case study ready for your UX design portfolio.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q1",
          "question": "What is the primary objective of the 'Empathize' stage in Design Thinking?",
          "options": [
            "Building code prototypes for production",
            "Gaining an empathetic understanding of the user's needs and pain points",
            "Designing final visual graphics and logo branding",
            "Performing automated performance testing"
          ],
          "correct": 1,
          "explanation": "The Empathize stage centers on observing, engaging with, and understanding users without bias to discover their real needs."
        },
        {
          "id": "q2",
          "question": "Which contrast ratio is the minimum required by WCAG AA standards for normal body text?",
          "options": [
            "2.5:1",
            "3.0:1",
            "4.5:1",
            "7.0:1"
          ],
          "correct": 2,
          "explanation": "WCAG 2.1 Level AA requires a contrast ratio of at least 4.5:1 for normal text (under 18pt regular)."
        },
        {
          "id": "q3",
          "question": "What distinguishes a low-fidelity wireframe from a high-fidelity mockup?",
          "options": [
            "Low-fidelity wireframes focus on structural layout and content flow rather than color and typography",
            "Low-fidelity wireframes contain full production code",
            "High-fidelity mockups are drawn exclusively on paper",
            "There is no functional difference"
          ],
          "correct": 0,
          "explanation": "Low-fidelity wireframes intentionally strip out styling so stakeholders evaluate layout and information flow first."
        },
        {
          "id": "q4",
          "question": "What does the 8pt grid system primarily solve in interface design?",
          "options": [
            "It limits the maximum file size in Figma",
            "It ensures consistent spacing rhythm and scalable density across screen resolutions",
            "It replaces the need for typography scales",
            "It automatically generates CSS colors"
          ],
          "correct": 1,
          "explanation": "The 8pt spatial grid establishes proportional, clean increments (8, 16, 24, 32, 48) that render sharply on diverse displays."
        },
        {
          "id": "q5",
          "question": "When conducting usability testing, what is the best practice for observer behavior?",
          "options": [
            "Explain exactly how the UI works before the user starts",
            "Stay quiet, observe natural interactions, and ask open-ended questions like 'What do you expect to happen next?'",
            "Correct user mistakes immediately",
            "Click the buttons for the participant"
          ],
          "correct": 1,
          "explanation": "Observers should avoid leading the participant and allow realistic friction to reveal underlying UX flaws."
        }
      ],
      "lessonsCount": 14
    },
    {
      "id": 2,
      "title": "Complete Figma for Beginners",
      "slug": "complete-figma-beginners",
      "description": "From blank canvas to production-ready design files. Learn Auto Layout 5.0, component variants, variables, and modern prototyping.",
      "category": "UI/UX Design",
      "categoryId": "design",
      "instructorId": "inst-1",
      "instructorName": "Sarah Chen",
      "instructorAvatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face",
      "level": "Beginner",
      "duration": "6 hours",
      "durationHours": 6,
      "rating": 4.7,
      "reviewCount": 290,
      "enrolledCount": 1840,
      "price": 49,
      "originalPrice": 89,
      "isFree": false,
      "status": "published",
      "featured": true,
      "badge": "Best Seller",
      "thumbnail": "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=600&h=340&fit=crop",
      "whatYouWillLearn": [
        "Figma interface, canvas navigation, vector networks, and layer constraints",
        "Master nested Auto Layout for truly responsive multi-device frames",
        "Construct atomic design tokens using Figma Variables for Light & Dark modes",
        "Architect interactive component variants with component properties",
        "Animate micro-interactions with Smart Animate and interactive components"
      ],
      "requirements": [
        "Basic computer literacy",
        "A free Figma account installed or in browser"
      ],
      "whoFor": "Beginners wanting to quickly master industry-standard UI software.",
      "modules": [
        {
          "id": "m1",
          "title": "Module 1: Figma Core Essentials",
          "duration": "2h 30m",
          "resources": [
            {
              "title": "Figma-Keyboard-Shortcuts-Cheatsheet.pdf",
              "type": "resource",
              "url": "https://example.com/shortcuts.pdf"
            }
          ],
          "lessons": [
            {
              "id": "l2-1",
              "title": "Figma Workspace & Tool Overview",
              "duration": "18m",
              "description": "Tour the canvas, toolbars, properties panel, and page hierarchy.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l2-2",
              "title": "Vector Networks & Pen Tool Deep Dive",
              "duration": "25m",
              "description": "Design custom icons and curves using Figma's unique branching vector points.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l2-3",
              "title": "Frames, Groups, & Layout Grids",
              "duration": "22m",
              "description": "Understand why frames beat groups for clipping, layout grids, and nesting.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            },
            {
              "id": "l2-4",
              "title": "Typography Styles & Color Swatches",
              "duration": "20m",
              "description": "Create reusable shared color and type styles across project files.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
            }
          ]
        },
        {
          "id": "m2",
          "title": "Module 2: Auto Layout Mastery & Component Systems",
          "duration": "3h 15m",
          "resources": [
            {
              "title": "Auto-Layout-Practice-Playground.fig",
              "type": "resource",
              "url": "https://example.com/autolayout.fig"
            }
          ],
          "lessons": [
            {
              "id": "l2-5",
              "title": "Auto Layout Direction, Padding & Gap",
              "duration": "32m",
              "description": "Configure horizontal and vertical stacks with individual padding controls.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
            },
            {
              "id": "l2-6",
              "title": "Min/Max Dimensions & Wrapping in Auto Layout",
              "duration": "28m",
              "description": "Build responsive tag clouds and product cards using wrap and bounds.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4"
            },
            {
              "id": "l2-7",
              "title": "Component Sets, Variants, and Boolean Props",
              "duration": "45m",
              "description": "Group button states (default, hover, pressed, disabled) with boolean flags.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
            },
            {
              "id": "l2-8",
              "title": "Component Slot Architecture",
              "duration": "25m",
              "description": "Build flexible modal and card templates with swappable instance slots.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
            }
          ]
        },
        {
          "id": "m3",
          "title": "Module 3: Variables, Dark Mode & Smart Animate",
          "duration": "2h 45m",
          "resources": [
            {
              "title": "Design-Tokens-Light-Dark.fig",
              "type": "resource",
              "url": "https://example.com/tokens.fig"
            }
          ],
          "lessons": [
            {
              "id": "l2-9",
              "title": "Design Variables: Colors, Numbers, & Strings",
              "duration": "35m",
              "description": "Define theme modes and spatial variable collections.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4"
            },
            {
              "id": "l2-10",
              "title": "Configuring Instant Dark Mode Switching",
              "duration": "25m",
              "description": "Switch an entire app mockup between light and dark modes with one click.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
            },
            {
              "id": "l2-11",
              "title": "Smart Animate & Micro-interactions",
              "duration": "35m",
              "description": "Animate dropdown menus, sliding sidebars, and toggle switches seamlessly.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"
            },
            {
              "id": "l2-12",
              "title": "Exporting Assets & Dev Mode Inspections",
              "duration": "20m",
              "description": "Generate SVG, WebP, and PNG assets and annotate specs in Dev Mode.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q1",
          "question": "What does Auto Layout in Figma primarily enable?",
          "options": [
            "Automatic spell-checking of text layers",
            "Dynamic button resizing and responsive stacking based on content",
            "Automatic vector rasterization",
            "Direct code export to assembly"
          ],
          "correct": 1,
          "explanation": "Auto Layout allows UI elements to expand, wrap, and adapt fluidly as internal text or nesting shifts."
        },
        {
          "id": "q2",
          "question": "What is the primary benefit of Figma Variables over basic color styles?",
          "options": [
            "Variables can support multiple modes (such as Light and Dark) within the same collection",
            "Variables only work on text layers",
            "Variables automatically publish files to social media",
            "Variables reduce memory usage by 90%"
          ],
          "correct": 0,
          "explanation": "Figma Variables allow multi-mode token switching (e.g. Light/Dark or Brand A/Brand B) on the same component instances."
        },
        {
          "id": "q3",
          "question": "How does 'Smart Animate' determine which layers to transition smoothly between two frames?",
          "options": [
            "It matches layers with identical names and layer hierarchy in both frames",
            "It randomly fades between frames",
            "It uses AI image generation to guess shapes",
            "It requires layers to be grouped into bitmaps"
          ],
          "correct": 0,
          "explanation": "Smart Animate interpolates properties (position, scale, opacity) between matching layers that share the exact same layer name."
        },
        {
          "id": "q4",
          "question": "What does a Boolean Component Property allow an author to do in the properties panel?",
          "options": [
            "Toggle the visibility of a layer (like an icon) on or off with a simple switch",
            "Calculate mathematical formulas",
            "Delete the parent component",
            "Change the frame background to red"
          ],
          "correct": 0,
          "explanation": "Boolean properties link layer visibility to a clean true/false toggle in the component instance inspector."
        },
        {
          "id": "q5",
          "question": "When should you use 'Fill Container' sizing on an Auto Layout child layer?",
          "options": [
            "When you want the child layer to stretch to occupy all available space within the parent frame",
            "When you want the child layer to ignore parent width completely",
            "When you want fixed 100px width",
            "When creating a circular avatar"
          ],
          "correct": 0,
          "explanation": "'Fill Container' makes the child element dynamically expand to occupy all remaining width or height in the parent frame."
        }
      ],
      "lessonsCount": 12
    },
    {
      "id": 3,
      "title": "Advanced Product Design & Design Systems",
      "slug": "advanced-product-design",
      "description": "Scale design across multi-brand enterprise platforms. Governance, token architectures, complex multi-state flows, and business KPIs.",
      "category": "UI/UX Design",
      "categoryId": "design",
      "instructorId": "inst-1",
      "instructorName": "Sarah Chen",
      "instructorAvatar": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face",
      "level": "Advanced",
      "duration": "6 hours",
      "durationHours": 6,
      "rating": 4.9,
      "reviewCount": 175,
      "enrolledCount": 980,
      "price": 89,
      "originalPrice": 129,
      "isFree": false,
      "status": "published",
      "featured": false,
      "badge": "Advanced",
      "thumbnail": "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=600&h=340&fit=crop",
      "whatYouWillLearn": [
        "Architect enterprise design systems with multi-tiered design tokens",
        "Lead cross-functional design critiques and establish documentation governance",
        "Tie UX redesigns directly to business metrics: LTV, churn reduction, conversion",
        "Design complex enterprise data tables, filtering engines, and modal flows"
      ],
      "requirements": [
        "Figma proficiency and at least 1 year of design experience"
      ],
      "whoFor": "Mid-level to Senior product designers wanting to step up to Lead or Staff levels.",
      "modules": [
        {
          "id": "m1",
          "title": "Module 1: Design System Architecture & Tokens",
          "duration": "4h 00m",
          "resources": [
            {
              "title": "Design-Tokens-Schema-Spec.json",
              "type": "resource",
              "url": "https://example.com/spec.json"
            }
          ],
          "lessons": [
            {
              "id": "l3-1",
              "title": "Token Taxonomy: Global, Semantic, & Component",
              "duration": "35m",
              "description": "Design resilient token structures that translate cleanly to CSS custom properties.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l3-2",
              "title": "Syncing Tokens with Git & CI/CD",
              "duration": "40m",
              "description": "Automate token synchronization from Figma to code via Style Dictionary pipelines.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l3-3",
              "title": "Multi-Brand Theme Architecture",
              "duration": "30m",
              "description": "Support white-label enterprise products across distinct corporate palettes.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            }
          ]
        },
        {
          "id": "m2",
          "title": "Module 2: Complex Enterprise Data Interfaces",
          "duration": "4h 30m",
          "resources": [
            {
              "title": "Enterprise-Data-Table-Kit.fig",
              "type": "resource",
              "url": "https://example.com/table.fig"
            }
          ],
          "lessons": [
            {
              "id": "l3-4",
              "title": "Dense Data Tables & Column Pinning",
              "duration": "40m",
              "description": "Design multi-column enterprise tables with sorting, sticky headers, and density toggles.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
            },
            {
              "id": "l3-5",
              "title": "Faceted Search & Multi-Criteria Filtering",
              "duration": "35m",
              "description": "Create intuitive filtering systems for catalog datasets with millions of records.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
            },
            {
              "id": "l3-6",
              "title": "Batch Actions & Bulk Selection UX",
              "duration": "28m",
              "description": "Design safe bulk manipulation workflows with contextual status bars and confirmation dialogs.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4"
            },
            {
              "id": "l3-7",
              "title": "Error Recovery & Inline Data Validation",
              "duration": "30m",
              "description": "Implement non-destructive validation patterns and reversible undo actions.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
            }
          ]
        },
        {
          "id": "m3",
          "title": "Module 3: Design Governance & Business Impact",
          "duration": "3h 45m",
          "resources": [
            {
              "title": "Design-System-Contribution-RFC.docx",
              "type": "resource",
              "url": "https://example.com/rfc.docx"
            }
          ],
          "lessons": [
            {
              "id": "l3-8",
              "title": "Establishing Contribution Models (RFCs)",
              "duration": "32m",
              "description": "Create sustainable processes for engineering teams to propose system components.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
            },
            {
              "id": "l3-9",
              "title": "Measuring System Adoption with Analytics",
              "duration": "25m",
              "description": "Track component usage, detach rates, and velocity impact across codebases.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4"
            },
            {
              "id": "l3-10",
              "title": "Executive Storytelling & UX ROI Presentation",
              "duration": "35m",
              "description": "Frame design infrastructure investments in language that C-level executives respect.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q1",
          "question": "In token taxonomy, what is a Semantic Token?",
          "options": [
            "A raw hex value like #2563EB",
            "A context-aware token like color-surface-interactive that maps to global tokens",
            "A CSS media query",
            "An image asset reference"
          ],
          "correct": 1,
          "explanation": "Semantic tokens convey intent (e.g., surface-primary, text-muted) rather than raw literal values."
        },
        {
          "id": "q2",
          "question": "What is an RFC process in design system governance?",
          "options": [
            "Request for Comments — a structured proposal mechanism for adding or modifying shared components",
            "Remote File Control",
            "Random Focus Check",
            "Recursive Font Configuration"
          ],
          "correct": 0,
          "explanation": "RFC (Request For Comments) enables any team member to suggest changes or new patterns transparently."
        },
        {
          "id": "q3",
          "question": "When designing high-density data tables, how should sticky (pinned) columns be visually indicated?",
          "options": [
            "With blinking animation",
            "With a subtle vertical drop shadow or divider indicating depth above scrollable content",
            "By hiding adjacent columns",
            "By increasing font size to 32px"
          ],
          "correct": 1,
          "explanation": "A subtle vertical elevation shadow or border provides an intuitive affordance of frozen content during horizontal scroll."
        },
        {
          "id": "q4",
          "question": "What does 'component detach rate' measure in design system analytics?",
          "options": [
            "How often designers unlink instances to modify them, signaling missing variants or design friction",
            "How fast the user's internet is",
            "The number of colors in the file",
            "The CPU temperature of the machine"
          ],
          "correct": 0,
          "explanation": "High detach rates highlight components that fail to accommodate real-world edge cases, triggering system improvements."
        },
        {
          "id": "q5",
          "question": "What is the primary objective of destructive action confirmation dialogs?",
          "options": [
            "To force users to read advertisements",
            "To introduce appropriate friction and prevent accidental irreversible data loss",
            "To delay application load time",
            "To test user typing speed"
          ],
          "correct": 1,
          "explanation": "Confirmation dialogs ensure intentionality on critical irreversible operations (e.g. deleting an enterprise database)."
        }
      ],
      "lessonsCount": 10
    },
    {
      "id": 4,
      "title": "HTML and CSS Fundamentals",
      "slug": "html-css-fundamentals",
      "description": "Build robust, semantic, modern web pages from scratch. Learn Flexbox, CSS Grid, responsive design, animations, and clean semantic markup.",
      "category": "Web Development",
      "categoryId": "web-dev",
      "instructorId": "inst-2",
      "instructorName": "Marcus Rodriguez",
      "instructorAvatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
      "level": "Beginner",
      "duration": "7 hours",
      "durationHours": 7,
      "rating": 4.6,
      "reviewCount": 420,
      "enrolledCount": 3420,
      "price": 0,
      "originalPrice": 0,
      "isFree": true,
      "status": "published",
      "featured": true,
      "badge": "Free Starter",
      "thumbnail": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=340&fit=crop",
      "whatYouWillLearn": [
        "Structure semantic HTML5 documents for maximum SEO and screen reader accessibility",
        "Master the CSS Box Model, specificity, and cascading rules",
        "Build fluid layouts using Flexbox and two-dimensional CSS Grid",
        "Implement responsive breakpoints and fluid clamp() typography",
        "Create lightweight CSS micro-animations and smooth transitions"
      ],
      "requirements": [
        "A computer with a web browser and a text editor like VS Code"
      ],
      "whoFor": "Complete beginners wanting to start coding for the web.",
      "modules": [
        {
          "id": "m1",
          "title": "Module 1: Semantic HTML5 Markup",
          "duration": "3h 30m",
          "resources": [
            {
              "title": "HTML5-Semantic-Cheat-Sheet.pdf",
              "type": "resource",
              "url": "https://example.com/html5.pdf"
            }
          ],
          "lessons": [
            {
              "id": "l4-1",
              "title": "HTML5 Document Structure & Metadata",
              "duration": "20m",
              "description": "Set up the doctype, viewport tags, charset, and meta descriptions.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l4-2",
              "title": "Semantic Tags: section, article, nav, aside",
              "duration": "25m",
              "description": "Replace generic divs with meaningful landmarks for screen readers and search engines.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l4-3",
              "title": "Accessible Forms, Labels, and Validation",
              "duration": "30m",
              "description": "Construct forms with input types, matching label 'for' attributes, and error states.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            },
            {
              "id": "l4-4",
              "title": "Media Elements: picture, img, and video",
              "duration": "22m",
              "description": "Implement responsive images with srcset and accessible alt text.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
            }
          ]
        },
        {
          "id": "m2",
          "title": "Module 2: CSS Layout: Flexbox & CSS Grid",
          "duration": "5h 15m",
          "resources": [
            {
              "title": "Flexbox-Grid-Visual-Guide.pdf",
              "type": "resource",
              "url": "https://example.com/flexbox.pdf"
            }
          ],
          "lessons": [
            {
              "id": "l4-5",
              "title": "The Box Model & Margin Collapsing",
              "duration": "30m",
              "description": "Understand box-sizing: border-box, padding, borders, and margins.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
            },
            {
              "id": "l4-6",
              "title": "CSS Specificity, Inheritance, & Cascade",
              "duration": "25m",
              "description": "Master specificity scoring (inline, ID, class, element) and CSS layers.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4"
            },
            {
              "id": "l4-7",
              "title": "Flexbox: Aligning along Main & Cross Axes",
              "duration": "45m",
              "description": "Master justify-content, align-items, flex-grow, and flex-shrink.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
            },
            {
              "id": "l4-8",
              "title": "CSS Grid: Fractional units & template areas",
              "duration": "50m",
              "description": "Build 2D page layouts with grid-template-columns, fr units, and named grid areas.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
            }
          ]
        },
        {
          "id": "m3",
          "title": "Module 3: Responsive Design & Modern CSS",
          "duration": "3h 45m",
          "resources": [
            {
              "title": "Responsive-CSS-Starter-Template.zip",
              "type": "resource",
              "url": "https://example.com/template.zip"
            }
          ],
          "lessons": [
            {
              "id": "l4-9",
              "title": "Mobile-First Media Queries & Breakpoints",
              "duration": "30m",
              "description": "Structure CSS starting from 360px mobile view up to 1440px desktop screens.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4"
            },
            {
              "id": "l4-10",
              "title": "Fluid Typography with clamp(), min(), and max()",
              "duration": "25m",
              "description": "Eliminate jittery font-size media queries using responsive clamp formulas.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
            },
            {
              "id": "l4-11",
              "title": "CSS Custom Properties & Dark Mode",
              "duration": "30m",
              "description": "Implement modern :root CSS variables and prefers-color-scheme toggles.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"
            },
            {
              "id": "l4-12",
              "title": "Capstone: Responsive Portfolio Project",
              "duration": "40m",
              "description": "Build and deploy a complete production-ready landing page.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q1",
          "question": "Which CSS layout module is explicitly designed for two-dimensional layouts (rows and columns simultaneously)?",
          "options": [
            "Float",
            "Flexbox",
            "CSS Grid",
            "Inline-Block"
          ],
          "correct": 2,
          "explanation": "CSS Grid is a 2D layout system handling rows and columns, whereas Flexbox is primarily 1D."
        },
        {
          "id": "q2",
          "question": "What does `box-sizing: border-box` do in CSS?",
          "options": [
            "It adds an extra border around the entire window",
            "It includes padding and border within the specified element's total width and height",
            "It hides overflow content",
            "It forces text to display in bold uppercase"
          ],
          "correct": 1,
          "explanation": "With `border-box`, setting an element width to 300px means padding and borders are absorbed inside the 300px."
        },
        {
          "id": "q3",
          "question": "Which HTML5 semantic element is best suited for self-contained, independently distributable content like a blog post or news card?",
          "options": [
            "<section>",
            "<div>",
            "<article>",
            "<aside>"
          ],
          "correct": 2,
          "explanation": "<article> represents independent content that makes conceptual sense on its own if syndicated or shared."
        },
        {
          "id": "q4",
          "question": "In the CSS rule `clamp(1rem, 2.5vw, 2rem)`, what does `2.5vw` represent?",
          "options": [
            "The minimum allowed value",
            "The preferred flexible fluid value that scales with viewport width",
            "The maximum allowed value",
            "The duration of the transition"
          ],
          "correct": 1,
          "explanation": "In clamp(min, val, max), the second argument is the preferred value that adapts to screen changes."
        },
        {
          "id": "q5",
          "question": "Why should you always pair an `<input>` element with a corresponding `<label>` tag using the `for` and `id` attributes?",
          "options": [
            "It improves SEO ranking by 50%",
            "It ensures screen readers announce the input purpose and enlarges the clickable tap target",
            "It is required by JavaScript compilers",
            "It changes the font color to blue"
          ],
          "correct": 1,
          "explanation": "Matching label associations allow assistive technologies to read fields accurately and let users click labels to focus inputs."
        }
      ],
      "lessonsCount": 12
    },
    {
      "id": 5,
      "title": "JavaScript for Beginners: From Syntax to DOM",
      "slug": "javascript-for-beginners",
      "description": "Learn modern ES6+ JavaScript. Variables, data structures, array methods, asynchronous programming, fetch API, and interactive DOM manipulation.",
      "category": "Web Development",
      "categoryId": "web-dev",
      "instructorId": "inst-2",
      "instructorName": "Marcus Rodriguez",
      "instructorAvatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
      "level": "Beginner",
      "duration": "8 hours",
      "durationHours": 8,
      "rating": 4.7,
      "reviewCount": 310,
      "enrolledCount": 2890,
      "price": 39,
      "originalPrice": 79,
      "isFree": false,
      "status": "published",
      "featured": true,
      "badge": "Popular",
      "thumbnail": "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=340&fit=crop",
      "whatYouWillLearn": [
        "Core JavaScript types, scope, closures, and modern ES6+ destructuring",
        "Harness functional array methods: map, filter, reduce, find, some",
        "Handle asynchronous actions with Promises and Async/Await cleanly",
        "Select, modify, and animate DOM elements on user clicks and inputs",
        "Communicate with RESTful APIs using the native Fetch API"
      ],
      "requirements": [
        "Basic HTML & CSS knowledge"
      ],
      "whoFor": "Beginners wanting to bring static web pages to life with client-side code.",
      "modules": [
        {
          "id": "m1",
          "title": "Module 1: Language Fundamentals & Data Structures",
          "duration": "4h 45m",
          "resources": [
            {
              "title": "Modern-JS-Array-Methods-Cheatsheet.pdf",
              "type": "resource",
              "url": "https://example.com/arrays.pdf"
            }
          ],
          "lessons": [
            {
              "id": "l5-1",
              "title": "Variables: let, const, & Primitive Types",
              "duration": "25m",
              "description": "Understand block scoping, reassignments, and fundamental data primitives.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l5-2",
              "title": "Functions, Arrow Syntax, & Closures",
              "duration": "35m",
              "description": "Master function declarations, expressions, lexical this, and state preservation.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l5-3",
              "title": "Objects & Array Destructuring",
              "duration": "30m",
              "description": "Unpack nested data structures and assign defaults with clean ES6 syntax.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            },
            {
              "id": "l5-4",
              "title": "Array Iteration: map, filter, & reduce",
              "duration": "40m",
              "description": "Transform, sanitize, and aggregate collections without imperative for-loops.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
            },
            {
              "id": "l5-5",
              "title": "Error Handling with try / catch / finally",
              "duration": "20m",
              "description": "Gracefully catch runtime exceptions and avoid unhandled crashes.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
            }
          ]
        },
        {
          "id": "m2",
          "title": "Module 2: DOM Manipulation & User Events",
          "duration": "5h 10m",
          "resources": [
            {
              "title": "DOM-Event-Listener-Cookbook.js",
              "type": "resource",
              "url": "https://example.com/dom.js"
            }
          ],
          "lessons": [
            {
              "id": "l5-6",
              "title": "Querying the DOM: querySelector & querySelectorAll",
              "duration": "25m",
              "description": "Select elements by class, ID, attribute, and pseudo-selector.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4"
            },
            {
              "id": "l5-7",
              "title": "Modifying Elements, Attributes, & ClassList",
              "duration": "30m",
              "description": "Dynamically alter textContent, innerHTML, setAttribute, and class toggles.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
            },
            {
              "id": "l5-8",
              "title": "Event Listeners & Event Delegation",
              "duration": "45m",
              "description": "Handle clicks, keyboard shortcuts, and capture events efficiently on parent containers.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
            },
            {
              "id": "l5-9",
              "title": "Creating & Appending Dynamic Elements",
              "duration": "35m",
              "description": "Construct elements with createElement, DocumentFragment, and remove child nodes.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4"
            },
            {
              "id": "l5-10",
              "title": "Form Validation & e.preventDefault()",
              "duration": "28m",
              "description": "Intercept standard form submissions to validate data on the client side.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
            }
          ]
        },
        {
          "id": "m3",
          "title": "Module 3: Asynchronous JavaScript & APIs",
          "duration": "5h 30m",
          "resources": [
            {
              "title": "Fetch-API-Patterns-Starter.zip",
              "type": "resource",
              "url": "https://example.com/fetch.zip"
            }
          ],
          "lessons": [
            {
              "id": "l5-11",
              "title": "The Event Loop, Microtasks & Callbacks",
              "duration": "30m",
              "description": "Understand how the single-threaded JavaScript runtime executes async operations.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"
            },
            {
              "id": "l5-12",
              "title": "Promises: Resolving, Rejecting, & Chaining",
              "duration": "35m",
              "description": "Master Promise constructor, .then, .catch, and Promise.all.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l5-13",
              "title": "Modern Async / Await Syntax",
              "duration": "35m",
              "description": "Write clean, readable synchronous-looking asynchronous code.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l5-14",
              "title": "Fetching Remote JSON Data & Rendering Feeds",
              "duration": "45m",
              "description": "Query external REST endpoints and render interactive cards with error handling.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q1",
          "question": "What is the primary difference between `const` and `let` in modern JavaScript?",
          "options": [
            "`const` prevents reassignment of the variable identifier, whereas `let` allows it",
            "`const` variables are global only",
            "`let` cannot be used inside loops",
            "`const` automatically freezes nested objects"
          ],
          "correct": 0,
          "explanation": "`const` creates an immutable binding, preventing variable reassignment, though object properties can still mutate."
        },
        {
          "id": "q2",
          "question": "What does `Array.prototype.map()` return?",
          "options": [
            "The first matching element",
            "A new array containing the results of calling a provided function on every element",
            "A single accumulated number",
            "A boolean flag"
          ],
          "correct": 1,
          "explanation": "`map()` produces a brand-new array of equal length with each element transformed by the callback."
        },
        {
          "id": "q3",
          "question": "What is the role of `e.preventDefault()` inside a form submit event handler?",
          "options": [
            "It disables JavaScript on the webpage",
            "It stops the browser from refreshing or navigating away, allowing client-side JS handling",
            "It clears all input text fields automatically",
            "It submits the form twice"
          ],
          "correct": 1,
          "explanation": "`e.preventDefault()` suppresses default browser submission behaviors, enabling Single Page App interactions."
        },
        {
          "id": "q4",
          "question": "How do `async/await` functions handle errors from rejected Promises?",
          "options": [
            "By using standard `try...catch` statement blocks",
            "They cannot handle errors",
            "By reloading the web page",
            "By sending an alert to the operating system"
          ],
          "correct": 0,
          "explanation": "A rejected Promise awaited inside an `async` function throws an error that can be caught with `try...catch`."
        },
        {
          "id": "q5",
          "question": "What is 'Event Delegation' in DOM programming?",
          "options": [
            "Attaching a single event listener to a parent element to manage events bubbling from multiple child elements",
            "Assigning every button its own unique thread",
            "Removing all events when the mouse leaves the browser",
            "Calling an API on another server"
          ],
          "correct": 0,
          "explanation": "Event delegation leverages event bubbling to handle actions from many dynamic children at a single parent listener."
        }
      ],
      "lessonsCount": 14
    },
    {
      "id": 6,
      "title": "Modern Frontend Development with React",
      "slug": "modern-frontend-react",
      "description": "Master React 19 component architecture. Hooks (useState, useEffect, useMemo, custom hooks), component composition, state management, and routing.",
      "category": "Web Development",
      "categoryId": "web-dev",
      "instructorId": "inst-2",
      "instructorName": "Marcus Rodriguez",
      "instructorAvatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
      "level": "Intermediate",
      "duration": "9 hours",
      "durationHours": 9,
      "rating": 4.9,
      "reviewCount": 512,
      "enrolledCount": 3890,
      "price": 79,
      "originalPrice": 119,
      "isFree": false,
      "status": "published",
      "featured": true,
      "badge": "Trending",
      "thumbnail": "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=340&fit=crop",
      "whatYouWillLearn": [
        "Understand the Virtual DOM, reconciliation, and JSX syntax rules",
        "Build modular reusable components with props and children composition",
        "Master essential hooks: useState, useEffect, useRef, and useMemo",
        "Architect custom hooks to separate UI presentation from business logic",
        "Implement client-side SPA routing and global state stores"
      ],
      "requirements": [
        "Solid JavaScript (ES6) knowledge and basic HTML/CSS"
      ],
      "whoFor": "Developers seeking to build high-performance modern web applications.",
      "modules": [
        {
          "id": "m1",
          "title": "Module 1: React Fundamentals & JSX Architecture",
          "duration": "5h 30m",
          "resources": [
            {
              "title": "React-Hooks-Mental-Model-Guide.pdf",
              "type": "resource",
              "url": "https://example.com/hooks.pdf"
            }
          ],
          "lessons": [
            {
              "id": "l6-1",
              "title": "React Mental Model & Component Trees",
              "duration": "25m",
              "description": "Understand declarative rendering and UI as a function of state.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l6-2",
              "title": "JSX Rules & Component Composition",
              "duration": "30m",
              "description": "Write valid JSX, pass props, and nest children elements.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l6-3",
              "title": "Managing Reactive State with useState",
              "duration": "40m",
              "description": "Declare state variables, trigger re-renders, and update array/object states immutably.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            },
            {
              "id": "l6-4",
              "title": "Conditional Rendering & Dynamic List Keys",
              "duration": "35m",
              "description": "Render dynamic lists and understand why unique persistent keys prevent rendering bugs.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
            },
            {
              "id": "l6-5",
              "title": "Lifting State Up & Controlled Form Inputs",
              "duration": "35m",
              "description": "Share state across sibling components through parent callbacks.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
            }
          ]
        },
        {
          "id": "m2",
          "title": "Module 2: Advanced Hooks & Side Effects",
          "duration": "6h 15m",
          "resources": [
            {
              "title": "Custom-Hooks-Library-Starter.zip",
              "type": "resource",
              "url": "https://example.com/starter.zip"
            }
          ],
          "lessons": [
            {
              "id": "l6-6",
              "title": "Side Effects with useEffect & Dependency Arrays",
              "duration": "45m",
              "description": "Synchronize components with external APIs and cleanup timers.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4"
            },
            {
              "id": "l6-7",
              "title": "Accessing the DOM & Persistent State with useRef",
              "duration": "30m",
              "description": "Focus elements and store values that persist without triggering re-renders.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
            },
            {
              "id": "l6-8",
              "title": "Performance Optimization: useMemo & useCallback",
              "duration": "40m",
              "description": "Memoize expensive calculations and avoid unnecessary child re-renders.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
            },
            {
              "id": "l6-9",
              "title": "Architecting Custom Reusable Hooks",
              "duration": "40m",
              "description": "Extract useFetch, useDebounce, and useLocalStorage hooks.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4"
            },
            {
              "id": "l6-10",
              "title": "Context API for Light State Management",
              "duration": "35m",
              "description": "Avoid prop drilling by injecting global themes and user sessions.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
            }
          ]
        },
        {
          "id": "m3",
          "title": "Module 3: Full-Stack App Architecture & Capstone",
          "duration": "5h 45m",
          "resources": [
            {
              "title": "E-Commerce-SPA-Capstone.zip",
              "type": "resource",
              "url": "https://example.com/capstone.zip"
            }
          ],
          "lessons": [
            {
              "id": "l6-11",
              "title": "Client Routing & Nested Layouts",
              "duration": "35m",
              "description": "Configure URL parameters, protected routes, and breadcrumbs.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"
            },
            {
              "id": "l6-12",
              "title": "Server State & Caching Patterns",
              "duration": "40m",
              "description": "Manage loading states, optimistic updates, and background refetching.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l6-13",
              "title": "Building an Interactive Product Catalog Capstone",
              "duration": "50m",
              "description": "Construct an end-to-end shopping catalog with cart state and checkout.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l6-14",
              "title": "Production Build, Testing, & Vercel Deployment",
              "duration": "30m",
              "description": "Run bundle analysis, lighthouse audits, and deploy live to edge CDNs.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q1",
          "question": "Why should you never mutate state directly in React (e.g. `state.items.push(x)`)?",
          "options": [
            "Direct mutation breaks JavaScript memory allocation",
            "React compares object references; without a new reference, re-renders won't trigger predictably",
            "It causes the browser window to close",
            "React requires variables to be stored in localStorage"
          ],
          "correct": 1,
          "explanation": "React relies on shallow reference equality checks. Returning a new object or array copy signals that a re-render is required."
        },
        {
          "id": "q2",
          "question": "When does the cleanup function returned from `useEffect` execute?",
          "options": [
            "Only when the browser tab closes",
            "Before the component re-runs the effect on dependency change, and upon component unmount",
            "Immediately when the file is saved",
            "Every 10 seconds"
          ],
          "correct": 1,
          "explanation": "The effect cleanup runs prior to executing the next effect cycle and immediately when the component leaves the DOM."
        },
        {
          "id": "q3",
          "question": "What is the primary role of the `key` prop when rendering dynamic lists in React?",
          "options": [
            "It styles the HTML list item",
            "It helps React identify which items have changed, been added, or removed during reconciliation",
            "It is sent to the server for authentication",
            "It encrypts the component props"
          ],
          "correct": 1,
          "explanation": "Keys give elements a stable identity across renders, preventing misplaced DOM state during reordering or deletion."
        },
        {
          "id": "q4",
          "question": "How does `useMemo` optimize React application performance?",
          "options": [
            "It caches the result of an expensive calculation between renders until dependencies change",
            "It speeds up internet connection bandwidth",
            "It automatically minimizes all images",
            "It compiles TypeScript to C++"
          ],
          "correct": 0,
          "explanation": "`useMemo` stores computed values so that heavy loops or calculations don't re-run on unrelated component re-renders."
        },
        {
          "id": "q5",
          "question": "What is 'Prop Drilling' in React, and how can it be avoided?",
          "options": [
            "Passing props through many intermediate components; solved via Context API or state libraries",
            "A tool for debugging CSS flexbox",
            "Writing too many unit tests",
            "Using nested ternary operators in JSX"
          ],
          "correct": 0,
          "explanation": "Prop drilling is passing data down multiple hierarchy layers that do not need it; Context API provides direct injection."
        }
      ],
      "lessonsCount": 14
    },
    {
      "id": 7,
      "title": "Python for Beginners: Practical Coding",
      "slug": "python-for-beginners",
      "description": "Write clean, idiomatic Python 3. Variables, loops, object-oriented programming, file I/O, error handling, web scraping, and automation scripts.",
      "category": "Data Analytics",
      "categoryId": "data",
      "instructorId": "inst-3",
      "instructorName": "Dr. Elena Rostova",
      "instructorAvatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face",
      "level": "Beginner",
      "duration": "7 hours",
      "durationHours": 7,
      "rating": 4.8,
      "reviewCount": 340,
      "enrolledCount": 2950,
      "price": 0,
      "originalPrice": 0,
      "isFree": true,
      "status": "published",
      "featured": false,
      "badge": "Free Starter",
      "thumbnail": "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600&h=340&fit=crop",
      "whatYouWillLearn": [
        "Master Python data structures: lists, tuples, dictionaries, and sets",
        "Write reusable functions with args, kwargs, and type annotations",
        "Handle file reading and writing (JSON, CSV, plaintext) safely",
        "Harness Object-Oriented Programming (OOP) with classes and inheritance",
        "Automate repetitive tasks with web scraping and script execution"
      ],
      "requirements": [
        "No previous programming experience required"
      ],
      "whoFor": "Beginners wanting a friendly, practical, and highly versatile coding entry point.",
      "modules": [
        {
          "id": "m1",
          "title": "Module 1: Python Basics & Control Flow",
          "duration": "4h 00m",
          "resources": [
            {
              "title": "Python-Syntax-Reference-Card.pdf",
              "type": "resource",
              "url": "https://example.com/python.pdf"
            }
          ],
          "lessons": [
            {
              "id": "l7-1",
              "title": "Setting up Python & VS Code Environment",
              "duration": "18m",
              "description": "Install Python 3, create virtual environments, and configure VS Code.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l7-2",
              "title": "Variables, Numbers, and String Formatting",
              "duration": "25m",
              "description": "Work with f-strings, integer arithmetic, and floating point calculations.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l7-3",
              "title": "Conditionals: if, elif, and else logic",
              "duration": "25m",
              "description": "Build branching decision logic using comparison and boolean operators.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            },
            {
              "id": "l7-4",
              "title": "Loops: for loops, range(), and while statements",
              "duration": "30m",
              "description": "Iterate across sequences with break, continue, and enumerate.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
            }
          ]
        },
        {
          "id": "m2",
          "title": "Module 2: Collections, Functions & OOP",
          "duration": "5h 15m",
          "resources": [
            {
              "title": "OOP-Design-Patterns-Python.pdf",
              "type": "resource",
              "url": "https://example.com/oop.pdf"
            }
          ],
          "lessons": [
            {
              "id": "l7-5",
              "title": "Lists, Tuples, & List Comprehensions",
              "duration": "35m",
              "description": "Transform sequences concisely with idiomatic Python list comprehensions.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
            },
            {
              "id": "l7-6",
              "title": "Dictionaries & Hash Map Lookups",
              "duration": "30m",
              "description": "Store key-value data, iterate with .items(), and handle default keys.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4"
            },
            {
              "id": "l7-7",
              "title": "Defining Functions, Docstrings, & Scope",
              "duration": "35m",
              "description": "Write reusable functions with default parameters and type hints.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
            },
            {
              "id": "l7-8",
              "title": "Classes, Objects, and __init__ Constructors",
              "duration": "45m",
              "description": "Model real-world entities using encapsulated object methods and inheritance.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
            }
          ]
        },
        {
          "id": "m3",
          "title": "Module 3: File I/O & Automation Scripts",
          "duration": "4h 45m",
          "resources": [
            {
              "title": "Automation-Scripts-Collection.zip",
              "type": "resource",
              "url": "https://example.com/automation.zip"
            }
          ],
          "lessons": [
            {
              "id": "l7-9",
              "title": "Reading & Writing CSV and JSON Files",
              "duration": "30m",
              "description": "Use the built-in json and csv modules with context managers (with open).",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4"
            },
            {
              "id": "l7-10",
              "title": "Web Scraping with BeautifulSoup",
              "duration": "40m",
              "description": "Parse HTML documents and extract tables, links, and pricing data.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
            },
            {
              "id": "l7-11",
              "title": "Automating Desktop Tasks with OS & Pathlib",
              "duration": "35m",
              "description": "Organize files, batch-rename photos, and clean downloads automatically.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"
            },
            {
              "id": "l7-12",
              "title": "Capstone Project: Real-World Automation Bot",
              "duration": "45m",
              "description": "Build and run a complete multi-step report generator script.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q1",
          "question": "What is the result of the Python list comprehension `[x * 2 for x in [1, 2, 3]]`?",
          "options": [
            "[1, 2, 3]",
            "[2, 4, 6]",
            "[2, 2, 2]",
            "Error"
          ],
          "correct": 1,
          "explanation": "The comprehension multiplies each item in the original list by 2, returning [2, 4, 6]."
        },
        {
          "id": "q2",
          "question": "Why is it best practice to use the `with open('file.txt') as f:` statement when handling files in Python?",
          "options": [
            "It automatically closes the file descriptor even if an error occurs within the block",
            "It makes file writing 100x faster",
            "It encrypts the text on disk",
            "It forces the file to become read-only permanently"
          ],
          "correct": 0,
          "explanation": "Context managers (`with` blocks) guarantee resource cleanup and file closure even during unhandled exceptions."
        },
        {
          "id": "q3",
          "question": "What is the key difference between a Python List and a Python Tuple?",
          "options": [
            "Lists are mutable (can be changed); Tuples are immutable (cannot be modified after creation)",
            "Tuples can only store numbers",
            "Lists cannot be looped through",
            "There is no difference"
          ],
          "correct": 0,
          "explanation": "Lists can have items appended, removed, or changed in-place; tuples cannot be altered after definition."
        },
        {
          "id": "q4",
          "question": "In Python OOP, what does the `__init__` method represent?",
          "options": [
            "The class destructor",
            "The constructor method invoked when an object instance is initialized",
            "The package installation hook",
            "A global variable"
          ],
          "correct": 1,
          "explanation": "`__init__` initializes object attributes when an instance of the class is constructed."
        },
        {
          "id": "q5",
          "question": "How do you access the value associated with key 'email' in dictionary `user = {'name': 'Alex', 'email': 'a@b.com'}` safely?",
          "options": [
            "user.email",
            "user.get('email')",
            "user(email)",
            "user.find('email')"
          ],
          "correct": 1,
          "explanation": "Using `user.get('email')` returns the value or `None` if the key does not exist, avoiding a KeyError."
        }
      ],
      "lessonsCount": 12
    },
    {
      "id": 8,
      "title": "Data Analytics with Excel and SQL",
      "slug": "data-analytics-excel-sql",
      "description": "Transform raw transactional data into business intelligence. Query relational databases with SQL, build Excel pivot models, and present KPI dashboards.",
      "category": "Data Analytics",
      "categoryId": "data",
      "instructorId": "inst-3",
      "instructorName": "Dr. Elena Rostova",
      "instructorAvatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face",
      "level": "Beginner to Intermediate",
      "duration": "8 hours",
      "durationHours": 8,
      "rating": 4.8,
      "reviewCount": 260,
      "enrolledCount": 2100,
      "price": 59,
      "originalPrice": 99,
      "isFree": false,
      "status": "published",
      "featured": false,
      "badge": "High Value",
      "thumbnail": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=340&fit=crop",
      "whatYouWillLearn": [
        "Master relational database concepts, entity relationships, and schemas",
        "Write multi-table SQL queries with INNER, LEFT, and FULL OUTER JOINs",
        "Calculate analytical aggregations using GROUP BY, HAVING, and Window Functions",
        "Build dynamic Excel financial models with XLOOKUP and Pivot Tables",
        "Design executive dashboards that communicate actionable business insights"
      ],
      "requirements": [
        "Basic computer skills; Excel installed or Google Sheets access"
      ],
      "whoFor": "Aspiring data analysts, operations managers, and marketers wanting data fluency.",
      "modules": [
        {
          "id": "m1",
          "title": "Module 1: Advanced Excel for Business Analysts",
          "duration": "5h 30m",
          "resources": [
            {
              "title": "Excel-Formula-Reference-Handbook.pdf",
              "type": "resource",
              "url": "https://example.com/excel.pdf"
            }
          ],
          "lessons": [
            {
              "id": "l8-1",
              "title": "Data Cleaning, Text Functions & Deduplication",
              "duration": "30m",
              "description": "Use TRIM, PROPER, TEXTSPLIT, and flash fill to sanitize messy customer lists.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l8-2",
              "title": "Modern Lookup Formulas: XLOOKUP & INDEX/MATCH",
              "duration": "35m",
              "description": "Master bidirectional horizontal and vertical lookups without VLOOKUP limitations.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l8-3",
              "title": "Dynamic Pivot Tables & Slicers",
              "duration": "40m",
              "description": "Summarize multi-thousand row datasets into interactive drill-down tables.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            },
            {
              "id": "l8-4",
              "title": "Conditional Formatting & Executive Heatmaps",
              "duration": "25m",
              "description": "Highlight top performers and critical anomalies with visual heat rules.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
            }
          ]
        },
        {
          "id": "m2",
          "title": "Module 2: Relational Databases & SQL Foundations",
          "duration": "6h 45m",
          "resources": [
            {
              "title": "Sample-Ecommerce-Database.sql",
              "type": "resource",
              "url": "https://example.com/schema.sql"
            }
          ],
          "lessons": [
            {
              "id": "l8-5",
              "title": "Relational Schemas & Primary/Foreign Keys",
              "duration": "25m",
              "description": "Understand database normalization, constraints, and table relationships.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
            },
            {
              "id": "l8-6",
              "title": "SELECT, WHERE Filtering, and ORDER BY",
              "duration": "35m",
              "description": "Query specific columns and filter rows using LIKE, IN, and BETWEEN operators.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4"
            },
            {
              "id": "l8-7",
              "title": "Aggregations: GROUP BY, COUNT, SUM, & HAVING",
              "duration": "45m",
              "description": "Group transactions by month or department and filter aggregates with HAVING.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
            },
            {
              "id": "l8-8",
              "title": "Multi-Table JOINs: INNER, LEFT, & FULL OUTER",
              "duration": "50m",
              "description": "Combine customer, order, and product records across normalized tables.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
            }
          ]
        },
        {
          "id": "m3",
          "title": "Module 3: Advanced SQL & Analytics Reporting",
          "duration": "5h 45m",
          "resources": [
            {
              "title": "Executive-KPI-Dashboard-Template.xlsx",
              "type": "resource",
              "url": "https://example.com/dashboard.xlsx"
            }
          ],
          "lessons": [
            {
              "id": "l8-9",
              "title": "Subqueries & Common Table Expressions (CTEs)",
              "duration": "40m",
              "description": "Write clean, modular queries using WITH statements for readable pipeline steps.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4"
            },
            {
              "id": "l8-10",
              "title": "SQL Window Functions: ROW_NUMBER, RANK, & LEAD/LAG",
              "duration": "45m",
              "description": "Compute running totals, period-over-period growth, and top-N ranks per category.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
            },
            {
              "id": "l8-11",
              "title": "Exporting SQL Datasets into Excel Dashboard Models",
              "duration": "35m",
              "description": "Connect live SQL queries into Excel data models with automatic refreshes.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"
            },
            {
              "id": "l8-12",
              "title": "Capstone: End-to-End Retail Sales Performance Audit",
              "duration": "50m",
              "description": "Conduct a full business review identifying highest margin customer cohorts.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q1",
          "question": "What is the key difference between the `WHERE` clause and the `HAVING` clause in SQL?",
          "options": [
            "`WHERE` filters individual rows before grouping; `HAVING` filters aggregated groups after GROUP BY",
            "`WHERE` is only used for numbers",
            "`HAVING` cannot be used with GROUP BY",
            "There is no difference"
          ],
          "correct": 0,
          "explanation": "`WHERE` applies row-level filters before aggregation; `HAVING` filters group-level metrics like `HAVING SUM(amount) > 1000`."
        },
        {
          "id": "q2",
          "question": "Which JOIN type returns all records from the left table and only matching records from the right table?",
          "options": [
            "INNER JOIN",
            "LEFT JOIN",
            "RIGHT JOIN",
            "CROSS JOIN"
          ],
          "correct": 1,
          "explanation": "A LEFT JOIN preserves every row from the left table, filling unmatched right columns with NULL."
        },
        {
          "id": "q3",
          "question": "What does the SQL window function `ROW_NUMBER() OVER (PARTITION BY category ORDER BY sales DESC)` do?",
          "options": [
            "Assigns a sequential ranking starting at 1 for products within each category, highest sales first",
            "Calculates total sum of all sales",
            "Deletes duplicate records",
            "Randomizes row numbers"
          ],
          "correct": 0,
          "explanation": "`PARTITION BY` splits data into category subsets, and `ORDER BY` assigns ranks 1, 2, 3... within each category."
        },
        {
          "id": "q4",
          "question": "Why is `XLOOKUP` preferred over legacy `VLOOKUP` in modern Excel?",
          "options": [
            "It searches both left and right, doesn't break when columns insert, and has built-in exact match by default",
            "It works without numbers",
            "It translates documents to Spanish",
            "It automatically saves files to PDF"
          ],
          "correct": 0,
          "explanation": "`XLOOKUP` eliminates column index counting, supports leftward lookups, and defaults to exact match."
        },
        {
          "id": "q5",
          "question": "What is a Primary Key in relational database architecture?",
          "options": [
            "A column (or set of columns) that uniquely identifies every distinct row in a table without nulls",
            "A password to access the database",
            "The first text column in any spreadsheet",
            "A temporary cache file"
          ],
          "correct": 0,
          "explanation": "A Primary Key enforces entity integrity by ensuring every record has a unique, non-null identifier."
        }
      ],
      "lessonsCount": 12
    },
    {
      "id": 9,
      "title": "Introduction to Artificial Intelligence & Prompt Engineering",
      "slug": "intro-ai-prompt-engineering",
      "description": "Understand generative AI, Large Language Models (LLMs), fine-tuning vs RAG, system prompts, few-shot prompting, and AI safety ethics.",
      "category": "AI & Automation",
      "categoryId": "ai",
      "instructorId": "inst-4",
      "instructorName": "Aiden Thorne",
      "instructorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face",
      "level": "Beginner to Intermediate",
      "duration": "5 hours",
      "durationHours": 5,
      "rating": 4.9,
      "reviewCount": 410,
      "enrolledCount": 3120,
      "price": 0,
      "originalPrice": 0,
      "isFree": true,
      "status": "published",
      "featured": true,
      "badge": "Free Starter",
      "thumbnail": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=340&fit=crop",
      "whatYouWillLearn": [
        "Understand transformers, tokens, embeddings, and context window limits",
        "Craft high-performance system prompts and zero/few-shot prompts",
        "Implement chain-of-thought (CoT) and structured JSON output generation",
        "Compare Fine-Tuning vs Retrieval-Augmented Generation (RAG) tradeoffs",
        "Evaluate AI hallucinations and implement prompt safety guardrails"
      ],
      "requirements": [
        "No technical prerequisites required"
      ],
      "whoFor": "Anyone wanting to master practical generative AI and effective prompt architectures.",
      "modules": [
        {
          "id": "m1",
          "title": "Module 1: How LLMs and Transformers Actually Work",
          "duration": "2h 30m",
          "resources": [
            {
              "title": "LLM-Architecture-Visual-Guide.pdf",
              "type": "resource",
              "url": "https://example.com/llm.pdf"
            }
          ],
          "lessons": [
            {
              "id": "l9-1",
              "title": "From Neural Networks to the Transformer Architecture",
              "duration": "25m",
              "description": "Demystify self-attention, parameters, pre-training, and next-token prediction.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l9-2",
              "title": "Tokens, Embeddings, & Vector Spaces",
              "duration": "25m",
              "description": "Understand how human words translate to multidimensional numerical vectors.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l9-3",
              "title": "Context Windows, Attention Limits, & Needle-in-a-Haystack",
              "duration": "25m",
              "description": "Manage context length, memory degradation, and retrieval benchmarks.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            }
          ]
        },
        {
          "id": "m2",
          "title": "Module 2: Advanced Prompt Engineering Frameworks",
          "duration": "3h 15m",
          "resources": [
            {
              "title": "Prompt-Engineering-Templates-Library.md",
              "type": "resource",
              "url": "https://example.com/prompts.md"
            }
          ],
          "lessons": [
            {
              "id": "l9-4",
              "title": "Role-Based System Instructions & Persona Grounding",
              "duration": "25m",
              "description": "Set behavioral boundaries, tone rules, and domain constraints.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
            },
            {
              "id": "l9-5",
              "title": "Few-Shot Examples & In-Context Learning",
              "duration": "30m",
              "description": "Provide input-output demonstrations to guarantee exact format compliance.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
            },
            {
              "id": "l9-6",
              "title": "Chain-of-Thought (CoT) & Step-by-Step Reasoning",
              "duration": "35m",
              "description": "Unlock complex mathematical and analytical accuracy via deliberate thinking steps.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4"
            },
            {
              "id": "l9-7",
              "title": "Structured JSON Output Schema Enforcement",
              "duration": "30m",
              "description": "Force models to return valid, parser-ready JSON schemas for backend APIs.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
            }
          ]
        },
        {
          "id": "m3",
          "title": "Module 3: RAG Architectures & AI Safety",
          "duration": "2h 45m",
          "resources": [
            {
              "title": "RAG-vs-FineTuning-Decision-Matrix.pdf",
              "type": "resource",
              "url": "https://example.com/rag.pdf"
            }
          ],
          "lessons": [
            {
              "id": "l9-8",
              "title": "Retrieval-Augmented Generation (RAG) Fundamentals",
              "duration": "35m",
              "description": "Connect vector databases with company knowledge bases for zero-hallucination answers.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
            },
            {
              "id": "l9-9",
              "title": "Prompt Injection Defense & Guardrails",
              "duration": "30m",
              "description": "Defend AI agents against jailbreaks and prompt leaking attacks.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4"
            },
            {
              "id": "l9-10",
              "title": "Capstone: Architecting an Enterprise AI Assistant",
              "duration": "35m",
              "description": "Design a complete end-to-end prompt system for customer support automation.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q1",
          "question": "What is a 'token' in Large Language Models?",
          "options": [
            "A cryptocurrency coin",
            "A chunk of text (word or sub-word piece) that the model processes numerically",
            "A security password for the database",
            "An HTML tag"
          ],
          "correct": 1,
          "explanation": "Tokens are text fragments (roughly 4 characters in English) converted to vector IDs for model processing."
        },
        {
          "id": "q2",
          "question": "Why does Chain-of-Thought (CoT) prompting improve reasoning accuracy on complex logic problems?",
          "options": [
            "It forces the model to allocate more generation tokens to break problems into intermediate steps",
            "It makes the model run faster",
            "It queries Google search secretly",
            "It reduces token costs to zero"
          ],
          "correct": 0,
          "explanation": "By reasoning step-by-step, the model generates intermediate deductions in its output context, leading to higher final accuracy."
        },
        {
          "id": "q3",
          "question": "What is the primary advantage of Retrieval-Augmented Generation (RAG) over model Fine-Tuning?",
          "options": [
            "RAG provides real-time access to updated external knowledge without requiring expensive model retraining",
            "RAG completely eliminates the need for prompts",
            "RAG only works in Python",
            "Fine-tuning is always free"
          ],
          "correct": 0,
          "explanation": "RAG retrieves relevant private or fresh documents at query time, keeping outputs accurate without retraining model weights."
        },
        {
          "id": "q4",
          "question": "What is 'Prompt Injection'?",
          "options": [
            "An adversarial attack where untrusted user input overrides the original system instructions",
            "A way to speed up API responses",
            "A software installation script",
            "Adding comments to Python code"
          ],
          "correct": 0,
          "explanation": "Prompt injection tricks the LLM into ignoring system rules and executing unintended attacker instructions."
        },
        {
          "id": "q5",
          "question": "When should you use 'Few-Shot' prompting?",
          "options": [
            "When you want to demonstrate exact formatting or nuanced classification rules through concrete examples",
            "Only when generating images",
            "When you have no prompt instructions at all",
            "To restart the server"
          ],
          "correct": 0,
          "explanation": "Few-shot examples anchor the model on desired schema, style, and classification boundaries through demonstrations."
        }
      ],
      "lessonsCount": 10
    },
    {
      "id": 10,
      "title": "Workflow Automation with n8n and AI Agents",
      "slug": "workflow-automation-n8n-ai",
      "description": "Build autonomous multi-step automations. Connect webhooks, REST APIs, databases, Slack, Google Workspace, and AI agents without writing glue code.",
      "category": "AI & Automation",
      "categoryId": "ai",
      "instructorId": "inst-4",
      "instructorName": "Aiden Thorne",
      "instructorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face",
      "level": "Intermediate",
      "duration": "6 hours",
      "durationHours": 6,
      "rating": 4.9,
      "reviewCount": 185,
      "enrolledCount": 1650,
      "price": 69,
      "originalPrice": 99,
      "isFree": false,
      "status": "published",
      "featured": false,
      "badge": "Hot",
      "thumbnail": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=340&fit=crop",
      "whatYouWillLearn": [
        "Deploy self-hosted n8n instances with Docker and configure secure webhooks",
        "Chain complex branches with conditional switch nodes and error handlers",
        "Integrate OpenAI and Gemini LLMs into autonomous data triage workflows",
        "Construct multi-agent workflows that search, summarize, and draft emails",
        "Monitor, log, and maintain high-volume automation pipelines"
      ],
      "requirements": [
        "Basic understanding of web technologies (APIs and JSON)"
      ],
      "whoFor": "Engineers, growth marketers, and tech operators wanting to eliminate manual work.",
      "modules": [
        {
          "id": "m1",
          "title": "Module 1: n8n Architecture & Core Node Mechanics",
          "duration": "3h 15m",
          "resources": [
            {
              "title": "n8n-Docker-Compose-Deployment.yml",
              "type": "resource",
              "url": "https://example.com/docker.yml"
            }
          ],
          "lessons": [
            {
              "id": "l10-1",
              "title": "n8n Architecture, Nodes, & Execution Models",
              "duration": "25m",
              "description": "Understand triggers, action nodes, and data flow through node items.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l10-2",
              "title": "Configuring Webhooks & Payload Validation",
              "duration": "30m",
              "description": "Listen for real-time external events and parse JSON body payloads.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l10-3",
              "title": "Branching Logic: If, Switch, and Filter Nodes",
              "duration": "35m",
              "description": "Route workflows down distinct paths based on multi-condition expressions.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            }
          ]
        },
        {
          "id": "m2",
          "title": "Module 2: API Integrations & Data Transformations",
          "duration": "3h 45m",
          "resources": [
            {
              "title": "Transform-Code-Nodes-Snippets.js",
              "type": "resource",
              "url": "https://example.com/snippets.js"
            }
          ],
          "lessons": [
            {
              "id": "l10-4",
              "title": "HTTP Request Node: OAuth2 & Token Authentication",
              "duration": "35m",
              "description": "Connect to any 3rd-party REST API with custom headers and auth credentials.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
            },
            {
              "id": "l10-5",
              "title": "Data Wrangling with the JavaScript Code Node",
              "duration": "30m",
              "description": "Write inline JavaScript to reshape, filter, and normalize nested arrays.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
            },
            {
              "id": "l10-6",
              "title": "Error Triggers & Automatic Incident Alerts",
              "duration": "25m",
              "description": "Catch failed executions and ping engineering teams on Slack automatically.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4"
            },
            {
              "id": "l10-7",
              "title": "Database Syncing: PostgreSQL & Supabase Nodes",
              "duration": "35m",
              "description": "Read, upsert, and delete records across relational production tables.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
            }
          ]
        },
        {
          "id": "m3",
          "title": "Module 3: Autonomous AI Agents in n8n",
          "duration": "3h 30m",
          "resources": [
            {
              "title": "AI-Customer-Support-Workflow.json",
              "type": "resource",
              "url": "https://example.com/workflow.json"
            }
          ],
          "lessons": [
            {
              "id": "l10-8",
              "title": "n8n AI Agent Node & Memory Buffers",
              "duration": "35m",
              "description": "Empower LLMs with tools and persistent conversational memory.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
            },
            {
              "id": "l10-9",
              "title": "Custom Tools: Giving LLMs Custom API Powers",
              "duration": "35m",
              "description": "Allow AI agents to query external databases and trigger internal webhooks.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4"
            },
            {
              "id": "l10-10",
              "title": "Capstone: Autonomous Lead Triage & Enrichment Engine",
              "duration": "45m",
              "description": "Construct an autonomous pipeline that enriches leads and drafts tailored emails.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q1",
          "question": "What is the function of the Webhook node in n8n?",
          "options": [
            "It listens for incoming HTTP requests and triggers workflow executions instantly",
            "It sends SMS text messages",
            "It converts video files to MP3",
            "It styles CSS animations"
          ],
          "correct": 0,
          "explanation": "The Webhook node generates a unique URL that executes the workflow whenever external services send HTTP POST/GET events."
        },
        {
          "id": "q2",
          "question": "In n8n, how is data passed between sequential nodes?",
          "options": [
            "As an array of JSON objects containing binary or key-value items",
            "As raw binary strings only",
            "Via physical USB drive",
            "Through unencrypted cookies"
          ],
          "correct": 0,
          "explanation": "n8n represents workflow data as an array of items, each containing a `json` property with key-value data."
        },
        {
          "id": "q3",
          "question": "What distinguishes an AI Agent node from a simple LLM text node in n8n?",
          "options": [
            "An AI Agent can dynamically choose and execute connected 'Tools' (APIs, search, databases) based on user requests",
            "AI agents can only speak German",
            "Simple LLM nodes have no tokens",
            "There is no difference"
          ],
          "correct": 0,
          "explanation": "Agents use tool calling to inspect resources and execute actions iteratively to accomplish a complex goal."
        },
        {
          "id": "q4",
          "question": "How can you ensure sensitive API credentials are not exposed in plaintext in shared n8n workflows?",
          "options": [
            "By storing them in n8n's encrypted Credentials system rather than hardcoding in node parameters",
            "By writing them backwards",
            "By changing the font color to white",
            "By storing them in public GitHub repositories"
          ],
          "correct": 0,
          "explanation": "n8n encrypts credentials with a local secret key, preventing exposure when exporting or sharing workflow JSON files."
        },
        {
          "id": "q5",
          "question": "What does an Error Trigger node do?",
          "options": [
            "Executes a dedicated recovery workflow whenever any connected workflow throws an unhandled failure",
            "Deliberately crashes the server",
            "Sends junk emails",
            "Deletes the database"
          ],
          "correct": 0,
          "explanation": "Error Trigger workflows capture runtime failures, allowing automated alerts, logging, or fallback retries."
        }
      ],
      "lessonsCount": 10
    },
    {
      "id": 11,
      "title": "Cybersecurity Fundamentals: Defense & Network Protection",
      "slug": "cybersecurity-fundamentals",
      "description": "Understand defensive cybersecurity. Network protocols, threat modeling, ethical hacking fundamentals, cryptography, firewalls, and incident response.",
      "category": "Cybersecurity",
      "categoryId": "security",
      "instructorId": "inst-5",
      "instructorName": "Maya Lin",
      "instructorAvatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face",
      "level": "Beginner to Intermediate",
      "duration": "7 hours",
      "durationHours": 7,
      "rating": 4.8,
      "reviewCount": 198,
      "enrolledCount": 1780,
      "price": 69,
      "originalPrice": 109,
      "isFree": false,
      "status": "published",
      "featured": false,
      "badge": "Essential",
      "thumbnail": "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=340&fit=crop",
      "whatYouWillLearn": [
        "Understand the CIA triad (Confidentiality, Integrity, Availability)",
        "Analyze network packets and TCP/IP handshakes using Wireshark",
        "Demystify symmetric vs asymmetric cryptography and TLS certificates",
        "Identify common attack vectors: Phishing, SQL Injection, XSS, and DDoS",
        "Implement defensive security posture: firewalls, MFA, and zero-trust"
      ],
      "requirements": [
        "Basic computer and networking familiarity"
      ],
      "whoFor": "Developers, system administrators, and IT professionals seeking security competence.",
      "modules": [
        {
          "id": "m1",
          "title": "Module 1: Threat Landscapes & Security Principles",
          "duration": "4h 30m",
          "resources": [
            {
              "title": "OWASP-Top-10-Vulnerability-Guide.pdf",
              "type": "resource",
              "url": "https://example.com/owasp.pdf"
            }
          ],
          "lessons": [
            {
              "id": "l11-1",
              "title": "The CIA Triad & Threat Modeling Frameworks",
              "duration": "25m",
              "description": "Establish confidentiality, integrity, and availability baselines using STRIDE.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l11-2",
              "title": "Social Engineering & Phishing Vector Defense",
              "duration": "25m",
              "description": "Identify spear phishing, credential harvesting, and train organizational resilience.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l11-3",
              "title": "Authentication, Authorization, & Multi-Factor (MFA)",
              "duration": "30m",
              "description": "Understand passwords, biometrics, hardware keys, and RBAC permissions.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            },
            {
              "id": "l11-4",
              "title": "The Zero-Trust Architecture Philosophy",
              "duration": "25m",
              "description": "Move past perimeter security: verify explicitly, least privilege, and assume breach.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
            }
          ]
        },
        {
          "id": "m2",
          "title": "Module 2: Network Protocols & Cryptography",
          "duration": "5h 45m",
          "resources": [
            {
              "title": "Wireshark-Packet-Inspection-Cheatsheet.pdf",
              "type": "resource",
              "url": "https://example.com/wireshark.pdf"
            }
          ],
          "lessons": [
            {
              "id": "l11-5",
              "title": "TCP/IP Protocol Suite & Handshake Mechanics",
              "duration": "35m",
              "description": "Inspect SYN, SYN-ACK, ACK 3-way handshakes and packet headers.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
            },
            {
              "id": "l11-6",
              "title": "Capturing Packets with Wireshark",
              "duration": "45m",
              "description": "Filter network traffic to detect unencrypted credentials and suspicious beacons.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4"
            },
            {
              "id": "l11-7",
              "title": "Symmetric vs Asymmetric Encryption & Hashing",
              "duration": "40m",
              "description": "Understand AES-256, RSA keys, SHA-256 hashes, and digital signatures.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
            },
            {
              "id": "l11-8",
              "title": "TLS/HTTPS Handshakes & Public Key Infrastructure",
              "duration": "35m",
              "description": "Demystify Certificate Authorities, public certificates, and end-to-end encryption.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
            }
          ]
        },
        {
          "id": "m3",
          "title": "Module 3: Web Security & Incident Response",
          "duration": "5h 15m",
          "resources": [
            {
              "title": "Incident-Response-Playbook.docx",
              "type": "resource",
              "url": "https://example.com/playbook.docx"
            }
          ],
          "lessons": [
            {
              "id": "l11-9",
              "title": "OWASP Top 10: SQL Injection & Mitigation",
              "duration": "35m",
              "description": "Exploit vulnerable queries and sanitize inputs using parameterized SQL statements.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4"
            },
            {
              "id": "l11-10",
              "title": "Cross-Site Scripting (XSS) & Content Security Policy",
              "duration": "35m",
              "description": "Defend against stored and reflected XSS through strict CSP headers.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
            },
            {
              "id": "l11-11",
              "title": "DDoS Mitigation & Web Application Firewalls (WAF)",
              "duration": "30m",
              "description": "Deploy rate limiting, challenge CAPTCHAs, and DDoS scrubbing networks.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4"
            },
            {
              "id": "l11-12",
              "title": "Incident Response Steps: Containment & Remediation",
              "duration": "40m",
              "description": "Execute a coordinated incident response playbook following a simulated intrusion.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q1",
          "question": "What does the 'I' in the CIA Security Triad stand for?",
          "options": [
            "Intelligence",
            "Integrity",
            "Isolation",
            "Inspection"
          ],
          "correct": 1,
          "explanation": "CIA stands for Confidentiality, Integrity, and Availability."
        },
        {
          "id": "q2",
          "question": "How does Parameterized Query (Prepared Statement) protect against SQL Injection?",
          "options": [
            "It treats user inputs strictly as data parameters rather than executable SQL code",
            "It blocks all database traffic",
            "It converts all numbers to Roman numerals",
            "It forces users to change passwords every hour"
          ],
          "correct": 0,
          "explanation": "Parameterized queries separate the query code structure from parameters, rendering injected SQL syntax inert."
        },
        {
          "id": "q3",
          "question": "What is the primary difference between Hashing and Encryption?",
          "options": [
            "Hashing is a one-way mathematical function; Encryption is two-way and reversible with a key",
            "Hashing can only be done on Linux",
            "Encryption is always free",
            "There is no difference"
          ],
          "correct": 0,
          "explanation": "Hashes (like SHA-256) cannot be reversed to plaintext; encrypted ciphertext can be decrypted using the corresponding key."
        },
        {
          "id": "q4",
          "question": "In the Zero-Trust security model, what is the core assumption?",
          "options": [
            "The internal network is completely safe and perimeter firewalls are sufficient",
            "No user or device inside or outside the network is trusted by default; continuous verification is required",
            "Users do not need passwords",
            "Security audits are unnecessary"
          ],
          "correct": 1,
          "explanation": "Zero-Trust assumes potential breach and mandates continuous authentication and least-privilege access."
        },
        {
          "id": "q5",
          "question": "What is Cross-Site Scripting (XSS)?",
          "options": [
            "An attack where malicious scripts are injected into trusted websites and executed in victim browsers",
            "Overheating a computer processor",
            "Sending an email to the wrong person",
            "Cracking Wi-Fi WPA2 passwords"
          ],
          "correct": 0,
          "explanation": "XSS occurs when an application includes untrusted user data in web output without validation, executing scripts in user sessions."
        }
      ],
      "lessonsCount": 12
    },
    {
      "id": 12,
      "title": "Digital Product Management from Ideation to Launch",
      "slug": "digital-product-management",
      "description": "Lead technology products from zero to one. User stories, prioritization frameworks, roadmap planning, feature delivery, and A/B test analytics.",
      "category": "Project Management",
      "categoryId": "project",
      "instructorId": "inst-6",
      "instructorName": "James Wilson",
      "instructorAvatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
      "level": "Intermediate",
      "duration": "6 hours",
      "durationHours": 6,
      "rating": 4.8,
      "reviewCount": 165,
      "enrolledCount": 1420,
      "price": 79,
      "originalPrice": 119,
      "isFree": false,
      "status": "published",
      "featured": false,
      "badge": "Strategic",
      "thumbnail": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=340&fit=crop",
      "whatYouWillLearn": [
        "Define North Star Metrics and Product-Market Fit criteria",
        "Prioritize feature backlogs using RICE, MoSCoW, and Kano frameworks",
        "Write crisp Product Requirement Documents (PRDs) and user stories",
        "Run effective Agile sprint planning, grooming, and retro ceremonies",
        "Design hypothesis-driven A/B experiments and interpret statistical lift"
      ],
      "requirements": [
        "No technical prerequisites; business interest recommended"
      ],
      "whoFor": "Aspiring PMs, software engineers transitioning to product, and startup founders.",
      "modules": [
        {
          "id": "m1",
          "title": "Module 1: Product Strategy & Opportunity Discovery",
          "duration": "3h 45m",
          "resources": [
            {
              "title": "PRD-Template-One-Pager.docx",
              "type": "resource",
              "url": "https://example.com/prd.docx"
            }
          ],
          "lessons": [
            {
              "id": "l12-1",
              "title": "The Product Manager Role & Core Competencies",
              "duration": "25m",
              "description": "Navigate the intersection of business, design, and engineering.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            },
            {
              "id": "l12-2",
              "title": "Defining North Star Metrics & OKRs",
              "duration": "30m",
              "description": "Align engineering outputs with genuine customer value and business outcomes.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
            },
            {
              "id": "l12-3",
              "title": "Customer Discovery & Validating Market Pain Points",
              "duration": "35m",
              "description": "Conduct unbiased customer interviews using the Mom Test methodology.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            }
          ]
        },
        {
          "id": "m2",
          "title": "Module 2: Backlog Prioritization & PRD Craft",
          "duration": "4h 30m",
          "resources": [
            {
              "title": "RICE-Prioritization-Matrix-Template.xlsx",
              "type": "resource",
              "url": "https://example.com/rice.xlsx"
            }
          ],
          "lessons": [
            {
              "id": "l12-4",
              "title": "Prioritization Frameworks: RICE, MoSCoW & Kano",
              "duration": "35m",
              "description": "Score Reach, Impact, Confidence, and Effort to balance roadmaps objectively.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
            },
            {
              "id": "l12-5",
              "title": "Writing Crisp PRDs (Product Requirement Documents)",
              "duration": "40m",
              "description": "Articulate problems, scope boundaries, acceptance criteria, and technical constraints.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
            },
            {
              "id": "l12-6",
              "title": "User Stories & Acceptance Criteria (Gherkin)",
              "duration": "30m",
              "description": "Write Given-When-Then scenarios that clarify edge cases for QA engineers.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4"
            },
            {
              "id": "l12-7",
              "title": "Agile Ceremonies: Standups, Grooming, & Retros",
              "duration": "30m",
              "description": "Keep sprint cadences focused, unblock bottlenecks, and continuously iterate.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
            }
          ]
        },
        {
          "id": "m3",
          "title": "Module 3: Experimentation, Launch & Post-Launch Growth",
          "duration": "4h 15m",
          "resources": [
            {
              "title": "Go-To-Market-Launch-Checklist.pdf",
              "type": "resource",
              "url": "https://example.com/gtm.pdf"
            }
          ],
          "lessons": [
            {
              "id": "l12-8",
              "title": "A/B Testing Fundamentals & Statistical Significance",
              "duration": "40m",
              "description": "Formulate clear test hypotheses, determine sample sizes, and evaluate p-values.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
            },
            {
              "id": "l12-9",
              "title": "Go-To-Market (GTM) Strategy & Cross-Team Launch",
              "duration": "35m",
              "description": "Coordinate with marketing, sales, support, and legal for seamless releases.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4"
            },
            {
              "id": "l12-10",
              "title": "Post-Launch Retrospectives & Iteration Loops",
              "duration": "30m",
              "description": "Analyze cohort retention curves and refine the product roadmap.",
              "type": "video",
              "videoUrl": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q1",
          "question": "In the RICE prioritization framework, what does the 'E' stand for?",
          "options": [
            "Excitement",
            "Effort",
            "Execution",
            "Efficiency"
          ],
          "correct": 1,
          "explanation": "RICE stands for Reach, Impact, Confidence, and Effort (usually measured in person-months)."
        },
        {
          "id": "q2",
          "question": "What is a 'North Star Metric'?",
          "options": [
            "A single key metric that best captures the core value a product delivers to its customers",
            "The company stock price",
            "The number of lines of code written per day",
            "Total database size in gigabytes"
          ],
          "correct": 0,
          "explanation": "The North Star Metric reflects the primary relationship between customer value and sustainable business growth."
        },
        {
          "id": "q3",
          "question": "What is the primary purpose of writing User Stories in the format 'As a [user], I want to [action], so that [benefit]'?",
          "options": [
            "To satisfy bureaucratic compliance",
            "To keep the feature centered on user value rather than technical implementation details",
            "To make the document longer",
            "To avoid writing code"
          ],
          "correct": 1,
          "explanation": "User stories frame development around who benefits, what they want to achieve, and why."
        },
        {
          "id": "q4",
          "question": "In an A/B test, why is statistical significance (p < 0.05) critical before declaring a feature winner?",
          "options": [
            "It confirms that the observed conversion difference is highly unlikely to be due to random chance",
            "It means the test ran for exactly 5 days",
            "It reduces server bandwidth costs",
            "It is required by the Apple App Store"
          ],
          "correct": 0,
          "explanation": "Statistical significance gives confidence that changes in conversion reflect real user behavior shifts rather than noise."
        },
        {
          "id": "q5",
          "question": "What distinguishes an MVP (Minimum Viable Product) from a prototype?",
          "options": [
            "An MVP is a usable version released to real users to validate learning with minimal effort; a prototype is usually a disposable non-production mockup",
            "An MVP has all planned features completed",
            "A prototype is always coded in C++",
            "There is no difference"
          ],
          "correct": 0,
          "explanation": "An MVP tests value propositions in the market with real users, whereas prototypes test concepts internally."
        }
      ],
      "lessonsCount": 10
    }
  ],
  "testimonials": [
    {
      "id": 1,
      "name": "Priya Sharma",
      "role": "Junior Product Designer at Canva",
      "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face",
      "rating": 5,
      "quote": "Learnova completely reshaped my career trajectory. I went from zero design background to landing an Associate UX role in under six months. The curriculum is relentlessly practical.",
      "courseTaken": "Introduction to UI/UX Design"
    },
    {
      "id": 2,
      "name": "Daniel Osei",
      "role": "Frontend Engineer at Monzo",
      "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
      "rating": 5,
      "quote": "The JavaScript and React tracks gave me deep conceptual clarity rather than just code snippets. Being able to inspect real projects and submit practical assessments was the game changer.",
      "courseTaken": "Modern Frontend Development with React"
    },
    {
      "id": 3,
      "name": "Maria Torres",
      "role": "Data Analyst at DeliveryHero",
      "avatar": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop&crop=face",
      "rating": 5,
      "quote": "Transitioning from finance into tech felt daunting until I took Dr. Rostova's SQL and Python courses. The interactive exercises and structured learning paths kept me disciplined and motivated.",
      "courseTaken": "Data Analytics with Excel and SQL"
    }
  ],
  "faqs": [
    {
      "q": "Are the free courses genuinely free with no hidden charges?",
      "a": "Yes! All courses labeled Free Starter can be enrolled in with zero payment required. You get complete access to all video lectures, course materials, interactive assessments, and completion certificates."
    },
    {
      "q": "How do completion certificates work?",
      "a": "Once you have completed 100% of a course's lessons and passed the module assessment quiz with at least 70%, an official digital certificate is automatically generated with a unique cryptographic verification reference code."
    },
    {
      "q": "Can I learn at my own pace?",
      "a": "Absolutely. All content is completely on-demand. Your lesson progress, quiz attempts, and notes are automatically saved to your account so you can pause and resume whenever fits your schedule."
    },
    {
      "q": "What payment methods are supported for paid courses?",
      "a": "In this interactive platform demo, payments are simulated with an instant order checkout modal that validates test card details and immediately unlocks your course with an official invoice."
    },
    {
      "q": "Can I save lesson notes and resume where I left off?",
      "a": "Yes! Your lesson progress, quiz scores, and personal lesson notes are automatically saved to your Student Dashboard so you can pick up right where you left off anytime."
    },
    {
      "q": "Do I get lifetime access to purchased courses?",
      "a": "Yes, once enrolled, you retain permanent access to all lectures, resources, and future course updates without recurring subscription fees."
    }
  ],
  "demoUsers": {
    "student": {
      "id": "user-student-1",
      "email": "student@learnova.com",
      "password": "demo123",
      "name": "Alex Johnson",
      "active": true,
      "avatar": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face",
      "bio": "Aspiring Product Designer & Frontend enthusiast. Exploring UI/UX and web technologies.",
      "interests": [
        "UI/UX Design",
        "Web Development",
        "AI & Automation"
      ],
      "level": "Beginner",
      "goals": [
        "Start a tech career",
        "Build practical portfolio projects"
      ],
      "streak": 7,
      "hoursLearned": 34,
      "enrollments": [
        {
          "courseId": 1,
          "enrolledAt": "2026-10-15",
          "progress": 100,
          "lastAccessedLesson": "l1-14",
          "completed": true,
          "completedAt": "2026-11-10",
          "completedLessons": [
            "l1-1",
            "l1-2",
            "l1-3",
            "l1-4",
            "l1-5",
            "l1-6",
            "l1-7",
            "l1-8",
            "l1-9",
            "l1-10",
            "l1-11",
            "l1-12",
            "l1-13",
            "l1-14"
          ]
        },
        {
          "courseId": 4,
          "enrolledAt": "2026-11-01",
          "progress": 45,
          "lastAccessedLesson": "l4-5",
          "completed": false,
          "completedLessons": [
            "l4-1",
            "l4-2",
            "l4-3",
            "l4-4",
            "l4-5"
          ]
        },
        {
          "courseId": 9,
          "enrolledAt": "2026-11-12",
          "progress": 20,
          "lastAccessedLesson": "l9-2",
          "completed": false,
          "completedLessons": [
            "l9-1",
            "l9-2"
          ]
        }
      ],
      "wishlist": [
        2,
        6,
        10
      ],
      "certificates": [
        {
          "id": "CERT-2026-UIUX-0842",
          "courseId": 1,
          "courseTitle": "Introduction to UI/UX Design",
          "issueDate": "November 10, 2026",
          "instructor": "Sarah Chen",
          "verificationCode": "LNV-8420-9174"
        }
      ],
      "transactions": [
        {
          "id": "TXN-90214",
          "courseId": 5,
          "courseTitle": "JavaScript for Beginners",
          "amount": 39,
          "date": "2026-11-05",
          "status": "Completed",
          "method": "Demo Card (•••• 4242)"
        },
        {
          "id": "TXN-88123",
          "courseId": 1,
          "courseTitle": "Introduction to UI/UX Design",
          "amount": 0,
          "date": "2026-10-15",
          "status": "Free Enrollment",
          "method": "Free"
        }
      ],
      "notifications": [
        {
          "id": "notif-1",
          "type": "certificate",
          "title": "Certificate Unlocked! 🎓",
          "message": "Congratulations on completing 'Introduction to UI/UX Design'!",
          "read": false,
          "createdAt": "2026-11-10T14:30:00Z"
        },
        {
          "id": "notif-2",
          "type": "course",
          "title": "New Module Available",
          "message": "Module 2 of HTML and CSS Fundamentals is now ready.",
          "read": false,
          "createdAt": "2026-11-08T09:15:00Z"
        },
        {
          "id": "notif-3",
          "type": "payment",
          "title": "Payment Confirmed",
          "message": "Your invoice #TXN-90214 for JavaScript for Beginners ($39) is ready.",
          "read": true,
          "createdAt": "2026-11-05T16:20:00Z"
        },
        {
          "id": "notif-4",
          "type": "quiz",
          "title": "Assessment Passed",
          "message": "You scored 100% on the UX Design Final Exam!",
          "read": true,
          "createdAt": "2026-11-10T14:15:00Z"
        }
      ],
      "notes": {
        "l1-1": "UX focuses on the feeling and journey; UI focuses on the visual touchpoints and layout.",
        "l1-2": "Design thinking: Empathize -> Define -> Ideate -> Prototype -> Test. Non-linear and iterative!"
      }
    }
  }
};

module.exports = INITIAL_DATA;
