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

export type CareerGrowthData = {
  slug?: string;
  title: string;
  lead?: string;
  planUrl?: string;
  compareUrl?: string;
  context?: {
    field?: string;
    fieldUrl?: string;
    type?: string;
  };
  path: CareerPathItem[];
  jobs?: {
    title?: string;
    short?: string;
    skills?: string[];
    tasks?: string[];
    next?: string;
  }[];
  skills?: {
    name: string;
    level?: string;
    percent?: string;
    url?: string;
  }[];
  tools?: {
    label: string;
    items: {
      text: string;
      url?: string;
    }[];
  }[];
  transitions?: {
    title: string;
    url: string;
    desc?: string;
  }[];
  faq?: [string, string][];
  mistakes?: string[];
};

export type GrowthYearsCompact = {
  version?: string;
  generatedAt?: string;
  careers: {
    career: string;
    careerTitle?: string;
    field?: string;
    fieldSlug?: string;
    path: {
      key: string;
      title?: string;
      years: string;
      meaning?: string;
    }[];
  }[];
};

export type PathItem = CareerPathItem;

export type ToolGroup = {
  label: string;
  items: {
    text: string;
    url?: string;
  }[];
};

export type Transition = {
  title: string;
  url: string;
  desc?: string;
};

export type CareerData = {
  context?: {
    field?: string;
    fieldUrl?: string;
    type?: string;
  };
  title: string;
  lead?: string;
  planUrl?: string;
  compareUrl?: string;
  path: CareerPathItem[];
  jobs?: {
    title?: string;
    short?: string;
    skills?: string[];
    tasks?: string[];
    next?: string;
  }[];
  skills?: {
    name: string;
    level?: string;
    percent?: string;
    url?: string;
  }[];
  tools?: ToolGroup[];
  transitions?: Transition[];
  mistakes?: string[];
};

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

export type PickerKey = "field" | "career" | "current" | "target";