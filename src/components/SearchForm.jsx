import "../styles/components.css";

function SearchForm({ onChangeValue }) {
  return (
    <div className="search-form">
      <input
        type="text"
        placeholder="Tìm theo tên hoặc username"
        onChange={(e) => onChangeValue(e.target.value)}
      />
    </div>
  );
}

export default SearchForm;