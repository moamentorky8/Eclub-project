export type Event = {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: "Workshop" | "Talk" | "Hackathon" | "Social";
  summary: string;
  agenda: { time: string; item: string }[];
  speakers: { name: string; role: string }[];
};

export const events: Event[] = [
  {
    id: "web-bootcamp",
    title: "Frontend Bootcamp: React from Zero",
    date: "2026-12-14",
    time: "10:00 – 15:00",
    location: "Lab B-204",
    category: "Workshop",
    summary: "A hands-on day building your first React app — components, state, and deployment.",
    agenda: [
      { time: "10:00", item: "Welcome & setup" },
      { time: "10:30", item: "Components and props" },
      { time: "12:30", item: "Lunch break" },
      { time: "13:15", item: "State & events" },
      { time: "14:30", item: "Deploy & demo" },
    ],
    speakers: [
      { name: "Omar Hassan", role: "Web & Software Lead" },
      { name: "Nour El-Din", role: "Mentor" },
    ],
  },
  {
    id: "ai-talk",
    title: "AI in Industry: From Data to Decisions",
    date: "2026-12-18",
    time: "13:00 – 14:30",
    location: "Main Hall",
    category: "Talk",
    summary: "Guest talk on how Egyptian companies use machine learning in production.",
    agenda: [
      { time: "13:00", item: "Keynote" },
      { time: "13:45", item: "Case studies" },
      { time: "14:10", item: "Q&A" },
    ],
    speakers: [{ name: "Dr. Salma Fawzy", role: "Guest Speaker" }],
  },
  {
    id: "iot-hack",
    title: "E-Hack: IoT for Smart Campus",
    date: "2027-01-08",
    time: "09:00 – 21:00",
    location: "Innovation Hub",
    category: "Hackathon",
    summary: "12 hours, teams of four, one goal: build a sensor-driven solution for our campus.",
    agenda: [
      { time: "09:00", item: "Kick-off & teams" },
      { time: "10:00", item: "Hacking starts" },
      { time: "18:00", item: "Submissions" },
      { time: "19:00", item: "Judging & awards" },
    ],
    speakers: [
      { name: "Karim Adel", role: "Hardware/IoT Lead" },
      { name: "Mariam Said", role: "Judge" },
    ],
  },
  {
    id: "media-night",
    title: "Media & Design Night",
    date: "2027-01-15",
    time: "17:00 – 20:00",
    location: "Student Center",
    category: "Social",
    summary: "Portfolio reviews, poster design challenge, and networking with creatives.",
    agenda: [
      { time: "17:00", item: "Portfolio reviews" },
      { time: "18:00", item: "Design challenge" },
      { time: "19:30", item: "Awards" },
    ],
    speakers: [{ name: "Yara Mostafa", role: "Media & Events Lead" }],
  },
];

export const committees = [
  {
    name: "Web & Software",
    desc: "Builds websites, apps, and internal tools for the club and community.",
    roles: ["Frontend", "Backend", "QA"],
  },
  {
    name: "AI & Data",
    desc: "Explores machine learning, data analysis, and research projects.",
    roles: ["ML", "Data analysis", "Research"],
  },
  {
    name: "Hardware / IoT",
    desc: "Prototypes embedded systems, robotics, and smart devices.",
    roles: ["Embedded", "Circuits", "Robotics"],
  },
  {
    name: "Media & Events",
    desc: "Plans events and produces photos, videos, and visual identity.",
    roles: ["Design", "Video", "Logistics"],
  },
  {
    name: "Public Relations",
    desc: "Manages partnerships, sponsors, and social media presence.",
    roles: ["Partnerships", "Social media", "Outreach"],
  },
];

export const members = [
  { name: "Moamen Abdelfattah", role: "Team Leader", group: "Leadership" },
  { name: "Malak Mohamed Bawady", role: "Team Leader", group: "Leadership" },
  { name: "Mariam Mohamed Qubisy", role: "Member", group: "Member" },
  { name: "Sara Hanfi Ahmed", role: "Member", group: "Member" },
  { name: "Sama Ahmed Mostafa", role: "Member", group: "Member" },
] as const;

