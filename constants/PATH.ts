export const PATH = {
  nil: "#",
  home: "/",
  apiDocs: "/swagger",
} as const;

export const PATHS = Object.values(PATH).filter((path) => path !== "#");
