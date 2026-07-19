export type FieldCareer = {
  slug: string;
  title: string;
  careerUrl: string;
};

export type Field = {
  name: string;
  slug: string;
  url: string;
  count?: number;
  careers: FieldCareer[];
};

export type CareerToolItem = { text: string; url?: string };
export type CareerToolGroup = { label: string; items: CareerToolItem[] };
export type CareerTransition = { title: string; url: string; desc?: string };

export type CareerJob = {
  key?: string;
  title?: string;
  short?: string;
  subtitle?: string;
  role?: string;
  responsibilities?: string[];
  tasks?: string[];
  skills?: string[];
  degree?: string[];
  day?: string[];
  next?: string;
};

export type CareerSkill = {
  name: string;
  level?: string;
  percent?: string;
  url?: string;
};

export type CareerPathItem = {
  key: string;
  title: string;
  income?: string;
  years?: string;
  desc?: string;
  insight?: string;
  tasks?: string[];
  skills?: string[];
  next?: string[] | string;
  fdi?: {
    salary?: string;
    english?: string;
    skills?: string;
    discipline?: string;
  };
};

export type CareerData = {
  context?: { field?: string; fieldUrl?: string; type?: string };
  title: string;
  lead?: string;
  planUrl?: string;
  compareUrl?: string;
  path: CareerPathItem[];
  jobs?: CareerJob[];
  skills?: CareerSkill[];
  tools?: CareerToolGroup[];
  transitions?: CareerTransition[];
  mistakes?: string[];
};
