import { Button, Input, Select } from "antd";
import { useState } from "react";
import { IoSearch } from "react-icons/io5";

interface IPaginationSearchInputProps {
  onChangeSearch: (searchBy: string, searchValue: string) => void;
  options?: {
    value: string;
    label: string;
  }[];
}

export function PaginationSearchInput({ onChangeSearch, options = [] }: IPaginationSearchInputProps) {
  const [search, setSearch] = useState<{
    searchBy: string;
    searchValue: string;
  }>({
    searchBy: "",
    searchValue: "",
  });

  return (
    <div className='rounded-md border border-[#e9e9e9] bg-white/40 max-w-[475px] flex-1 flex items-center flex-row'>
      <Select
        size='large'
        className='filter-selector'
        options={options}
        placeholder='Field'
        onChange={(value) => setSearch((current) => ({ ...current, searchBy: value }))}
      />
      <Input
        size='large'
        placeholder='What are you looking for...'
        className='!border-none !shadow-none !bg-transparent'
        onChange={(event) => setSearch((current) => ({ ...current, searchValue: event.currentTarget.value }))}
      />
      <Button
        type='primary'
        onClick={() => onChangeSearch(search.searchBy, search.searchValue)}
        className='!h-full !w-[44.23px] min-w-[44.23px] !rounded-l-none !bg-red-light !border-none'
        icon={<IoSearch className='text-white/80 text-lg' />}
      />
    </div>
  );
}
