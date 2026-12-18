import rawPosts from './posts.json';

export const topics = ['Endpoints', 'Security', 'Automation', 'AI & Copilot'] as const;
export const contentTypes = ['Guide', 'Build', 'Insight'] as const;

export type Topic = (typeof topics)[number];
export type ContentType = (typeof contentTypes)[number];

const summaries: Record<number, string> = {
  941: 'Version two of my Intune lab reset: a forced tenant check, JSON backups of every object and category selection.',
  928: 'How Deployment Plans stage Intune apps and policies without manually changing assignments between rings.',
  674: 'What the Windows Hello change means for sign-in, enrollment and identity teams.',
  647: 'A hands-on look at Microsoft 365 Copilot Wave 3 and the features that matter at work.',
  572: 'Reset Intune policies in a lab tenant with PowerShell, a dry run and explicit confirmation.',
  583: 'What the move to user-based licensing changes for Endpoint Privilege Management.',
  520: 'What happened when Microsoft 365 Copilot became part of my daily workflow.',
  438: 'Building a bulk workflow for Windows Autopilot group tags without repetitive admin work.',
  402: 'Platform SSO on macOS, tested from configuration through the end-user experience.',
  357: 'Exploring the practical role of Microsoft 365 Copilot agents in everyday work.',
};

const topicMap: Record<number, Topic[]> = {
  941: ['Automation', 'Endpoints'],
  928: ['Endpoints', 'Security'],
  674: ['Security', 'Endpoints'], 647: ['AI & Copilot'], 572: ['Automation', 'Endpoints'],
  583: ['Endpoints'], 520: ['AI & Copilot'], 438: ['Automation', 'Endpoints'],
  402: ['Endpoints', 'Security'], 357: ['AI & Copilot'],
};

const typeMap: Record<number, ContentType> = {
  941: 'Build',
  928: 'Guide',
  674: 'Guide', 647: 'Insight', 572: 'Build', 583: 'Insight',
  520: 'Insight', 438: 'Build', 402: 'Guide', 357: 'Insight',
};

export const posts = rawPosts.map((post) => ({
  ...post,
  summary: summaries[post.id],
  topics: topicMap[post.id],
  type: typeMap[post.id],
}));

export type Post = (typeof posts)[number];
export const articleUrl = (post: Post) => `/article/${post.slug}`;

export const toolDetails: Record<number, { name: string; problem: string; technology: string[]; outcome: string }> = {
  941: {
    name: 'Intune lab reset · v2',
    problem: 'Resetting a lab tenant should never hit the wrong tenant or remove something you cannot get back.',
    technology: ['PowerShell 7', 'Microsoft Graph', 'Intune'],
    outcome: 'Scan 36 object types, back up each one as JSON, then delete only after typing the tenant domain.',
  },
  572: {
    name: 'Intune lab reset · original',
    problem: 'Leftover policies and configuration make lab tenants difficult to reset between demos.',
    technology: ['PowerShell', 'Microsoft Graph', 'Intune'],
    outcome: 'Preview configuration across 25 categories, then explicitly confirm a lab policy reset.',
  },
  438: {
    name: 'Autopilot group tags',
    problem: 'Assigning Windows Autopilot group tags one device at a time does not scale.',
    technology: ['PowerShell', 'Windows Autopilot', 'Microsoft Graph'],
    outcome: 'Apply group tags in bulk through a repeatable, auditable workflow.',
  },
};
