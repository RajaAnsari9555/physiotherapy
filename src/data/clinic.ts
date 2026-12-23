export type CareMode = "Clinic" | "Home" | "Online";

export interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  summary: string;
  image: string;
  imageAlt: string;
  /** CSS object-position so the subject stays framed inside the card */
  imagePosition?: string;
  modes: Record<CareMode, string>;
}

export interface TreatmentStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface NeuroStage {
  id: string;
  kicker: string;
  title: string;
  body: string;
  metric: string;
  metricLabel: string;
}

export interface TechnologyItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  /** "contain" keeps the whole device/labels visible; "cover" fills the frame. */
  fit: "contain" | "cover";
  /** Panel colour behind the image (matches the photo's own background). */
  surface: string;
  specs: { label: string; value: string }[];
}

export interface ConditionItem {
  id: string;
  name: string;
  group: "Neurological" | "Spinal" | "Paediatric" | "Orthopaedic";
  detail: string;
}

export const CLINIC_INFO = {
  name: "MotionCare",
  tagline: "Robotic & Neuro Rehabilitation Centre",
  physio: {
    name: "Demo Neuro-Physiotherapist",
    qualification: "MPT Neuro (demo)",
    registration: "DEMO-REG-0000",
    years: "10+ (demo)",
    placeholderLine:
      "Demo Neuro-Physiotherapist · MPT Neuro (demo) · Reg. DEMO-REG-0000",
  },
  address: "Demo Address, New Delhi, India",
  phone: "+91 00000 00000",
  whatsapp: "+91 00000 00000",
  email: "clinic@example.com",
  contactDetails: "+91 00000 00000 · clinic@example.com",
  hours: "Monday–Saturday, 9:00 AM–6:00 PM",
  feePlaceholder: "₹1,500 (demo)",
  durationPlaceholder: "60 minutes",
} as const;

export const MARQUEE_PHRASE =
  "robotic gait training • neuro rehabilitation • measurable progress • tele-rehab at home";

export const ABOUT_COUNTERS = [
  {
    id: "robotics",
    numericValue: 6,
    displayFormat: "06",
    isPlaceholder: false,
    label: "Robotic & sensor-led therapies",
    detail: "Gait, wearable exoskeleton, arm, hand, balance, and tele-rehab.",
  },
  {
    id: "steps",
    numericValue: 4,
    displayFormat: "04",
    isPlaceholder: false,
    label: "Structured care stages",
    detail: "Assess, Plan, Train, and Track & transition.",
  },
  {
    id: "modes",
    numericValue: 3,
    displayFormat: "03",
    isPlaceholder: false,
    label: "Flexible delivery modes",
    detail: "Robotic clinic sessions, home visits, and guided tele-rehab.",
  },
  {
    id: "experience",
    numericValue: null,
    displayFormat: CLINIC_INFO.physio.years,
    isPlaceholder: true,
    label: "Years of neuro-rehab experience",
    detail: `Led by ${CLINIC_INFO.physio.name}, ${CLINIC_INFO.physio.qualification}.`,
  },
] as const;

