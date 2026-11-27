export type SkillIconName =
  | 'code'
  | 'brain'
  | 'sparkles'
  | 'cpu'
  | 'messageSquare'
  | 'server'
  | 'webhook'
  | 'layers'
  | 'shield'
  | 'lock'
  | 'cloud'
  | 'terminal';

export interface SkillItem {
  id: string;
  name: string;
  description: string;
  icon: SkillIconName;
  tags?: string[];
  isPlaceholderNote?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'green' | 'purple' | 'blue';
  skills: SkillItem[];
  extensibleNote: string;
}
