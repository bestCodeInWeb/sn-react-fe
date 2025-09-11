import { FC } from "react";

interface CardProps {
  children: React.ReactNode;
}

const Card: FC<CardProps> = ({ children }) => {
  return (
    <div className="card-custom bg-white rounded-xl p-4 my-4 mx-auto max-w-2xl shadow-sm">
      {children}
    </div>
  );
};

export default Card;