export const NEURO_STAGES: NeuroStage[] = [
  {
    id: "repetition",
    kicker: "01 — repetition",
    title: "Hundreds of precise repetitions.",
    body: "The nervous system relearns movement through practice. Robotic assistance lets you complete far more guided, high-quality repetitions in a session than is possible by hand alone—without exhausting you or your therapist.",
    metric: "1,000+",
    metricLabel: "assisted steps possible in one gait session",
  },
  {
    id: "feedback",
    kicker: "02 — feedback",
    title: "Every movement, measured.",
    body: "Sensors track joint angles, force, symmetry, and timing in real time. You see your effort on screen as it happens, and your therapist adjusts assistance the moment you are ready for more.",
    metric: "Live",
    metricLabel: "joint, force & symmetry data on screen",
  },
  {
    id: "plasticity",
    kicker: "03 — neuroplasticity",
    title: "New pathways, steadily wired.",
    body: "Consistent, meaningful practice encourages the brain and spinal cord to strengthen surviving connections and form new ones—turning assisted movement into movement you own again.",
    metric: "1:1",
    metricLabel: "therapist-led plans built around daily independence",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "robotic-gait",
    title: "Robotic gait training",
    tag: "Lower limb",
    summary:
      "Body-weight-supported exoskeleton walking on a treadmill with live step-length, cadence, and symmetry analysis to rebuild a natural walking pattern.",
    image: "/images/gait-exoskeleton.webp",
    imageAlt:
      "Patient walking on a treadmill inside a robotic exoskeleton gait trainer with a step analysis screen",
    imagePosition: "50% 22%",
    modes: {
      Clinic: `Robot-assisted treadmill gait sessions at ${CLINIC_INFO.address} · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Home: `Home walking programme & carer training between robotic sessions · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Online: `Video gait review & progression of your home walking plan · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
    },
  },
  {
    id: "wearable-exoskeleton",
    title: "Wearable exoskeleton",
    tag: "Mobility",
    summary:
      "Over-ground walking in a powered wearable exoskeleton for spinal cord injury and severe weakness—standing tall and stepping with guided support.",
    image: "/images/wearable-exoskeleton.webp",
    imageAlt:
      "Young man walking with crutches while wearing a powered lower-limb exoskeleton",
    imagePosition: "50% 18%",
    modes: {
      Clinic: `Supervised over-ground exoskeleton walking at ${CLINIC_INFO.address} · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Home: `Home standing, transfer & mobility practice with your carer · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Online: `Remote check-ins to adjust standing & strength routines · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
    },
  },
  {
    id: "upper-limb-robotics",
    title: "Upper-limb robotics",
    tag: "Arm",
    summary:
      "An assist-as-needed robotic arm turns shoulder and elbow exercises into interactive reaching games, scoring every target you hit.",
    image: "/images/robotic-arm.webp",
    imageAlt:
      "Woman seated at a robotic arm rehabilitation device playing a reaching game on screen",
    imagePosition: "40% 40%",
    modes: {
      Clinic: `Gamified robotic arm sessions at ${CLINIC_INFO.address} · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Home: `Functional reach & daily-task practice in your own space · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Online: `Sensor-guided arm exercise coaching via video · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
    },
  },
  {
    id: "robotic-hand",
    title: "Robotic hand & glove",
    tag: "Hand",
    summary:
      "A soft robotic glove supports finger flexion and extension so you can practise grip, pinch, and release with feedback on every squeeze.",
    image: "/images/robotic-glove.webp",
    imageAlt: "Soft robotic rehabilitation glove gripping a teal therapy ball",
    imagePosition: "45% 45%",
    modes: {
      Clinic: `Robotic glove grip & dexterity training at ${CLINIC_INFO.address} · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Home: `Fine-motor & self-care task practice at home · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Online: `Guided hand programme with progress tracking · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
    },
  },
  {
    id: "balance-system",
    title: "Balance & falls prevention",
    tag: "Balance",
    summary:
      "A sensor-equipped balance platform with interactive visual games retrains weight shifting, reaction time, and steadiness in standing.",
    image: "/images/balance-system.webp",
    imageAlt:
      "Senior woman standing on an illuminated balance platform holding rails while watching a balance game",
    imagePosition: "40% 30%",
    modes: {
      Clinic: `Interactive balance platform sessions at ${CLINIC_INFO.address} · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Home: `In-home falls-risk review & balance practice · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Online: `Seated & supported balance sessions with family guidance · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
    },
  },
  {
    id: "tele-rehab",
    title: "Tele-rehab at home",
    tag: "Remote",
    summary:
      "Wearable motion sensors and live video sessions keep therapy going between clinic visits, with a progress dashboard you and your family can follow.",
    image: "/images/tele-rehab.webp",
    imageAlt:
      "Older man wearing an arm sensor following a physiotherapist on a tablet video call with a progress dashboard",
    imagePosition: "35% 50%",
    modes: {
      Clinic: `Start in clinic, then continue remotely at ${CLINIC_INFO.address} · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Home: `Sensor set-up & first session in your home · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Online: `Live video therapy with sensor-tracked progress · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
    },
  },
];

export const TECHNOLOGY: TechnologyItem[] = [
  {
    id: "gait-trainer",
    name: "Treadmill gait trainer",
    category: "Body-weight supported walking",
    description:
      "An overhead harness and robotic leg orthoses guide hips and knees through a natural stepping pattern while your therapist adjusts support, speed, and guidance force step by step.",
    image: "/images/gait-trainer-cutout.webp",
    imageAlt:
      "Therapist guiding a patient walking in a robotic treadmill gait trainer with monitor",
    fit: "contain",
    surface: "#101615",
    specs: [
      { label: "Support", value: "Adjustable body-weight unloading" },
      { label: "Feedback", value: "Real-time gait parameters" },
      { label: "Best for", value: "Stroke, SCI, TBI, CP" },
    ],
  },
  {
    id: "sensor-training",
    name: "Wearable sensor training",
    category: "Self-initiated, active practice",
    description:
      "Small motion sensors on the arm and chest plus a hand module turn everyday movements into on-screen tasks, giving augmented feedback so you practise actively—not passively.",
    image: "/images/sensor-training.webp",
    imageAlt:
      "Man using a hand module and arm motion sensors connected to a laptop for upper-limb training",
    fit: "cover",
    surface: "#101615",
    specs: [
      { label: "Sensors", value: "Arm, chest & hand module" },
      { label: "Feedback", value: "Augmented performance display" },
      { label: "Use", value: "Clinic & home" },
    ],
  },
  {
    id: "arm-exoskeleton",
    name: "Arm exoskeleton",
    category: "Weight-supported reaching",
    description:
      "An arm exoskeleton offsets the weight of your limb so even small amounts of active movement count, letting you explore reach and grasp inside a large, safe workspace.",
    image: "/images/arm-therapy-session.webp",
    imageAlt:
      "Smiling patient using an arm exoskeleton rehabilitation device with a therapist beside her",
    fit: "cover",
    surface: "#101615",
    specs: [
      { label: "Support", value: "Adjustable arm weight relief" },
      { label: "Range", value: "3D functional workspace" },
      { label: "Best for", value: "Early & chronic arm recovery" },
    ],
  },
];

