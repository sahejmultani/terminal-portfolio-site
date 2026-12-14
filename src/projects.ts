export const projects = [
  {
    category: "iOS / Backend",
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
    category: "Embedded Systems",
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
    category: "E-Commerce",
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
    category: "Fleet Analytics",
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
    category: "Robotics / Vision",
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
    category: "Web Development",
    title: "Interactive Weather Map",
    desc: "A weather prototype that pairs a world map with city-based weather lookups.",
    stack: "Python, Flask, JavaScript, Leaflet, OpenWeatherMap API",
    features: [
      "Used Leaflet and OpenStreetMap tiles to build a map that prompts visitors for a city when they click.",
      "Wrote an asynchronous JavaScript request to display the city’s temperature and conditions, with separate handling for missing data and network errors.",
    ],
  },
].map((project, index) => ({ ...project, id: index + 1 }));
