export default function SearchForm({ country, city, onChange, onClear }) {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <div>
        <label>País<br/>
          <input type="text" name="country" value={country} onChange={onChange} placeholder="Mexico" />
        </label>
      </div>
      <div>
        <label>Ciudad<br/>
          <input type="text" name="city" value={city} onChange={onChange} placeholder="Puebla" />
        </label>
      </div>
      <button type="button" onClick={onClear}>Limpiar</button>
    </form>
  );
}