export const CONDITIONS: ConditionItem[] = [
  {
    id: "stroke",
    name: "Stroke",
    group: "Neurological",
    detail: "Walking, arm & hand recovery after ischaemic or haemorrhagic stroke.",
  },
  {
    id: "sci",
    name: "Spinal cord injury",
    group: "Spinal",
    detail: "Standing, stepping, trunk control & transfer training.",
  },
  {
    id: "tbi",
    name: "Traumatic brain injury",
    group: "Neurological",
    detail: "Balance, coordination & dual-task retraining.",
  },
  {
    id: "parkinsons",
    name: "Parkinson's disease",
    group: "Neurological",
    detail: "Gait rhythm, freezing strategies & falls prevention.",
  },
  {
    id: "ms",
    name: "Multiple sclerosis",
    group: "Neurological",
    detail: "Fatigue-aware strength, balance & walking endurance.",
  },
  {
    id: "cp",
    name: "Cerebral palsy",
    group: "Paediatric",
    detail: "Playful, game-based gait & upper-limb practice.",
  },
  {
    id: "gbs",
    name: "Guillain-Barré syndrome",
    group: "Neurological",
    detail: "Graded recovery of strength, standing & walking.",
  },
  {
    id: "neuropathy",
    name: "Peripheral neuropathy",
    group: "Neurological",
    detail: "Sensory-balance training & safe mobility.",
  },
  {
    id: "ortho",
    name: "Post-surgery & joint replacement",
    group: "Orthopaedic",
    detail: "Early, supported walking & range of motion.",
  },
  {
    id: "elderly",
    name: "Age-related mobility loss",
    group: "Orthopaedic",
    detail: "Balance, strength & confidence for independent living.",
  },
];

export const TREATMENT_STEPS: TreatmentStep[] = [
  {
    number: "01",
    title: "Assess",
    description:
      "A detailed neurological examination, standardised outcome measures, and sensor-based gait or arm analysis give us a clear, measurable baseline.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Together we set realistic goals around daily life—walking to the shop, dressing, returning to work—and choose the right mix of robotic and hands-on therapy.",
  },
  {
    number: "03",
    title: "Train",
    description:
      "Intensive, high-repetition robotic sessions combined with one-to-one neuro-physiotherapy, with assistance reduced as your own control returns.",
  },
  {
    number: "04",
    title: "Track",
    description:
      "Regular re-assessments show your progress in numbers, and tele-rehab with wearable sensors keeps you moving between clinic visits.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "who-for",
    question: "Who can benefit from robotic rehabilitation?",
    answer:
      "Robotic therapy supports people recovering from stroke, spinal cord injury, traumatic brain injury, Parkinson's disease, multiple sclerosis, cerebral palsy, and other neurological or orthopaedic conditions. Your first assessment confirms whether it is suitable for you and which devices fit your goals.",
  },
  {
    id: "replace-therapist",
    question: "Does the robot replace my physiotherapist?",
    answer:
      "No. Every session is led one-to-one by a neuro-physiotherapist. The robotics allow more repetitions and precise measurement, while your therapist sets assistance levels, corrects movement quality, and combines hands-on techniques.",
  },
  {
    id: "safe",
    question: "Is robotic therapy safe?",
    answer:
      "Devices are set up for your height, weight, and joint range, with harness support, emergency stops, and continuous supervision. We screen for medical precautions before your first session and adjust intensity as you progress.",
  },
  {
    id: "sessions",
    question: "How many sessions will I need?",
    answer:
      "It depends on your condition, time since injury, and goals. Many programmes run several sessions a week over a number of weeks, with re-assessments so you can see your progress in numbers before deciding next steps.",
  },
  {
    id: "hours-fees",
    question: "What are your hours and session fees?",
    answer: `The centre is open ${CLINIC_INFO.hours}. Standard sessions run for ${CLINIC_INFO.durationPlaceholder} with demo fees listed at ${CLINIC_INFO.feePlaceholder}. Exact pricing for robotic, home, and tele-rehab sessions is confirmed before you book.`,
  },
  {
    id: "what-to-bring",
    question: "What should I bring to my first visit?",
    answer:
      "Bring any discharge summaries, scan reports, medication lists, and walking aids or orthoses you use. Wear comfortable clothing and supportive closed shoes, and feel free to bring a family member or carer.",
  },
];

export const PAIN_AREA_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  ...CONDITIONS.map((c) => c.name),
  "Other",
] as const;
