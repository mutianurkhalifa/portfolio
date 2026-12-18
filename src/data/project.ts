export const SITE_CONFIG = {
  name: 'Mutia Nur Khalifa',
  email: 'mutia.khalifa@gmail.com',
  github: 'https://github.com/mutianurkhalifa',
  linkedin: 'https://www.linkedin.com/in/mutianurkhalifa/',
  // Add Google Drive / PDF CV link here when ready:
  cvUrl: '',
}

export const assetUrl = (path: string) => {
  if (!path) return ''
  if (/^https?:\/\//.test(path)) return path
  const cleanPath = path.replace(/^\/+/, '')
  const base = import.meta.env.BASE_URL || '/'
  return `${base.endsWith('/') ? base : `${base}/`}${cleanPath}`
}

export interface ProjectProcessStep {
  step: string
  title: string
  desc: string
  image: string
}

export interface Project {
  id: string
  lockerCode: string
  category: 'iot' | 'web' | 'design' | 'infra-ai'
  domainLabel: string
  title: string
  shortTitle: string
  year: string
  type: string
  role: string
  tools: string[]
  summary: string
  impact: string
  learned: string
  demoVideo: string
  tags: string[]
  report?: string
  cover: string
  coverType: 'image' | 'video'
  coverPoster?: string
  docs: string[]
  process: ProjectProcessStep[]
}

export const projects: Project[] = [
  {
    id: 'socker',
    lockerCode: '#01',
    category: 'iot',
    domainLabel: 'IoT & Embedded Systems',
    title: 'Socker: Smoke Sucker',
    shortTitle: 'Socker',
    year: '2022',
    type: 'Group Project (3 people)',
    role: 'Product Designer & Co-developer',
    tools: ['IoT', 'MQ2 Sensor', 'Telegram Bot', 'Arduino', 'ESP32'],
    summary:
      'An IoT-based device that detects cigarette smoke in non-smoking areas using an MQ2 gas sensor. When smoke is detected, it automatically activates a suction fan and diffuser while sending an instant alert via Telegram to authorized personnel.',
    impact:
      'Designed the product casing from scratch using Ibis and co-developed the sensor and Telegram notification system. The product was showcased at the school open house event, receiving strong positive responses from visitors.',
    learned:
      "Learned how to translate a real social problem (people smoking in restricted areas) into a functional hardware-software product. Gained experience collaborating across design and engineering roles within a small team. Because of this project, I fell in love with the Internet of Things for the first time, and that's why I put this project first!",
    demoVideo: assetUrl('docs/socker-demo.mp4'),
    tags: ['IoT', 'Product Design', 'Arduino', 'Telegram Bot', 'MQ2 Sensor', 'Social Impact'],
    report: '',
    cover: assetUrl('docs/pamfletsocker1.jpg'),
    coverType: 'image',
    docs: [assetUrl('docs/pamfletsocker12.png')],
    process: [
      {
        step: '01',
        title: 'Discussion & Planning',
        desc: 'Discussed the overall concept and form of Socker, including all the components needed to bring it to life, from the sensor and fan to the diffuser and notification system.',
        image: assetUrl('docs/socker-process1.jpg'),
      },
      {
        step: '02',
        title: 'Component Testing',
        desc: 'Before integrating everything, each component was tested and run separately. We studied how each part worked individually, from the MQ2 sensor to the Telegram bot, then connected them one by one according to the intended logic.',
        image: assetUrl('docs/socker-process2.png'),
      },
      {
        step: '03',
        title: 'Wiring: Assembly the Components',
        desc: 'Assembled the components on a fixed PCB manually.',
        image: assetUrl('docs/socker-process3.png'),
      },
      {
        step: '04',
        title: 'Program: Assembly the Components',
        desc: 'Assembled and programmed the logic for every component.',
        image: assetUrl('docs/socker-process4.png'),
      },
      {
        step: '05',
        title: 'Building the Acrylic Casing',
        desc: 'Once the system was running, the device casing was built using acrylic material, cut and assembled based on a sketch designed from the very beginning. The casing was crafted to be both functional and visually clean.',
        image: assetUrl('docs/socker-process5.jpg'),
      },
      {
        step: '06',
        title: 'Final Socker',
        desc: 'Completed device ready for demonstration at the open house.',
        image: assetUrl('docs/socker-process6.png'),
      },
    ],
  },
  {
    id: 'trashey',
    lockerCode: '#02',
    category: 'web',
    domainLabel: 'Web Development',
    title: 'Trashey',
    shortTitle: 'Trashey',
    year: '2023',
    type: 'Group Project (2 people)',
    role: 'Frontend & Backend',
    tools: ['PHP Native', 'Laravel', 'MySQL', 'UI/UX Design'],
    summary:
      'A fully functional web platform that converts waste into digital coins. Users submit waste items (used cooking oil, plastic bottles, skincare packaging) for pickup and recycling, and receive coins redeemable for products or cash, creating a circular economy incentive.',
    impact:
      'Developed the entire platform independently, from UI design to backend logic, QR code integration via Laravel, and coin redemption system. The website was fully functional and demonstrated at school with complete features.',
    learned:
      'Learned full-stack web development end-to-end. Discovered the power of combining technology with behavioral incentives to drive real-world environmental change. It was my first time handling software end-to-end, and I enjoyed every process of making this website!',
    demoVideo: '',
    tags: ['PHP', 'Laravel', 'MySQL', 'UI/UX Design', 'Circular Economy', 'Full-Stack'],
    report: '',
    cover: assetUrl('docs/trashey-thumbnail.png'),
    coverType: 'image',
    coverPoster: assetUrl('docs/trashey-thumbnail.png'),
    docs: [],
    process: [
      {
        step: '01',
        title: 'Ideation & System Design',
        desc: 'Defined the platform concept by mapping the full user flow from waste submission to coin earning and redemption. Planned the database structure and determined all the features needed to make the circular economy system work.',
        image: assetUrl('docs/trashey-process2.png'),
      },
      {
        step: '02',
        title: 'UI Design & Frontend',
        desc: 'Designed the website layout before coding, covering the main page, waste submission form, user coin dashboard, and redemption page. Implemented directly using PHP Native with a focus on clarity and ease of use.',
        image: assetUrl('docs/trashey-process1.png'),
      },
      {
        step: '03',
        title: 'Backend & QR Code Integration',
        desc: 'Built the backend logic using Laravel, including the coin system, QR code generation for waste pickup verification, and the full redemption flow that allows users to convert coins into products or cash.',
        image: assetUrl('docs/trashey-process3.png'),
      },
    ],
  },
  {
    id: 'productive-clock',
    lockerCode: '#03',
    category: 'iot',
    domainLabel: 'IoT & Embedded Systems',
    title: 'Productive Clock',
    shortTitle: 'PClock',
    year: '2024',
    type: 'Individual',
    role: 'Solo Developer & Designer',
    tools: ['ESP32', 'LED Matrix RGB P10', 'PHP', 'Laravel'],
    summary:
      'A multifunctional LED matrix clock designed to help people stay focused without being distracted by their phones. Features include a Pomodoro timer, daily prayer schedule, sleep light, and classroom countdown timer, all controlled remotely via smartphone.',
    impact:
      'Built the entire hardware wiring and software system independently. Navigated complex wiring challenges through repeated iteration. Presented at final year seminar with positive feedback and recommendation for further development. Currently in personal daily use.',
    learned:
      'Learned to persist through hardware failure and iterate methodically. Understood how a single device can serve multiple real-life needs through thoughtful feature design, and how user observation drives better product decisions. Doing all roles alone made me fall in love with product design!',
    demoVideo: assetUrl('docs/productive-clock-demo.mp4'),
    tags: ['IoT', 'ESP32', 'LED Matrix', 'PHP', 'Product Design'],
    report: 'https://drive.google.com/file/d/1hdX7gKB_rahAodwSr6FOhQZYVESMf521/view?usp=sharing',
    cover: assetUrl('docs/Productive Clock.jpg'),
    coverType: 'image',
    docs: [],
    process: [
      {
        step: '01',
        title: 'Planning & Sketching',
        desc: 'Started with a brainstorming session sparked by observation during my internship: the office was far from a mosque, and people needed clear time reminders to stay productive without checking their phones.',
        image: assetUrl('docs/pclock-process1.jpg'),
      },
      {
        step: '02',
        title: 'Design System',
        desc: 'Mapped out how each feature would work from start to finish. This was the most complex part: visualizing device behavior before any physical build began and refining it through multiple revisions.',
        image: assetUrl('docs/pclock-process2.jpg'),
      },
      {
        step: '03',
        title: 'Wiring the Components',
        desc: 'Assembled all components onto a PCB manually based on the circuit design. Learned power budgeting, running ESP32 solely on an adapter, and troubleshooting short circuits.',
        image: assetUrl('docs/pclock-process3.jpg'),
      },
      {
        step: '04',
        title: 'Assembling the Case',
        desc: 'Built the device casing using plywood, nailed together to securely hold and protect the wired components inside.',
        image: assetUrl('docs/pclock-process4.jpg'),
      },
      {
        step: '05',
        title: 'Programming',
        desc: 'Wrote code for each component separately, then integrated them one by one. This was my favorite and most mentally demanding stage.',
        image: assetUrl('docs/pclock-process6.png'),
      },
      {
        step: '06',
        title: 'Designing the Product Mascot',
        desc: 'Created a custom product mascot named PClock in a signature purple identity so the hardware felt like a complete, thoughtful product.',
        image: assetUrl('docs/pclock-process7.png'),
      },
      {
        step: '07',
        title: 'Final Product',
        desc: 'Finished Productive Clock in daily operation.',
        image: assetUrl('docs/pclock-process5.png'),
      },
    ],
  },
  {
    id: 'line-follower',
    lockerCode: '#04',
    category: 'iot',
    domainLabel: 'IoT & Embedded Systems',
    title: 'Line Follower Robot',
    shortTitle: 'Line Follower',
    year: '2025',
    type: 'Group Project (4 people)',
    role: 'Hardware Builder & Co-developer',
    tools: ['Arduino', 'IR Sensors', 'Motor Driver', 'EasyEDA'],
    summary:
      'A line-following robot built and programmed to autonomously navigate a track using infrared sensors. The robot detects a contrasting line on the ground and adjusts motor speed in real time to stay on course.',
    impact:
      'Handled the complete hardware assembly, EasyEDA PCB layout, and wiring independently, while contributing to the programming logic and sensor calibration.',
    learned:
      'Gained foundational experience in robotics, custom PCB printing, sensor integration, and real-time control logic while collaborating efficiently in a 4-person engineering team.',
    demoVideo: '',
    tags: ['Robotics', 'Arduino', 'IR Sensor', 'Hardware', 'Teamwork'],
    report: '',
    cover: assetUrl('docs/cover-lf.png'),
    coverType: 'image',
    docs: [],
    process: [
      {
        step: '01',
        title: 'PCB Design',
        desc: 'Designed the custom PCB layout using EasyEDA. This was my first time printing a PCB, solving layout errors one by one.',
        image: assetUrl('docs/lf-process1.JPG'),
      },
      {
        step: '02',
        title: 'Wiring & Soldering',
        desc: 'Soldered every component carefully onto the printed PCB and debugged joints together as a team.',
        image: assetUrl('docs/lf-process2.JPG'),
      },
      {
        step: '03',
        title: 'Programming',
        desc: 'Tested each sensor and motor module individually before uniting them into the autonomous navigation program.',
        image: assetUrl('docs/lf-process3.JPG'),
      },
      {
        step: '04',
        title: 'Calibration',
        desc: 'Calibrated all IR sensors prior to running the robot for accurate track detection and smooth cornering.',
        image: assetUrl('docs/lf-process4.PNG'),
      },
      {
        step: '05',
        title: 'Final Robot',
        desc: 'Completed autonomous line follower robot.',
        image: assetUrl('docs/lf-process5.png'),
      },
    ],
  },
  {
    id: 'fuse-mascot',
    lockerCode: '#05',
    category: 'design',
    domainLabel: 'Graphic Design',
    title: 'FUSE Mascot: Fuzio',
    shortTitle: 'FUSE Mascot',
    year: '2024-2025',
    type: 'Individual',
    role: 'Illustrator & Creative Director',
    tools: ['Affinity Illustrator', 'Character Design', 'Event Branding'],
    summary:
      'A fully original astronaut mascot character designed for FUSE, an annual exhibition event at my department. The character, Fuzio, continues a universe from the previous year, depicting an astronaut who has reached outer space and discovered a black hole leading to a tropical forest.',
    impact:
      'Produced the complete character illustration from scratch over 2 months, used as the primary visual asset across all event materials. Designed every detail from helmet shading to color palette and chest insignia independently.',
    learned:
      'Deepened my understanding of visual storytelling and character consistency. Learned how design choices (color, form, posture) communicate narrative without words and make a mascot the soul of an event brand.',
    demoVideo: '',
    tags: ['Illustration', 'Character Design', 'Visual Storytelling', 'Affinity Illustrator', 'Event Branding'],
    report: '',
    cover: assetUrl('docs/image.png'),
    coverType: 'image',
    docs: [],
    process: [
      {
        step: 'POSTER',
        title: 'Event Banner',
        desc: 'Main promotional banner featuring Fuzio in the FUSE exhibition universe.',
        image: assetUrl('docs/poster.png'),
      },
      {
        step: 'FUZIO 01',
        title: 'Mascot Exploration',
        desc: 'Character sheet and helmet lighting refinement.',
        image: assetUrl('docs/21.png'),
      },
      {
        step: 'FUZIO 02',
        title: 'Mascot Pose & Branding',
        desc: 'Final character pose adapted across event collateral.',
        image: assetUrl('docs/22.png'),
      },
    ],
  },
  {
    id: 'fruit-freshness-detection',
    lockerCode: '#06',
    category: 'infra-ai',
    domainLabel: 'AI Image Classification',
    title: 'Fruit Freshness Detection',
    shortTitle: 'Fruit Freshness',
    year: '',
    type: 'AI Application',
    role: 'Developer',
    tools: ['Computer Vision', 'CNN', 'Image Classification', 'Deep Learning'],
    summary:
      'Developed an AI application that classifies fruit as fresh or rotten from images using computer vision and convolutional neural network (CNN) modeling.',
    impact:
      'Built an image classification workflow focused on distinguishing fresh fruit from rotten fruit directly from visual input.',
    learned:
      'Detailed project write-up and demo screenshots will be added soon. Listed from CV (UPDATE LAST.pdf).',
    demoVideo: '',
    tags: ['AI', 'Computer Vision', 'Image Classification', 'CNN', 'Deep Learning'],
    report: '',
    cover: '',
    coverType: 'image',
    docs: [],
    process: [],
  },
  {
    id: 'smart-gate-cattle-barn',
    lockerCode: '#07',
    category: 'iot',
    domainLabel: 'IoT Automation System',
    title: 'Smart Gate for Cattle Barn',
    shortTitle: 'Smart Gate',
    year: '',
    type: 'IoT Automation',
    role: 'Developer',
    tools: ['IoT', 'Embedded Systems', 'Sensors', 'Automation'],
    summary:
      'Developed an IoT-based automatic gate system to control access to a cattle barn.',
    impact:
      'Applied IoT device integration and control logic to automate physical gate access for livestock management.',
    learned:
      'Detailed wiring photos, components, and build notes will be added soon. Listed from CV (UPDATE LAST.pdf).',
    demoVideo: '',
    tags: ['IoT', 'Automation', 'Embedded Systems', 'Smart Gate'],
    report: '',
    cover: '',
    coverType: 'image',
    docs: [],
    process: [],
  },
  {
    id: 'team-project-management-app',
    lockerCode: '#08',
    category: 'web',
    domainLabel: 'Application Development',
    title: 'Team Project Management App',
    shortTitle: 'Team PM App',
    year: '',
    type: 'Application Development',
    role: 'Developer',
    tools: ['Application Development', 'Task Tracking', 'Team Coordination'],
    summary:
      'Developed an application for organizing tasks and coordinating team members on a project.',
    impact:
      'Structured workflows to help project teams organize responsibilities and keep track of shared tasks in one place.',
    learned:
      'Detailed architecture notes and screenshots will be added soon. Listed from CV (UPDATE LAST.pdf).',
    demoVideo: '',
    tags: ['Application Development', 'Task Management', 'Teamwork'],
    report: '',
    cover: '',
    coverType: 'image',
    docs: [],
    process: [],
  },
]
