export type WebDemoKind = 'fragments' | 'code' | 'store' | 'cargo';

export interface WebProject {
  slug: string;
  title: string;
  description?: string;
  body: string;
  status: 'draft' | 'published';
  order: number;
  demo: WebDemoKind;
  category: string;
  period: string;
  tools: string[];
  tags: string[];
}
