import { Switch } from '@nextui-org/react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import { useDarkMode } from '@/hooks';

export default function DarkModeToggle() {
  const { theme, toggle } = useDarkMode();

  return (
    <div className="h-16 w-16 absolute right-0 top-0 flex">
      <Switch
        defaultSelected={theme !== 'dark'}
        size="lg"
        color="warning"
        startContent={<FontAwesomeIcon icon={faSun} />}
        endContent={<FontAwesomeIcon icon={faMoon} />}
        onChange={toggle}
      />
    </div>
  );
}
