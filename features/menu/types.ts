export type MenuItem = [string, string?, string?, string?];

export type MenuCategory = {
  id: string;
  title: string;
  subtitle?: string;
  lead?: string;
  items: MenuItem[];
  extrasTitle?: string;
  extras?: string[][];
  extrasRef?: string;
};
