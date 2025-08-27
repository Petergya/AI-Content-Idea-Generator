interface SelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children?: React.ReactNode;
  placeholder?: string;
  isInput?: boolean;
}

export default function Select({ 
  label, 
  value, 
  onChange, 
  children, 
  placeholder, 
  isInput = false 
}: SelectProps) {
  return (
    <label className="block">
      <div className="label mb-2 text-sm font-semibold text-gray-700">{label}</div>
      {isInput ? (
        <input 
          className="select transition-all duration-200 hover:border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200" 
          value={value} 
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
        />
      ) : (
        <select className="select transition-all duration-200 hover:border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200" value={value} onChange={e => onChange(e.target.value)}>
          {children}
        </select>
      )}
    </label>
  );
}
