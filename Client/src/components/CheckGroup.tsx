interface CheckGroupProps {
  label: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  labelOf?: (option: string) => string; // when the value is not what should be shown
}

const CheckGroup = ({ label, options, selected, onChange, labelOf }: CheckGroupProps) => {
  const toggle = (option: string) =>
    onChange(selected.includes(option) ? selected.filter((v) => v !== option) : [...selected, option]);

  return (
    <fieldset>
      <legend>{label}</legend>
      {options.map((option) => (
        <label key={option} className="check">
          <input type="checkbox" checked={selected.includes(option)} onChange={() => toggle(option)} />
          {labelOf ? labelOf(option) : option}
        </label>
      ))}
    </fieldset>
  );
};

export default CheckGroup;
