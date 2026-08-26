export type CourseModule = {
  id: string;
  slug: string;
  order: number;
  title: string;
  description: string;
  estimatedTime: string;
  concepts: number;
  lessons: number;
  icon: string;
  available?: boolean;
};

export const courseModules: CourseModule[] = [
  {
    id: "01",
    slug: "fundamentos",
    order: 1,
    title: "Fundamentos",
    description: "Entenda repositórios, arquivos e o ciclo básico do Git.",
    estimatedTime: "8 min",
    concepts: 3,
    lessons: 4,
    icon: "⌁",
  },
  {
    id: "02",
    slug: "commits",
    order: 2,
    title: "Commits",
    description: "Registre mudanças pequenas, claras e fáceis de revisar.",
    estimatedTime: "10 min",
    concepts: 4,
    lessons: 5,
    icon: "●",
  },
  {
    id: "03",
    slug: "branches",
    order: 3,
    title: "Branches",
    description: "Trabalhe em novas ideias sem interromper a versão principal.",
    estimatedTime: "12 min",
    concepts: 4,
    lessons: 5,
    icon: "⑂",
  },
  {
    id: "04",
    slug: "pull-requests",
    order: 4,
    title: "Pull Requests",
    description: "Proponha mudanças, receba feedback e faça merges seguros.",
    estimatedTime: "14 min",
    concepts: 5,
    lessons: 6,
    icon: "⇄",
  },
  {
    id: "05",
    slug: "repositorios-remotos",
    order: 5,
    title: "Repositórios remotos",
    description: "Conecte o trabalho local ao GitHub com push, pull e fetch.",
    estimatedTime: "12 min",
    concepts: 4,
    lessons: 6,
    icon: "↥",
  },
  {
    id: "06",
    slug: "trabalho-em-equipe",
    order: 6,
    title: "Trabalho em equipe",
    description: "Resolva conflitos, revise código e registre coautoria.",
    estimatedTime: "13 min",
    concepts: 4,
    lessons: 5,
    icon: "∞",
  },
  {
    id: "07",
    slug: "automacao",
    order: 7,
    title: "Automação",
    description: "Use Actions para testar, revisar e publicar com confiança.",
    estimatedTime: "11 min",
    concepts: 4,
    lessons: 5,
    icon: "⚙",
  },
  {
    id: "08",
    slug: "open-source",
    order: 8,
    title: "Open source",
    description: "Organize releases, comunidade, segurança e contribuições.",
    estimatedTime: "15 min",
    concepts: 5,
    lessons: 6,
    icon: "✦",
  },
];
