export type IssueCategory =
  | 'garbage'
  | 'water'
  | 'street_lights'
  | 'fire'
  | 'stagnation'
  | 'electricity';

export type IssueStatus = 'reported' | 'in_progress' | 'resolved';

export interface Issue {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  location: string;
  status: IssueStatus;
  upvotes: number;
  reporter_id: string;
  image_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface IssueUpvote {
  id: string;
  issue_id: string;
  user_id: string;
  created_at: string;
}

export interface IssueTimelineEntry {
  id: string;
  issue_id: string;
  status: IssueStatus;
  note: string | null;
  created_at: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name?: string;
}

export interface CategoryMeta {
  key: IssueCategory;
  label: string;
  description: string;
  icon: string;
  color: string;
  bgColor: string;
  bgColorDark: string;
  textColor: string;
  borderColor: string;
  tag?: string;
}

export interface StatusMeta {
  key: IssueStatus;
  label: string;
  color: string;
  bgColor: string;
  textColor: string;
  dotColor: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    key: 'garbage',
    label: 'Garbage Collection',
    description: 'Overflowing bins, uncollected waste, illegal dumping',
    icon: 'Trash2',
    color: 'emerald',
    bgColor: 'bg-emerald-100',
    bgColorDark: 'dark:bg-emerald-900/30',
    textColor: 'text-emerald-700',
    borderColor: 'border-emerald-200',
    tag: 'Most Reported',
  },
  {
    key: 'water',
    label: 'Water Supply',
    description: 'No water, low pressure, contaminated supply, pipe leaks',
    icon: 'Droplets',
    color: 'sky',
    bgColor: 'bg-sky-100',
    bgColorDark: 'dark:bg-sky-900/30',
    textColor: 'text-sky-700',
    borderColor: 'border-sky-200',
  },
  {
    key: 'street_lights',
    label: 'Street Lights',
    description: 'Non-functional lights, broken poles, dark stretches',
    icon: 'Lightbulb',
    color: 'amber',
    bgColor: 'bg-amber-100',
    bgColorDark: 'dark:bg-amber-900/30',
    textColor: 'text-amber-700',
    borderColor: 'border-amber-200',
  },
  {
    key: 'fire',
    label: 'Fire Hazard',
    description: 'Dry vegetation, exposed wires, unsafe storage',
    icon: 'Flame',
    color: 'red',
    bgColor: 'bg-red-100',
    bgColorDark: 'dark:bg-red-900/30',
    textColor: 'text-red-700',
    borderColor: 'border-red-200',
    tag: 'Urgent',
  },
  {
    key: 'stagnation',
    label: 'Water Stagnation',
    description: 'Waterlogging, poor drainage, mosquito breeding',
    icon: 'Waves',
    color: 'cyan',
    bgColor: 'bg-cyan-100',
    bgColorDark: 'dark:bg-cyan-900/30',
    textColor: 'text-cyan-700',
    borderColor: 'border-cyan-200',
  },
  {
    key: 'electricity',
    label: 'Electricity',
    description: 'Power outages, voltage issues, exposed wiring',
    icon: 'Zap',
    color: 'yellow',
    bgColor: 'bg-yellow-100',
    bgColorDark: 'dark:bg-yellow-900/30',
    textColor: 'text-yellow-700',
    borderColor: 'border-yellow-200',
  },
];

export const STATUSES: StatusMeta[] = [
  {
    key: 'reported',
    label: 'Reported',
    color: 'amber',
    bgColor: 'bg-amber-100 dark:bg-amber-900/40',
    textColor: 'text-amber-700 dark:text-amber-300',
    dotColor: 'bg-amber-500',
  },
  {
    key: 'in_progress',
    label: 'In Progress',
    color: 'blue',
    bgColor: 'bg-blue-100 dark:bg-blue-900/40',
    textColor: 'text-blue-700 dark:text-blue-300',
    dotColor: 'bg-blue-500',
  },
  {
    key: 'resolved',
    label: 'Resolved',
    color: 'green',
    bgColor: 'bg-green-100 dark:bg-green-900/40',
    textColor: 'text-green-700 dark:text-green-300',
    dotColor: 'bg-green-500',
  },
];

export function getCategoryMeta(key: IssueCategory): CategoryMeta {
  return CATEGORIES.find((c) => c.key === key) ?? CATEGORIES[0];
}

export function getStatusMeta(key: IssueStatus): StatusMeta {
  return STATUSES.find((s) => s.key === key) ?? STATUSES[0];
}
