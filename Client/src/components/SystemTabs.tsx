import { SYSTEM_NAMES } from '../utils/achievements.ts';
import type { System } from '../types.ts';

interface SystemTabsProps {
  systems: System[];
  selected: System;
  onSelect: (system: System) => void;
}

const SystemTabs = ({ systems, selected, onSelect }: SystemTabsProps) => (
  <div className="system-tabs">
    {systems.map((system) => (
      <button key={system} type="button" className={system === selected ? system : 'off'} onClick={() => onSelect(system)}>
        {SYSTEM_NAMES[system]}
      </button>
    ))}
  </div>
);

export default SystemTabs;
