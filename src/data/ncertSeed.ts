import type { StudyHubData } from '../types/studyhub';

const OFFICIAL_NCERT_URL = 'https://ncert.nic.in/textbook.php';
const SEED_DATE = '2026-12-22T09:00:00.000Z';

export const NEW_NCERT_CLASS8_DATA: StudyHubData = {
  resources: [
    {
      id: 'ncert_math_ch1_notes',
      title: 'Ganita Prakash Ch 1 — A Square and A Cube',
      subject: 'Mathematics',
      type: 'Notes',
      description:
        'Key ideas from New NCERT Class 8 Mathematics (Ganita Prakash, Part 1):\n• A perfect square ends only in 0, 1, 4, 5, 6, or 9 (never 2, 3, 7, or 8).\n• Square numbers grow by adding consecutive odd numbers: 1 + 3 + 5 + ... + (2n − 1) = n².\n• Prime factorisation method: pair identical prime factors to find square roots; group into triples for cube roots.\n• Hardy–Ramanujan number: 1729 is the smallest number expressible as the sum of two cubes in two ways (1³ + 12³ and 9³ + 10³).',
      externalUrl: OFFICIAL_NCERT_URL,
      createdAt: SEED_DATE,
    },
    {
      id: 'ncert_math_ch2_notes',
      title: 'Ganita Prakash Ch 2 — Power Play',
      subject: 'Mathematics',
      type: 'Notes',
      description:
        'Laws of exponents & scientific notation (Ganita Prakash, Part 1):\n• Product rule: aᵐ × aⁿ = aᵐ⁺ⁿ\n• Quotient rule: aᵐ ÷ aⁿ = aᵐ⁻ⁿ (a ≠ 0)\n• Power of a power: (aᵐ)ⁿ = aᵐⁿ\n• Zero & negative exponents: a⁰ = 1 and a⁻ⁿ = 1 / aⁿ\n• Standard form writes very large or tiny values as k × 10ⁿ where 1 ≤ k < 10.',
      externalUrl: OFFICIAL_NCERT_URL,
      createdAt: '2026-12-22T08:55:00.000Z',
    },
    {
      id: 'ncert_sci_ch1_notes',
      title: 'Curiosity Ch 1 — Exploring the Investigative World of Science',
      subject: 'Science',
      type: 'Notes',
      description:
        'Highlights from New NCERT Class 8 Science (Curiosity):\n• Science advances through careful observation, testable hypotheses, controlled experiments, and honest recording of data.\n• A fair test changes one variable at a time while keeping other conditions constant.\n• Always record units, repeat trials to reduce error, and compare results against evidence rather than assumptions.',
      externalUrl: OFFICIAL_NCERT_URL,
      createdAt: '2026-12-22T08:50:00.000Z',
    },
    {
      id: 'ncert_sci_ch2_notes',
      title: 'Curiosity Ch 2 — The Invisible Living World: Beyond Our Naked Eye',
      subject: 'Science',
      type: 'Notes',
      description:
        'Microorganisms & cells overview (Curiosity):\n• Major groups of microorganisms: bacteria, fungi, protozoa, and algae; viruses reproduce only inside a host cell.\n• Useful microbes help make curd (Lactobacillus), rise bread dough (yeast), fix nitrogen (Rhizobium), and produce antibiotics.\n• Harmful microbes cause communicable diseases and spoil food; preservation methods include boiling, refrigeration, salting, drying, and pasteurisation.',
      externalUrl: OFFICIAL_NCERT_URL,
      createdAt: '2026-12-22T08:45:00.000Z',
    },
    {
      id: 'ncert_eng_ch1_notes',
      title: 'Poorvi Unit 1 — Wit and Wisdom (The Wit That Won Hearts)',
      subject: 'English',
      type: 'Notes',
      description:
        'Summary notes from New NCERT Class 8 English (Poorvi):\n• Central theme: calm intelligence, tact, and humour can resolve difficult conflicts far better than anger or force.\n• Focus vocabulary: wit, composure, diplomacy, insight, and perspective.\n• Writing practice: draft a short dialogue showing how attentive listening helps solve a disagreement respectfully.',
      externalUrl: OFFICIAL_NCERT_URL,
      createdAt: '2026-12-22T08:40:00.000Z',
    },
    {
      id: 'ncert_sst_ch1_notes',
      title: 'Exploring Society Ch 1 — Natural Resources and Their Use',
      subject: 'Social Science',
      type: 'Notes',
      description:
        'Key points from Exploring Society: India and Beyond (Part 1):\n• Natural resources include renewable resources (solar, wind, water, forests) and non-renewable resources (coal, petroleum, minerals).\n• Human skill and technology determine how materials from nature become useful resources.\n• Sustainable stewardship protects future generations through conservation, recycling, and fair distribution.',
      externalUrl: OFFICIAL_NCERT_URL,
      createdAt: '2026-12-22T08:35:00.000Z',
    },
    {
      id: 'ncert_hindi_notes',
      title: 'Malhar (मल्हार) — Chapter Reading & Grammar Guide',
      subject: 'Hindi',
      type: 'Notes',
      description:
        'New NCERT Class 8 Hindi (Malhar) study checklist:\n• Read chapters such as स्वदेश (Swadesh) and दो गौरैया (Do Gauraiya) focusing on central theme and imagery.\n• Practise vyakaran essentials: समास, उपसर्ग-प्रत्यय, मुहावरे, and अनुच्छेद लेखन.\n• Write 5–6 lines summarising the poet or author message in your own words after each lesson.',
      externalUrl: OFFICIAL_NCERT_URL,
      createdAt: '2026-12-22T08:30:00.000Z',
    },
    {
      id: 'ncert_sanskrit_notes',
      title: 'Deepakam (दीपकम्) Ch 1 — संगच्छध्वं संवदध्वम्',
      subject: 'Sanskrit',
      type: 'Notes',
      description:
        'New NCERT Class 8 Sanskrit (Deepakam) quick revision:\n• Core message: walk together, speak in harmony, and let our minds stay united in shared purpose.\n• Practise accurate उच्चारण (pronunciation), sandhi splits, and simple अन्वय (prose order) for each shloka.\n• Revise appendices for essential शब्दरूप and धातुरूप forms.',
      externalUrl: OFFICIAL_NCERT_URL,
      createdAt: '2026-12-22T08:25:00.000Z',
    },
    {
      id: 'ncert_math_hw_1',
      title: 'Ganita Prakash Ch 1 — Square & Cube Practice Set',
      subject: 'Mathematics',
      type: 'Homework',
      description:
        'Solve in your notebook:\n1. Check whether 784 and 1058 are perfect squares using prime factorisation.\n2. Find the smallest number by which 135 should be multiplied to get a perfect cube.\n3. Express 12² as a sum of consecutive odd numbers.',
      createdAt: '2026-12-22T08:20:00.000Z',
    },
    {
      id: 'ncert_sci_hw_1',
      title: 'Curiosity Ch 2 — Microorganisms Comparison Table',
      subject: 'Science',
      type: 'Assignment',
      description:
        'Prepare a one-page table comparing Bacteria, Fungi, Protozoa, and Algae under four columns: Habitat, One Useful Role, One Example, and Diagram Sketch.',
      createdAt: '2026-12-22T08:15:00.000Z',
    },
  ],
  videos: [
    {
      id: 'ncert_vid_math_ch1',
      title: 'Ganita Prakash Ch 1 — A Square and A Cube (Part 1)',
      subject: 'Mathematics',
      youtubeUrl: 'https://youtu.be/RE1zucilLTE',
      description: 'Concept walkthrough covering perfect squares, cubes, and patterns from the new Class 8 Maths textbook.',
      createdAt: SEED_DATE,
    },
    {
      id: 'ncert_vid_math_ch2',
      title: 'Ganita Prakash Ch 2 — Power Play (Part 1)',
      subject: 'Mathematics',
      youtubeUrl: 'https://youtu.be/DVyjG4uDEVk',
      description: 'Understanding powers, exponents, and laws of indices step by step.',
      createdAt: '2026-12-22T08:50:00.000Z',
    },
    {
      id: 'ncert_vid_sci_ch2',
      title: 'Curiosity Ch 2 — The Invisible Living World (One Shot)',
      subject: 'Science',
      youtubeUrl: 'https://www.youtube.com/watch?v=QUS-sW4comE',
      description: 'Full-chapter revision of microorganisms, cell basics, and preservation from the new Curiosity book.',
      createdAt: '2026-12-22T08:45:00.000Z',
    },
    {
      id: 'ncert_vid_eng_ch1',
      title: 'Poorvi Ch 1 — The Wit That Won Hearts (Explanation)',
      subject: 'English',
      youtubeUrl: 'https://www.youtube.com/watch?v=aY2tXGalnAA',
      description: 'Line-by-line explanation and key takeaways from Unit 1: Wit and Wisdom.',
      createdAt: '2026-12-22T08:40:00.000Z',
    },
    {
      id: 'ncert_vid_sst_ch1',
      title: 'Exploring Society Ch 1 — Natural Resources and Their Use',
      subject: 'Social Science',
      youtubeUrl: 'https://www.youtube.com/watch?v=8AJU-oA0b0o',
      description: 'Complete chapter explanation of renewable, non-renewable resources, and sustainable use.',
      createdAt: '2026-12-22T08:35:00.000Z',
    },
  ],
  announcements: [
    {
      id: 'ncert_ann_welcome',
      text: 'New NCERT Class 8 notes and video lectures (Ganita Prakash, Curiosity, Poorvi, Exploring Society, Malhar & Deepakam) are now live on StudyHub. Download official PDF textbooks directly from the links attached inside Notes.',
      subject: 'All Subjects',
      level: 'Important',
      createdAt: SEED_DATE,
    },
    {
      id: 'ncert_ann_math_hw',
      text: 'Please complete the Ganita Prakash Chapter 1 Square & Cube practice set in your Mathematics notebook before the next class.',
      subject: 'Mathematics',
      level: 'General',
      createdAt: '2026-12-22T08:30:00.000Z',
    },
  ],
  feedback: [],
  activity: [],
};