export const workshops = [
  {
    title: "Git & GitHub Essentials",
    when: "Upcoming · Dec 20",
    status: "upcoming",
    desc: "Version control for teams.",
  },
  {
    title: "Python for Data Science",
    when: "Upcoming · Jan 3",
    status: "upcoming",
    desc: "Pandas, plots, and real datasets.",
  },
  {
    title: "Arduino Starter Lab",
    when: "Past · Nov 12",
    status: "past",
    desc: "Sensors, LEDs, and first circuits.",
  },
  {
    title: "UI Design with Figma",
    when: "Past · Oct 28",
    status: "past",
    desc: "Wireframes to clickable prototypes.",
  },
  {
    title: "Summer Coding Bootcamp",
    when: "Past · Aug 2026",
    status: "past",
    desc: "Six-week HTML, CSS & JS program.",
  },
  {
    title: "Community Tech Day",
    when: "Initiative · Ongoing",
    status: "initiative",
    desc: "Teaching kids basic coding in local schools.",
  },
];

export const news = [
  {
    title: "E club wins 2nd place at regional hackathon",
    date: "Nov 28, 2026",
    summary:
      "Our team turned a weekend idea into a working prototype and brought home a new award.",
  },
  {
    title: "New Hardware Lab opens for members",
    date: "Nov 15, 2026",
    summary: "More space, more components, and more room to experiment with embedded projects.",
  },
  {
    title: "Registrations open for winter bootcamps",
    date: "Nov 2, 2026",
    summary: "Choose your track and join a practical learning series during the winter break.",
  },
];

export const gallery = [
  {
    title: "Hackathon finals",
    cat: "Hackathons",
    src: "https://images.unsplash.com/photo-1705579610258-215a3e0025aa?auto=format&fit=crop&w=1200&q=75",
    alt: "Laptops and electronics on a shared project table",
  },
  {
    title: "Team brainstorm",
    cat: "Hackathons",
    src: "https://images.unsplash.com/photo-1758270705518-b61b40527e76?auto=format&fit=crop&w=1200&q=75",
    alt: "A team collaborating on laptop projects",
  },
  {
    title: "Awards ceremony",
    cat: "Hackathons",
    src: "https://images.pexels.com/photos/9275222/pexels-photo-9275222.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Participants gathered for a community presentation",
  },
  {
    title: "React workshop",
    cat: "Workshops",
    src: "https://images.unsplash.com/photo-1529661197280-63dc545366c8?auto=format&fit=crop&w=1200&q=75",
    alt: "Programming code on a computer screen",
  },
  {
    title: "Arduino lab",
    cat: "Workshops",
    src: "https://images.unsplash.com/photo-1603732551658-5fabbafa84eb?auto=format&fit=crop&w=1200&q=75",
    alt: "Electronic circuit board and components",
  },
  {
    title: "Robotics demo",
    cat: "Workshops",
    src: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=75",
    alt: "A small humanoid robot",
  },
  {
    title: "AI keynote",
    cat: "Talks",
    src: "https://images.unsplash.com/photo-1747933891351-4c98829866b9?auto=format&fit=crop&w=1200&q=75",
    alt: "Microphone prepared for a speaker",
  },
  {
    title: "Panel discussion",
    cat: "Talks",
    src: "https://images.pexels.com/photos/20733081/pexels-photo-20733081/free-photo-of-gathering-during-event.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "An audience attending a technology conference",
  },
  {
    title: "Guest lecture",
    cat: "Talks",
    src: "https://images.pexels.com/photos/1709001/pexels-photo-1709001.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Students attending a classroom lecture",
  },
  {
    title: "Welcome day",
    cat: "Social",
    src: "https://images.pexels.com/photos/4778666/pexels-photo-4778666.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Students collaborating in a library",
  },
  {
    title: "Design night",
    cat: "Social",
    src: "https://images.pexels.com/photos/5428644/pexels-photo-5428644.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Digital illustration work on a drawing tablet",
  },
  {
    title: "Club trip",
    cat: "Social",
    src: "https://images.unsplash.com/photo-1691308096056-de1a396a1463?auto=format&fit=crop&w=1200&q=75",
    alt: "Friends gathered outdoors by the water",
  },
];
