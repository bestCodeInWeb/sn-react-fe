import { FC } from "react";

interface IProps {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  type?: string;
}

const Input: FC<IProps> = ({ placeholder, value, onChange, className, type }) => {
  return (
    <input
      type={type || 'text'}
      className={`px-4 py-2 w-full border border-gray-200 rounded-lg focus:outline-orange-500 bg-white ${className}`}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  )
}

export default Input;