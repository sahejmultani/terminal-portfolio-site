export const projects = [
  {
    disciplines: ["Mobile", "Full Stack"],
    notes: {
      "Problem": "Members want to find local offers and keep their saved list across devices.",
      "Architecture": "The SwiftUI client signs in with Supabase Auth and calls a Fastify API backed by PostgreSQL.",
      "Engineering decision": "Account switches can expose stale favorites. Row-level policies restrict reads to the signed-in member, and tests check account isolation.",
      "Result": "Members can return to their saved offers after signing in on another device.",
      "Next step": "Test synchronization on unreliable connections."
    },
    category: "iOS / Backend",
    featuredOrder: 1,
    title: "Anthara Rewards – iOS App & Backend",
    desc: "Anthara helps local businesses reach people nearby with promotions. Members use the iOS app to find offers, save favorites, and show their digital membership card.",
    stack: "Swift, SwiftUI, Node.js, TypeScript, Fastify, Supabase Auth, PostgreSQL",
    features: [
      "Built the SwiftUI app and Fastify API to keep profiles and saved offers in sync across devices.",
      "Integrated Supabase Auth for sign-in and tested that switching accounts keeps saved offers separate.",
      "Designed the PostgreSQL schema for saved offers and used row-level security to limit each member’s access to their own favorites.",
    ],
  },
  {
    disciplines: ["Embedded"],
    notes: {
      "Problem": "Inspect vehicle messages without a physical test bench.",
      "Architecture": "A simulated CAN bus distributes frames to independent engine, brake, and diagnostic subscribers.",
      "Engineering decision": "A passive diagnostic subscriber keeps logging separate from controller logic. Synchronous callbacks can loop if a controller responds to its own frames.",
      "Result": "The prototype exposes identifiers and payload bytes in a hexadecimal trace.",
      "Next step": "Queue frame delivery and test that controllers ignore their own responses."
    },
    category: "Embedded Systems",
    featuredOrder: 2,
    title: "Vehicle ECU Diagnostics – CAN Bus Simulator",
    desc: "A C++ prototype for studying how vehicle electronic control units (ECUs) exchange messages without physical hardware.",
    stack: "C++17, Controller Area Network (CAN), g++, Bash",
    features: [
      "Implemented a publish-subscribe bus that delivers each frame to engine, brake, and diagnostic modules through independent C++ callbacks.",
      "Modeled classic CAN frames with an identifier, a data length code, and a fixed eight-byte payload buffer.",
      "Built a diagnostic monitor that prints frame IDs and payloads in hexadecimal so developers can inspect traffic on the simulated bus.",
    ],
  },
  {
    disciplines: ["Full Stack", "Web"],
    notes: {
      "Problem": "The artist needs to update listings while shoppers may still have older items in their carts.",
      "Architecture": "Next.js serves the gallery and private editor. Supabase stores product variants, prices, and stock.",
      "Engineering decision": "Saved carts can go stale. The server checks variant IDs against the current catalog and calculates prices from stored records.",
      "Result": "Visitors can reopen a cart and see which selections are unavailable.",
      "Next step": "Add checkout with stock reservations that expire if payment is abandoned."
    },
    category: "E-Commerce",
    featuredOrder: 5,
    title: "Freelance Art Storefront",
    desc: "An artist hired me to build an e-commerce website where collectors can browse original artwork, compare print options, and request commissions. I also built a private dashboard so the artist can manage the catalog independently.",
    stack: "Next.js, React, TypeScript, Supabase, PostgreSQL, Tailwind CSS, Zod, Playwright",
    features: [
      "Restricted catalog editing to authorized administrators using PostgreSQL row-level security. The artist can preview changes before publishing.",
      "Saved carts across visits and recalculated prices from the server catalog to catch stale prices and flag unavailable items.",
      "Automated desktop and mobile browser tests with Playwright for product filtering, print options, sold-out items, and cart updates.",
    ],
  },
  {
    disciplines: ["Data & AI", "Full Stack"],
    notes: {
      "Problem": "Fleet managers need to understand where risky driving events recur along a route.",
      "Architecture": "FastAPI combines Geotab locations and incident data. A Next.js dashboard displays route scores and a heatmap.",
      "Engineering decision": "Waiting for one vehicle at a time would delay the map. Concurrent location requests let the service fetch positions together.",
      "Result": "Managers can inspect the hotspots behind a route score.",
      "Next step": "Compare route scores with incidents from a later time period."
    },
    category: "Fleet Analytics",
    featuredOrder: 4,
    title: "RouteIQ – Geotab Hackathon",
    desc: "A fleet analytics dashboard that helps managers compare routes by driving risk and pinpoint locations where incidents recur.",
    stack: "Python, FastAPI, asyncio, Next.js, React, Geotab API",
    features: [
      "Combined GPS data with speeding, harsh braking, and rapid acceleration events to score risk along a proposed route.",
      "Mapped incident clusters on an interactive heatmap so managers can investigate the locations behind a route’s score.",
      "Used Python’s asyncio to fetch vehicle locations concurrently so the fleet map can request multiple positions at once.",
    ],
    demo: "https://www.youtube.com/watch?v=dE6vCrii8gE&feature=youtu.be",
  },
  {
    disciplines: ["Embedded", "Data & AI"],
    notes: {
      "Problem": "Survey soybean fields and identify plants worth inspecting more closely.",
      "Architecture": "INAV follows GPS waypoints while an onboard camera captures images for a Python and OpenCV pipeline.",
      "Engineering decision": "Small image artifacts interfere with plant detection. Morphological filtering cleans the thresholded image before assessment.",
      "Result": "The capstone connected autonomous field surveys with image-based crop screening.",
      "Next step": "Evaluate detection under different lighting and growth conditions."
    },
    category: "Robotics / Vision",
    featuredOrder: 3,
    title: "AeroGrow – Autonomous Agricultural Drone",
    desc: "An engineering capstone that combined autonomous flight with computer vision to flag potentially unhealthy soybean plants for closer inspection.",
    stack: "Python, OpenCV, INAV, SpeedyBee, BN880 GPS",
    features: [
      "Configured INAV on a SpeedyBee flight controller to follow survey waypoints using a BN880 GPS receiver.",
      "Integrated an onboard camera and environmental sensors to collect crop images and field conditions during flights.",
      "Built an OpenCV pipeline that isolates plants with thresholding and removes noise with morphological operations before assessing crop health.",
    ],
  },
  {
    disciplines: ["Full Stack", "Web"],
    notes: {
      "Problem": "Player and team records need to stay consistent as game results change.",
      "Architecture": "React forms send updates to Express endpoints backed by MySQL.",
      "Engineering decision": "Normalized tables reference players and teams by ID so corrections do not require rewriting every game record.",
      "Result": "Users can search for a record and edit it in the same interface.",
      "Next step": "Benchmark common searches against a larger season archive."
    },
    category: "Full Stack",
    title: "NBA Stat Tracker",
    desc: "A web app for searching player statistics, comparing team records, and maintaining historical game results.",
    stack: "React, Node.js, Express, MySQL",
    features: [
      "Normalized the MySQL schema so game records can reference players and teams without duplicating their details.",
      "Indexed frequently searched columns and tuned SQL queries for player and team lookups.",
      "Connected React forms to an Express REST API so users can correct game results directly from the search interface.",
    ],
  },
  {
    disciplines: ["Systems"],
    notes: {
      "Problem": "Several terminal clients need to exchange messages simultaneously.",
      "Architecture": "A Linux server accepts TCP connections and routes messages between clients.",
      "Engineering decision": "Threads handle concurrent clients so one blocking read does not stall the entire chat.",
      "Result": "Each client needs only one connection to participate.",
      "Next step": "Stress-test disconnects and message delivery under load."
    },
    category: "Networking",
    title: "Katch-Up – Multi-User Terminal Chat",
    desc: "A Linux command-line chat app that lets multiple users exchange messages in real time through a shared server.",
    stack: "C++, Linux, TCP sockets, multithreading",
    features: [
      "Used multithreading to handle concurrent client connections so one user waiting for input doesn’t hold up other conversations.",
      "Routed messages through a central TCP server so each client maintains one connection regardless of how many users join.",
    ],
  },
  {
    disciplines: ["Full Stack", "Web"],
    notes: {
      "Problem": "Users need to manage profiles while keeping editing tools behind sign-in.",
      "Architecture": "React sends profile updates to an Express API backed by MongoDB.",
      "Engineering decision": "The server checks authentication tokens on protected routes and stores bcrypt password hashes.",
      "Result": "Signed-in users can maintain profiles through reusable forms.",
      "Next step": "Add tests for expired tokens and unauthorized edits."
    },
    category: "Full Stack",
    title: "Superhero Profile Manager",
    desc: "A web app where users can create, edit, and share superhero profiles.",
    stack: "MongoDB, Express, React, Node.js, JWT, bcrypt",
    features: [
      "Connected reusable React forms to a REST API for creating and updating profiles stored in MongoDB.",
      "Hashed passwords with bcrypt and verified JSON Web Tokens on protected routes to restrict access to signed-in users.",
    ],
  },
  {
    disciplines: ["Web"],
    notes: {
      "Problem": "Look up weather without leaving the map.",
      "Architecture": "Leaflet renders OpenStreetMap tiles. A JavaScript client requests weather by city from Flask.",
      "Engineering decision": "The prototype asks for a city after a click, avoiding the need for a reverse geocoder.",
      "Result": "The interface can display a lookup result or report a failed request without a page reload.",
      "Next step": "Translate map coordinates into a city automatically."
    },
    category: "Web Development",
    title: "Interactive Weather Map",
    desc: "A weather prototype that pairs a world map with city-based weather lookups.",
    stack: "Python, Flask, JavaScript, Leaflet, OpenWeatherMap API",
    features: [
      "Used Leaflet and OpenStreetMap tiles to build a map that prompts visitors for a city when they click.",
      "Wrote an asynchronous JavaScript request to display the city’s temperature and conditions, with separate handling for missing data and network errors.",
    ],
  },
  {
    disciplines: ["Web"],
    notes: {
      "Problem": "Visitors have different preferences for exploring technical work.",
      "Architecture": "Two React views read shared TypeScript data, with React Context providing terminal state and themes.",
      "Engineering decision": "Keeping the terminal mounted preserves command history during view changes.",
      "Result": "Visitors can switch interfaces and return to their previous commands.",
      "Next step": "Add shareable links to individual project cards."
    },
    category: "Frontend Development",
    title: "Interactive Portfolio",
    desc: "Visitors can explore my work by typing commands in a terminal or browsing a responsive graphical interface. Both views share the same project, skills, and experience data.",
    stack: "React, TypeScript, styled-components, Vite, Vitest, React Testing Library",
    features: [
      "Built command autocomplete and keyboard history navigation so visitors can discover commands and revisit previous results.",
      "Preserved terminal history when switching views and saved theme and layout preferences in local storage for return visits.",
      "Wrote automated tests for command handling, project navigation, and switching between interfaces.",
    ],
  },
].map((project, index) => ({ ...project, id: index + 1 }));
