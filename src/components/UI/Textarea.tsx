import { FC } from "react";

interface IProps {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  className?: string;
  rows?: number;
  onKeyUp?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
}

const Textarea: FC<IProps> = ({ placeholder, value, onChange, className, rows, onKeyUp }) => {
  return (
    <textarea
      className={`resize-none w-full bg-white border border-gray-200 rounded-lg focus:outline-orange-500 px-4 py-2 ${className}`}
      placeholder={placeholder}
      value={value}
      rows={rows || 3}
      onChange={onChange}
      onKeyUp={onKeyUp}
    />
  )
}

export default Textarea;
