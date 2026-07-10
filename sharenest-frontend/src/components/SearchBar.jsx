import { BsSearch } from 'react-icons/bs';

export default function SearchBar({ value, onChange, placeholder = 'Search…', id = 'search' }) {
  return (
    <div className="sn-search-wrap">
      <BsSearch className="search-icon" />
      <input
        id={id}
        type="search"
        className="form-control"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
