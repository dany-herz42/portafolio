export function withBase(path: string) {
  const base = import.meta.env.BASE_URL;
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;

  if (!path || path === "/") {
    return normalizedBase;
  }

  return `${normalizedBase}${path.replace(/^\//, "")}`;
}

export function stripBase(pathname: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const normalized = pathname.replace(/\/$/, "") || "/";

  if (!base) {
    return normalized;
  }

  if (normalized === base) {
    return "/";
  }

  if (normalized.startsWith(`${base}/`)) {
    return normalized.slice(base.length) || "/";
  }

  return normalized;
}
