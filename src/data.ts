import type { ProcessIconName } from "./components/ProcessIcon"

export const business = {
  name: "Mom's Kitchen Modular Studio",
  shortName: "Mom's Kitchen",
  phoneDisplay: "+91 98190 09004",
  phoneHref: "tel:+919819009004",
  whatsapp: "https://wa.me/919819009004",
  instagram: "https://www.instagram.com/momskitchen.net.in/",
  maps:
    "https://www.google.com/maps/place/?q=place_id:ChIJaeopajbo5zsRNVuncYKi6vY",
  address:
    "Vighnaharta Complex, 5/6, Mumbai–Pune Expy, Sector 1, Khanda Colony, Panvel, Maharashtra 410206",
  shortAddress: "Khanda Colony, Panvel, Navi Mumbai",
  hours: "Mon–Thu & Sat–Sun, 10 am–8:30 pm",
  closed: "Friday closed",
} as const

export type Project = {
  id: string
  number: string
  title: string
  category: string
  image: string
  imageAlt: string
  summary: string
  description: string
  focus: string
  details: string[]
}

export const projects: Project[] = [
  {
    id: "walnut-kitchen",
    number: "01",
    title: "The Walnut Kitchen",
    category: "Modular Kitchen",
    image: "/images/project-kitchen.jpg",
    imageAlt:
      "Deep walnut and ivory modular kitchen with a veined stone backsplash and warm lighting",
    summary: "A warm, practical kitchen organised around a seamless cooking rhythm.",
    description:
      "Deep walnut cabinets meet soft ivory shutters and a quietly dramatic stone backdrop. Tall units, considered task lighting and a five-zone layout keep the working triangle clear, while everything used every day has a place within easy reach.",
    focus: "Workflow & hidden storage",
    details: ["Five-zone planning", "Tall-unit pantry", "Warm task lighting"],
  },
  {
    id: "quiet-wardrobe",
    number: "02",
    title: "The Quiet Wardrobe",
    category: "Wardrobes",
    image: "/images/project-wardrobe.jpg",
    imageAlt:
      "Floor-to-ceiling oak wardrobe with fluted glass doors, warm lighting and ivory drawers",
    summary: "Floor-to-ceiling storage that makes the morning feel effortless.",
    description:
      "A full-height wardrobe built around the way its owners dress and store. Fluted glass keeps the room feeling light, internal lighting makes every layer visible, and a calm mix of oak and ivory gives the everyday ritual a more considered finish.",
    focus: "Internal organisation",
    details: ["Fluted glass", "Integrated lighting", "Custom drawer planning"],
  },
  {
    id: "living-wall",
    number: "03",
    title: "The Living Wall",
    category: "Custom Furniture",
    image: "/images/project-living.jpg",
    imageAlt:
      "Bespoke walnut and ivory living room storage wall with softly lit display niches",
    summary: "Bespoke joinery that brings display, storage and architecture together.",
    description:
      "A single wall of custom joinery turns an ordinary living room into a composed, useful backdrop. Closed storage absorbs the everyday clutter, open niches give favourite objects room to breathe, and the walnut-and-ivory rhythm ties the whole room together.",
    focus: "Display & concealed storage",
    details: ["Made-to-measure joinery", "Concealed cable access", "Display niches"],
  },
]

export type Service = {
  title: string
  description: string
}

export const services: Service[] = [
  {
    title: "Modular Kitchen Design",
    description:
      "Ergonomic layouts, five-zone planning and storage tailored to the way you cook, entertain and move through your kitchen.",
  },
  {
    title: "Wardrobes",
    description:
      "Made-to-measure wardrobes with carefully planned internals for clothing, accessories and the small things that need a home.",
  },
  {
    title: "Custom Furniture",
    description:
      "TV units, crockery cabinets, study desks and storage walls designed to fit your room, your routines and the way you live.",
  },
  {
    title: "Kitchen Accessories",
    description:
      "Practical pull-outs, organisers, baskets and hardware selected to make daily use smoother, safer and more enjoyable.",
  },
  {
    title: "Space Planning",
    description:
      "Considered planning that helps compact urban homes work harder, without ever feeling crowded or over-designed.",
  },
  {
    title: "Installation",
    description:
      "Careful site coordination and precise fitting by the studio's installation team, with the details checked before handover.",
  },
  {
    title: "Maintenance & After-Sales Service",
    description:
      "Repairs, adjustments and ongoing support to keep your kitchen, wardrobes and furniture performing beautifully over time.",
  },
]

