import { afterEach, expect, it, vi } from "vitest";

const calculatorPath = "/us/2024-election-calculator";
const publicUrl = `https://www.policyengine.org${calculatorPath}`;
const directVisit = [
  {
    type: "header",
    key: "x-forwarded-host",
    value: "2024-election-dashboard-omega\\.vercel\\.app",
  },
];

afterEach(() => vi.unstubAllEnvs());

it.each([
  { setting: "unset", value: undefined, basePath: calculatorPath },
  { setting: "empty", value: "", basePath: undefined },
])("defines direct-host redirects with NEXT_PUBLIC_BASE_PATH $setting", async ({
  value,
  basePath,
}) => {
  vi.stubEnv("NEXT_PUBLIC_BASE_PATH", value);
  vi.resetModules();
  const { default: config } = await import("../../next.config");

  expect(config.basePath).toBe(basePath);
  expect(await config.redirects?.()).toStrictEqual([
    {
      source: "/",
      basePath: false,
      has: directVisit,
      destination: publicUrl,
      permanent: true,
    },
    {
      source: "/",
      has: directVisit,
      destination: publicUrl,
      permanent: true,
    },
    {
      source: "/:path*",
      has: directVisit,
      destination: `${publicUrl}/:path*`,
      permanent: true,
    },
  ]);
});
