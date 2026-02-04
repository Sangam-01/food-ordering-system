export function PrimaryButton({ children, className = '', ...props }) {
  return (
    <button className={`btn btn-primary ${className}`} {...props}>
      {children}
    </button>
  );
}

export function OutlineButton({ children, className = '', ...props }) {
  return (
    <button className={`btn btn-outline-secondary ${className}`} {...props}>
      {children}
    </button>
  );
}

export function Card({ children, className = '' }) {
  return (
    <div className={`card shadow-sm mb-3 ${className}`}>
      <div className="card-body">
        {children}
      </div>
    </div>
  );
}

export function InputField({ label, type = 'text', ...props }) {
  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <input type={type} className="form-control" {...props} />
    </div>
  );
}

export default UIEle