import {
  siAngular,
  siAntdesign,
  siApacheecharts,
  siCaddy,
  siDocker,
  siExpo,
  siExpress,
  siGit,
  siGithubactions,
  siGmail,
  siGoogleanalytics,
  siHtml5,
  siJavascript,
  siJest,
  siLess,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siRedux,
  siSass,
  siSequelize,
  siShopify,
  siSqlite,
  siTailwindcss,
  siTestinglibrary,
  siTurso,
  siTypescript,
  siVercel,
  siVite,
  siZod,
  type SimpleIcon,
} from "simple-icons";

export interface ResolvedTechIcon {
  id: string;
  path: string;
  color: string;
  stroke?: boolean;
}

const DARK_SAFE_COLOR: Record<string, string> = {
  nextdotjs: "#F5F5F5",
  vercel: "#F5F5F5",
  express: "#E5E5E5",
  expo: "#F5F5F5",
  angular: "#DD0031",
  prisma: "#CBD5E1",
  sqlite: "#38BDF8",
  less: "#60A5FA",
};

const fromSimpleIcon = (icon: SimpleIcon): ResolvedTechIcon => ({
  id: icon.slug,
  path: icon.path,
  color: DARK_SAFE_COLOR[icon.slug] ?? `#${icon.hex}`,
});

const MATCHERS: Array<[RegExp, ResolvedTechIcon]> = [
  [/react/i, fromSimpleIcon(siReact)],
  [/expo/i, fromSimpleIcon(siExpo)],
  [/next\.?js/i, fromSimpleIcon(siNextdotjs)],
  [/typescript/i, fromSimpleIcon(siTypescript)],
  [/javascript/i, fromSimpleIcon(siJavascript)],
  [/redux/i, fromSimpleIcon(siRedux)],
  [/tailwind/i, fromSimpleIcon(siTailwindcss)],
  [/sass/i, fromSimpleIcon(siSass)],
  [/\bless\b/i, fromSimpleIcon(siLess)],
  [/ant design/i, fromSimpleIcon(siAntdesign)],
  [/vite/i, fromSimpleIcon(siVite)],
  [/nestjs/i, fromSimpleIcon(siNestjs)],
  [/node\.?js/i, fromSimpleIcon(siNodedotjs)],
  [/prisma/i, fromSimpleIcon(siPrisma)],
  [/sequelize/i, fromSimpleIcon(siSequelize)],
  [/postgres/i, fromSimpleIcon(siPostgresql)],
  [/mysql/i, fromSimpleIcon(siMysql)],
  [/turso|libsql/i, fromSimpleIcon(siTurso)],
  [/sqlite/i, fromSimpleIcon(siSqlite)],
  [/zod/i, fromSimpleIcon(siZod)],
  [/docker/i, fromSimpleIcon(siDocker)],
  [/caddy/i, fromSimpleIcon(siCaddy)],
  [/github actions/i, fromSimpleIcon(siGithubactions)],
  [/vercel/i, fromSimpleIcon(siVercel)],
  [/\bgit\b/i, fromSimpleIcon(siGit)],
  [/jest/i, fromSimpleIcon(siJest)],
  [/testing library/i, fromSimpleIcon(siTestinglibrary)],
  [/google analytics/i, fromSimpleIcon(siGoogleanalytics)],
  [/angular/i, fromSimpleIcon(siAngular)],
  [/express/i, fromSimpleIcon(siExpress)],
  [/gmail/i, fromSimpleIcon(siGmail)],
  [/echarts/i, fromSimpleIcon(siApacheecharts)],
  [/liquid/i, fromSimpleIcon(siShopify)],
  [/html/i, fromSimpleIcon(siHtml5)],
  [
    /\baws\b/i,
    {
      id: "aws",
      path: "M6.5 19a4.5 4.5 0 0 1 -.42 -8.98a7 7 0 0 1 13.84 0a4.5 4.5 0 0 1 -.42 8.98h-13z",
      color: "#FF9900",
      stroke: true,
    },
  ],
  [
    /sql server/i,
    {
      id: "sqlserver",
      path: "M12 6m-8 0a8 3 0 1 0 16 0a8 3 0 1 0 -16 0 M4 6v6a8 3 0 0 0 16 0v-6 M4 12v6a8 3 0 0 0 16 0v-6",
      color: "#EF4444",
      stroke: true,
    },
  ],
  [
    /dify/i,
    {
      id: "dify",
      path: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z",
      color: "#818CF8",
      stroke: true,
    },
  ],
  [
    /iron-session/i,
    {
      id: "ironsession",
      path: "M12 3l8 4v5c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V7l8-4z",
      color: "#34D399",
      stroke: true,
    },
  ],
  [
    /\bmsw\b/i,
    {
      id: "msw",
      path: "M4 7h16M4 12h10M4 17h13M18 14l2 2-2 2",
      color: "#FB923C",
      stroke: true,
    },
  ],
  [
    /gluestack/i,
    {
      id: "gluestack",
      path: "M12 4l-8 4l8 4l8 -4l-8 -4 M4 12l8 4l8 -4 M4 16l8 4l8 -4",
      color: "#38BDF8",
      stroke: true,
    },
  ],
  [
    /api|microservicios|modyo/i,
    {
      id: "code-accent",
      path: "M7 8l-4 4l4 4 M17 8l4 4l-4 4 M14 4l-4 16",
      color: "#38BDF8",
      stroke: true,
    },
  ],
];

const FALLBACK_ICON: ResolvedTechIcon = {
  id: "code-fallback",
  path: "M7 8l-4 4l4 4 M17 8l4 4l-4 4 M14 4l-4 16",
  color: "#94A3B8",
  stroke: true,
};

export const resolveTechIcon = (name: string): ResolvedTechIcon =>
  MATCHERS.find(([regex]) => regex.test(name))?.[1] ?? FALLBACK_ICON;

export const getUniqueTechIcons = (names: string[]): ResolvedTechIcon[] => {
  const byId = new Map<string, ResolvedTechIcon>();
  for (const name of names) {
    const icon = resolveTechIcon(name);
    if (!byId.has(icon.id)) {
      byId.set(icon.id, icon);
    }
  }
  return Array.from(byId.values());
};
