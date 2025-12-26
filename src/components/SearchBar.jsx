import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="relative flex items-center w-full group">
      <div className="absolute left-4 flex items-center pointer-events-none h-full">
        <Search className="h-5 w-5 text-[#2B2B2B]/30 group-hover:text-[#8A9A5B] transition-colors" />
      </div>
      <input
        type="text"
        className="block w-full pl-12 pr-4 py-4 bg-transparent text-[#2B2B2B] placeholder-[#2B2B2B]/30 focus:outline-none text-[16px] font-medium transition-all"
        placeholder={placeholder || "Search..."}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
