import React, { FC } from 'react';
import { NavLink } from 'react-router-dom';

export interface ISidebarIcon {
  title: string;
  icon: React.ElementType;
  href: string;
}

interface IProps {
  item: ISidebarIcon;
}

const SidebarItem: FC<IProps> = ({ item }) => {
  return (
    <li
      className='relative mb-[2px] flex items-center justify-between rounded-[12px] cursor-pointer'
      style={{ overflow: 'hidden' }}
    >
      <NavLink
        to={item.href}
        className={({ isActive }) =>
          `flex gap-3 items-center w-full h-full p-2 overflow-hidden rounded-[12px] transition-colors duration-200 ease-in-out
          ${isActive ? 'bg-orange-300 font-semibold' : 'hover:bg-orange-200 text-gray-800'}`
        }
      >
        <item.icon className="w-5 h-5 text-orange-500" />
        {item.title}
      </NavLink>
    </li>
  );
};

export default SidebarItem;
