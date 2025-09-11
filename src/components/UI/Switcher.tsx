import { FC, ChangeEvent } from 'react';

interface IProps {
  modelValue: boolean;
  onChange: (value: boolean) => void;
}

const Switcher: FC<IProps> = ({ modelValue, onChange }) => {
  const handleToggle = (event: ChangeEvent<HTMLInputElement>) => {
    const isChecked = event.target.checked;
    onChange(isChecked);
  };

  return (
    <label className="relative inline-block w-10 h-[25px] cursor-pointer">
      <input
        type="checkbox"
        checked={modelValue}
        onChange={handleToggle}
        className="opacity-0 w-0 h-0 peer"
      />
      <span
        className="absolute cursor-pointer inset-0 bg-gray-300 transition-colors duration-400 rounded-full
          before:absolute before:content-[''] before:h-[17px] before:w-[17px] before:left-1 before:bottom-1 
          before:bg-white before:transition-transform before:duration-400 before:rounded-full
          peer-checked:bg-orange-500 peer-focus:shadow-outline peer-focus:shadow-orange-500
          peer-checked:before:translate-x-[15px]"
      ></span>
    </label>
  );
};

export default Switcher;
