export type PathType = string | ((id: unknown) => string)

export const PATH_PROTECTED = {
  dashboard: "/dashboard",
  designs: "/designs",
  interviews: "/interviews",
  scripts: "/scripts",
  credentials: "/credentials",
} as const satisfies Record<string, PathType>

export const PATH = {
  nil: "#",
  home: "/",
  login: "/",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  apiDocs: "/swagger",
  ...PATH_PROTECTED,
} as const satisfies Record<string, PathType>

export const PATHS = Object.values(PATH).filter((path) => path !== "#")
