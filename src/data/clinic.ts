export type CareMode = "Clinic" | "Home" | "Online";

export interface BodyHotspot {
  id: string;
  counter: string;
  area: string;
  title: string;
  treatment: string;
  focusPoints: string[];
  /** Position in 3D scene space (after model centering & facing rotation) */
  position: [number, number, number];
  /** Preferred camera azimuth angle (radians) so the area faces the viewer cleanly */
  targetAzimuth: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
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

export const CLINIC_INFO = {
  name: "MotionCare",
  physio: {
    name: "Demo Physiotherapist",
    qualification: "BPT (demo)",
    registration: "DEMO-REG-0000",
    years: "5+ (demo)",
    placeholderLine: "Demo Physiotherapist · BPT (demo) · Reg. DEMO-REG-0000",
  },
  address: "Demo Address, New Delhi, India",
  phone: "+91 00000 00000",
  whatsapp: "+91 00000 00000",
  email: "clinic@example.com",
  contactDetails: "+91 00000 00000 · clinic@example.com",
  hours: "Monday–Saturday, 9:00 AM–6:00 PM",
  feePlaceholder: "₹800 (demo)",
  durationPlaceholder: "45 minutes",
} as const;

export const HERO_HOTSPOTS: BodyHotspot[] = [
  {
    id: "neck",
    counter: "area 01 / 04",
    area: "Neck",
    title: "Cervical spine & upper trapezius",
    treatment:
      "Gentle cervical joint mobilisation, deep neck flexor endurance training, and practical workstation ergonomics to ease stiffness and support comfortable head movement.",
    focusPoints: [
      "Cervical range-of-motion check",
      "Postural load pacing",
      "Guided home mobility drills",
    ],
    position: [0, 0.35, 0.056],
    targetAzimuth: 0.18,
  },
  {
    id: "shoulder",
    counter: "area 02 / 04",
    area: "Shoulder",
    title: "Rotator cuff & scapular mechanics",
    treatment:
      "Scapular control assessment, graded tendon and cuff loading, and thoracic mobility work to help restore comfortable overhead reach and daily lifting.",
    focusPoints: [
      "Rotator cuff strength testing",
      "Thoracic & scapular cueing",
      "Progressive resistance plan",
    ],
    position: [0.132, 0.272, 0.01],
    targetAzimuth: 0.45,
  },
  {
    id: "lower-back",
    counter: "area 03 / 04",
    area: "Lower Back",
    title: "Lumbar spine & hip support",
    treatment:
      "Detailed lumbar movement screening, graded trunk and hip strengthening, and activity pacing designed to build movement confidence during sitting, walking, and lifting.",
    focusPoints: [
      "Lumbar & hip mobility screen",
      "Graded core stability work",
      "Flare-up self-management plan",
    ],
    position: [0, 0.06, -0.086],
    targetAzimuth: 3.1,
  },
  {
    id: "knee",
    counter: "area 04 / 04",
    area: "Knee",
    title: "Joint stability & lower-limb load",
    treatment:
      "Quadriceps, hamstring, and hip-control conditioning paired with gait and stair-load progressions to support steadier walking and structured return to activity.",
    focusPoints: [
      "Single-leg balance & tracking",
      "Targeted strength progressions",
      "Load-management guidance",
    ],
    position: [0.068, -0.23, 0.028],
    targetAzimuth: 0.25,
  },
];

export const MARQUEE_PHRASE =
  "home visits • one-to-one sessions • exercise plans";

export const ABOUT_STATEMENT = `Movement should feel steady, clear, and yours again. Every session at ${CLINIC_INFO.name} pairs unhurried one-to-one assessment with practical exercise plans tailored to your routine—in clinic, at home, or online.`;

export const ABOUT_COUNTERS = [
  {
    id: "ratio",
    numericValue: 1,
    displayFormat: "1:1",
    isPlaceholder: false,
    label: "Dedicated one-to-one sessions",
    detail: "Unrushed time directly with your physiotherapist.",
  },
  {
    id: "steps",
    numericValue: 4,
    displayFormat: "04",
    isPlaceholder: false,
    label: "Structured care stages",
    detail: "Assess, Plan, Treat, and Keep moving.",
  },
  {
    id: "modes",
    numericValue: 3,
    displayFormat: "03",
    isPlaceholder: false,
    label: "Flexible delivery modes",
    detail: "Clinic visits, home visits, or online video.",
  },
  {
    id: "experience",
    numericValue: null,
    displayFormat: CLINIC_INFO.physio.years,
    isPlaceholder: true,
    label: "Clinical experience",
    detail: `Led by ${CLINIC_INFO.physio.name}, ${CLINIC_INFO.physio.qualification}.`,
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "back-neck-pain",
    title: "Back and neck pain",
    summary:
      "Thorough spinal assessment, hands-on mobilisation where appropriate, and graded movement plans for persistent stiffness, desk strain, or recurring aches.",
    image: "/service/Teal Highlight on Lower Back.png",
    imageAlt: "Physiotherapy illustration highlighting the lower back area",
    modes: {
      Clinic: `In-clinic assessment & hands-on care at ${CLINIC_INFO.address} · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Home: `Home ergonomic review & guided spinal mobility in your space · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Online: `Live posture & movement screen with custom video exercise plan · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
    },
  },
  {
    id: "sports-injury",
    title: "Sports injury",
    summary:
      "Load assessment, progressive tissue conditioning, and return-to-training milestones for sprains, strains, tendon overload, and joint soreness.",
    image: "/service/Focused Lunge with Teal Highlight.png",
    imageAlt:
      "Athlete performing a controlled lunge with teal highlight on the hip and thigh",
    modes: {
      Clinic: `In-clinic strength testing & rehab progressions at ${CLINIC_INFO.address} · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Home: `Home-based strength and movement retraining · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Online: `Remote training load review & progressive exercise programming · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
    },
  },
  {
    id: "post-surgery-rehab",
    title: "Post-surgery rehab",
    summary:
      "Structured, surgeon-aligned milestones for range of motion, swelling management, gait retraining, and strength rebuilding after orthopaedic procedures.",
    image: "/service/Teal Knee Glow Stretch Pose.png",
    imageAlt: "Single-leg balance and knee flexion exercise with teal highlight",
    modes: {
      Clinic: `Supervised milestone progressions at ${CLINIC_INFO.address} · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Home: `Early post-operative home visits for safe mobility & transfers · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Online: `Guided check-ins and exercise progression updates from home · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
    },
  },
  {
    id: "stroke-rehab",
    title: "Stroke rehab",
    summary:
      "Patient, goal-oriented neurological physiotherapy focused on balance, gait quality, upper-limb functional practice, and daily independence.",
    image: "/service/Posture Alignment Portrait with Cyan Spine Guide.png",
    imageAlt: "Standing posture alignment guide with cyan midline marker",
    modes: {
      Clinic: `Accessible clinic neurological rehab sessions at ${CLINIC_INFO.address} · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Home: `Familiar-environment gait, balance & functional task practice · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Online: `Carer-supported home exercise coaching via video · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
    },
  },
  {
    id: "elderly-mobility",
    title: "Elderly mobility",
    summary:
      "Gentle strength, sit-to-stand confidence, balance retraining, and walking-aid guidance to support safe, independent movement at home and outdoors.",
    image: "/service/Serene Studio Portrait with White Chair.png",
    imageAlt: "Supported standing balance exercise beside a white chair",
    modes: {
      Clinic: `Unhurried balance & lower-limb strength sessions at ${CLINIC_INFO.address} · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Home: `In-home falls-prevention & mobility practice with room review · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Online: `Seated & supported mobility sessions with family guidance · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
    },
  },
  {
    id: "home-physiotherapy",
    title: "Home physiotherapy",
    summary:
      "One-to-one physiotherapy brought directly to your doorstep when travel is difficult, energy is limited, or recovery works best in your own space.",
    image: "/service/Man Soothing Shoulder Pain.png",
    imageAlt: "Man gently holding neck and shoulder area with teal highlight",
    modes: {
      Clinic: `Switch seamlessly to clinic follow-ups at ${CLINIC_INFO.address} when ready · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Home: `Physiotherapist travels to you with portable assessment tools · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
      Online: `Between-visit video check-ins to adjust your home programme · ${CLINIC_INFO.durationPlaceholder} · ${CLINIC_INFO.feePlaceholder}`,
    },
  },
];

export const TREATMENT_STEPS: TreatmentStep[] = [
  {
    number: "01",
    title: "Assess",
    description:
      "We listen to your history, check joint range, strength, and movement patterns, and identify what is driving your discomfort or limitation.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Together we agree on realistic short-term milestones, session frequency, and whether clinic, home, or online care fits your week best.",
  },
  {
    number: "03",
    title: "Treat",
    description:
      "Focused one-to-one sessions combining hands-on manual therapy where helpful, guided movement retraining, and progressive loading.",
  },
  {
    number: "04",
    title: "Keep moving",
    description:
      "You leave with a clear, written exercise plan and pacing guidance so progress continues steadily between appointments.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "first-visit",
    question: "What happens during my first physiotherapy session?",
    answer:
      "Your first visit starts with a thorough conversation about your symptoms, medical history, and daily goals, followed by a physical movement assessment. You will receive a clear explanation of our findings, initial treatment, and a tailored starter exercise plan.",
  },
  {
    id: "referral",
    question: "Do I need a doctor's referral before booking?",
    answer:
      "In most cases you can book directly without a referral. If you have recent imaging reports, surgical discharge notes, or medication lists, please bring them along—and we will gladly coordinate with your doctor whenever helpful.",
  },
  {
    id: "hours-fees",
    question: "What are your clinic hours and session fees?",
    answer: `The clinic is open ${CLINIC_INFO.hours}. Standard sessions run for ${CLINIC_INFO.durationPlaceholder} with demo fees listed at ${CLINIC_INFO.feePlaceholder}. Exact availability and mode pricing for clinic, home, and online appointments are confirmed before you book.`,
  },
  {
    id: "home-visits",
    question: "How do home physiotherapy visits work?",
    answer:
      "Your physiotherapist travels to your address within our local service area bringing essential assessment equipment. Home visits are ideal after surgery, for elderly mobility support, neurological rehab, or whenever travelling to the clinic is impractical.",
  },
  {
    id: "online-sessions",
    question: "How effective are online physiotherapy consultations?",
    answer:
      "Online sessions work well for movement coaching, posture and workstation reviews, progressive exercise updates, and flare-up guidance. You only need a quiet space with enough room for your camera to see you standing or seated.",
  },
  {
    id: "what-to-wear",
    question: "What should I wear and bring to an appointment?",
    answer:
      "Wear comfortable, loose-fitting clothing that allows the area being assessed (such as your neck, shoulder, back, or knee) to move freely. Bring any relevant scan reports, surgical notes, or footwear you regularly exercise in.",
  },
];

export const PAIN_AREA_OPTIONS = [
  "Neck",
  "Shoulder",
  "Lower Back",
  "Knee",
  "Back and neck pain",
  "Sports injury",
  "Post-surgery rehab",
  "Stroke rehab",
  "Elderly mobility",
  "Home physiotherapy",
  "Other",
] as const;
