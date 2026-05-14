import type { TemplateComponent, TemplateMeta } from "./types";
import BlossomTemplate from "./blossom";
import SunsetTemplate from "./sunset";
import MintTemplate from "./mint";

export const TEMPLATES: Record<
  string,
  { meta: TemplateMeta; Component: TemplateComponent }
> = {
  blossom: {
    meta: {
      id: "blossom",
      name: "Blossom Pink",
      description: "Pink lembut & feminin, cocok untuk suasana romantis.",
      swatch: {
        from: "from-blossom-200",
        via: "via-blossom-100",
        to: "to-white",
      },
    },
    Component: BlossomTemplate,
  },
  sunset: {
    meta: {
      id: "sunset",
      name: "Golden Sunset",
      description: "Hangat & ceria dengan nuansa oranye-keemasan.",
      swatch: {
        from: "from-sunset-300",
        via: "via-sunset-100",
        to: "to-blossom-50",
      },
    },
    Component: SunsetTemplate,
  },
  mint: {
    meta: {
      id: "mint",
      name: "Fresh Mint",
      description: "Segar dan modern dengan paduan hijau mint & krem.",
      swatch: {
        from: "from-mint-200",
        via: "via-mint-50",
        to: "to-sunset-50",
      },
    },
    Component: MintTemplate,
  },
};

export const TEMPLATE_LIST = Object.values(TEMPLATES).map((t) => t.meta);

export function getTemplate(id: string | null | undefined) {
  return TEMPLATES[id ?? "blossom"] ?? TEMPLATES.blossom;
}
