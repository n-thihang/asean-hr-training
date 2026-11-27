type ItemSearch = {
  id?: number;
  label: string;
  number?: string;
  hrefLink?: string;
};

export type TabsProps = {
  id?: string;
  label: string;
  itemSearch: ItemSearch[] | Record<string, ItemSearch[]>;
  typeSearch?: string;
  defaultTab?: string;
};
