interface IconPickerProps {
  icons: string[];
  selected: string;
  onPick: (icon: string) => void;
}

const IconPicker = ({ icons, selected, onPick }: IconPickerProps) => (
  <div>
    {icons.map((icon) => (
      <button
        type="button"
        key={icon}
        className={`pick ${icon === selected ? 'on' : ''}`}
        aria-pressed={icon === selected}
        onClick={() => onPick(icon)}
      >
        {icon}
      </button>
    ))}
  </div>
);

export default IconPicker;
