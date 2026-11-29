/**
 * Work history, newest first. Each job is one row in <WorkExperience>.
 *
 * Fields
 * - company     Display name. Also read by the intro via the `current` job.
 * - url         Company website; the whole row links here (the intro uses it too).
 * - logo        Static image import. Without one, <CompanyLogo> draws a monogram tile.
 * - tone        Tile colour behind the logo: 'light' | 'teal' | 'blue' | 'mono' | 'neutral'.
 * - period      Free-text date range, e.g. 'Oct. 2024 - Nov. 2025'.
 * - current     true on the job you're in now (the intro reads it).
 * - roles       Titles held, newest first; a promotion shows as "earlier → latest".
 * - impact      One line on what you did. Wrap numbers and outcomes in **double asterisks**
 *               to set them in white.
 * - points      Optional small bullets under the impact line (same ** emphasis).
 * - stack       Technologies, shown as a short mono line; keep it to the 5–6 that matter.
 */

// Logos are each company's own site icon, saved in src/assets/logos/.
import counselLogo from '@/assets/logos/counsel.png';
import lobLogo from '@/assets/logos/lob.png';
import zebraLogo from '@/assets/logos/zebra.png';

export const experience = [
  {
    company: 'Counsel Health',
    url: 'https://www.counselhealth.com',
    logo: counselLogo,
    tone: 'light',
    period: 'Nov. 2025 - Present',
    current: true,
    roles: ['Software Engineer'],
    // TODO(owner): swap in a line about what you build at Counsel, and add its `stack`.
    impact:
      'AI-native primary care, pairing medical AI with expert physicians. Acquired by **Oura Health**.',
  },
  {
    company: 'Lob',
    url: 'https://lob.com',
    logo: lobLogo,
    tone: 'light',
    period: 'Oct. 2024 - Nov. 2025',
    roles: ['Software Engineer II', 'Software Engineer'],
    impact:
      'Built and scaled the **USPS promotion portal** on Partner Experience: **50M+ mail pieces** delivered and **$12M+ in revenue**.',
    points: [
      'Designed APIs and orchestrated end-to-end workflows across Lob’s platform.',
      'Shipped critical fixes that improved **system reliability** and print-partner integrations.',
    ],
    stack: ['hapi.js', 'golang', 'typescript', 'postgres', 'terraform', 'nomad', 'sqs'],
  },
  {
    company: 'Zebra Technologies',
    url: 'https://zebra.com',
    logo: zebraLogo,
    tone: 'light',
    period: 'Mar. 2023 - Oct. 2024',
    roles: ['Software Engineer'],
    impact:
      'Built an **LLM-powered support chatbot** that cut customer support response times by **96%**.',
    points: [
      'Led the project’s **full lifecycle**, from backend integration to frontend UI/UX design.',
      'Mentored an intern through development workflows, code quality, and agile practices.',
    ],
    stack: ['llm', 'python', 'node.js', 'postgres', 'gcp', 'docker'],
  },
];
