export type CareerMetric = {
  icon: string;
  value: string;
  label: string;
};

export type LinkedText =
  | string
  | {
      text?: string;
      title?: string;
      name?: string;
      url?: string;
    };

export type CareerContext = {
  field?: string;
  fieldUrl?: string;
  type?: string;
};

export type CareerFit = {
  chips?: [string, string][];
  scores?: [string, string][];
  success_traits?: LinkedText[];
  note?: string;
};

export type CareerPathItem = {
  key: string;
  title: string;
  income?: string;
  desc?: string;
  insight?: string;
  tasks?: LinkedText[];
  skills?: LinkedText[];
  next?: LinkedText[];
  fdi?: {
    salary?: string;
    english?: string;
    skills?: string;
    discipline?: string;
  };
};

export type CareerJob = {
  key: string;
  title: string;
  short?: string;
  subtitle?: string;
  role?: string;
  responsibilities?: LinkedText[];
  tasks?: LinkedText[];
  skills?: LinkedText[];
  degree?: LinkedText[];
  day?: LinkedText[];
  next?: string;
};

export type CareerSkill = {
  name?: string;
  text?: string;
  title?: string;
  url?: string;
  level?: string;
  percent?: string;
};

export type CareerToolGroup =
  | [string, string]
  | {
      label?: string;
      items?: LinkedText[];
    };

export type CareerForecastItem = [string, string];
export type CareerAiRow = [string, string, string];
export type CareerMarketRow = [string, string, string];
export type CareerFaqItem = [string, string];

export type CareerTransition =
  | [string, string, string]
  | {
      title?: string;
      url?: string;
      desc?: string;
    };

export type CareerLifeSection = {
  title: string;
  items?: LinkedText[];
};

export type CareerSchool = {
  name: string;
  strength?: string;
  url?: string;
};

export type Career = {
  slug?: string;
  kicker?: string;
  postTitle?: string;

  context?: CareerContext;
  title: string;
  lead?: string;

  planUrl?: string;
  compareUrl?: string;

  metrics?: CareerMetric[];
  fit?: CareerFit;
  profile?: [string, string][];

  path?: CareerPathItem[];
  jobs?: CareerJob[];

  skills?: Array<CareerSkill | [string, string]>;
  tools?: CareerToolGroup[];

  ai?: CareerAiRow[];
  ai_future?: {
    survival?: LinkedText[];
  };

  forecast?: CareerForecastItem[];
  transitions?: CareerTransition[];
  market?: CareerMarketRow[];

  career_life?: CareerLifeSection[];
  mistakes?: LinkedText[];

  faq?: CareerFaqItem[];
  schools?: CareerSchool[];

  conclusion?: string;
};