export default function FormField({ label, name, type = 'text', value, onChange, error, children, ...rest }) {
  return (
    <div className="campo">
      <label htmlFor={name}>{label}</label>
      {children ?? (
        <input id={name} name={name} type={type} value={value} onChange={onChange} {...rest} />
      )}
      {error && <small className="campo-error">{error}</small>}
    </div>
  );
}