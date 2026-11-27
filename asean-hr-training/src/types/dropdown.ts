export type DropDownProps = {
  valuesAndText: DropDownValueData[];
  dropDownName?: string;
  placeholder: string;
};

export type DropDownValueData = {
  value: number;
  text: string;
  totalSearch?: number;
};