export const values = [
  {
    title: "Personalised by design",
    description:
      "No one-size-fits-all layouts. Every plan begins with how you live, store and move.",
  },
  {
    title: "Every inch considered",
    description:
      "Smart planning helps compact homes feel generous and open homes stay effortless.",
  },
  {
    title: "Finishes that endure",
    description:
      "Materials and hardware are selected for the way they look and how they hold up every day.",
  },
  {
    title: "Storage that makes sense",
    description:
      "Practical internals and intuitive zones do the quiet work behind beautiful fronts.",
  },
  {
    title: "Service that stays close",
    description:
      "The relationship continues after installation, with maintenance and after-sales assistance.",
  },
]

export type ProcessStep = {
  title: string
  description: string
  icon: ProcessIconName
}

export const processSteps: ProcessStep[] = [
  {
    title: "Consultation",
    description: "We listen to your brief, routines, priorities and the realities of your space.",
    icon: "consultation",
  },
  {
    title: "Design & Planning",
    description: "Layouts, storage zones and material directions take shape around your everyday life.",
    icon: "design",
  },
  {
    title: "Material Selection",
    description: "We help you compare finishes, surfaces and hardware with clarity and confidence.",
    icon: "materials",
  },
  {
    title: "Manufacturing",
    description: "Approved designs move into precise, made-to-measure production.",
    icon: "manufacturing",
  },
  {
    title: "Installation",
    description: "The studio coordinates and fits every element carefully on site.",
    icon: "installation",
  },
  {
    title: "After-Sales Support",
    description: "Ongoing maintenance and assistance keep your interiors at their best.",
    icon: "support",
  },
]

export const faqs = [
  {
    title: "Can the kitchen be customised to my layout and cooking style?",
    description:
      "Yes. Every design starts with a conversation about your space, your routines and what you need close at hand. Layouts, storage zones, finishes and accessories are all planned around the way you cook and live.",
  },
  {
    title: "What materials and finishes can I choose?",
    description:
      "We guide you through shutters, surfaces, hardware and finishes suited to your routine and budget, and help you understand how each option will perform day to day. The final palette is chosen together during material selection.",
  },
  {
    title: "Do you handle installation?",
    description:
      "Yes. The studio coordinates the installation process and fits the finished elements carefully on site, checking the details before handover.",
  },
  {
    title: "How long does a typical project take?",
    description:
      "Every project has its own timeline depending on scope, material availability and site readiness. Once the design is finalised, we share a clear schedule so you know what happens next.",
  },
  {
    title: "Do you work with existing kitchens or partial renovations?",
    description:
      "We are happy to look at the scope with you. Share photographs and a few details about your existing space, and the studio can advise on what is practical and worthwhile.",
  },
  {
    title: "Do you offer maintenance and after-sales support?",
    description:
      "Yes. Maintenance and after-sales assistance are part of the service, from small adjustments to longer-term support for your fitted kitchen, wardrobes and furniture.",
  },
  {
    title: "How do I start a consultation?",
    description:
      "Call or WhatsApp the studio on +91 98190 09004, or send an enquiry through the form on this site. Tell us a little about your space and what you are planning.",
  },
  {
    title: "Where are you based?",
    description:
      "The studio is in Khanda Colony, Panvel, Navi Mumbai. Share your project location with us and we will confirm whether it falls within our service area.",
  },
]
