import { FC, useMemo } from 'react';
import {
  ChatBubbleBottomCenterIcon,
  Cog6ToothIcon,
  NewspaperIcon,
  PuzzlePieceIcon,
  UserIcon,
  UsersIcon,
  XMarkIcon
} from '@heroicons/react/24/solid';
import SidebarItem from './SidebarItem';

interface IProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu: FC<IProps> = ({ isOpen, onClose }) => {
  // const userId = useSelector((state) => state.user.currentUser?._id);
  const userId = '123'; // Заглушка, заменить на реальное значение из стора

  const sidebarItems = useMemo(() => [
    { title: 'Profile', icon: UserIcon, href: `/profile/${userId || ''}` },
    { title: 'Feed', icon: NewspaperIcon, href: '/feed' },
    { title: 'Messages', icon: ChatBubbleBottomCenterIcon, href: '/dialogs' },
    { title: 'People', icon: UsersIcon, href: '/people' },
    { title: 'Games', icon: PuzzlePieceIcon, href: '/games' },
    { title: 'Settings', icon: Cog6ToothIcon, href: '/settings' },
  ], [userId]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="block md:hidden fixed top-0 bottom-0 left-0 right-0 z-40 bg-gray-50 p-4 animate-slideInFromLeft">
      <div className="flex justify-end mb-5">
        <XMarkIcon
          className='size-14 text-gray-800 hover:text-gray-600 transition duration-300 cursor-pointer p-3'
          onClick={onClose}
        />
      </div>

      <ul className="mx-4 space-y-2">
        {sidebarItems.map((item) => (
          <SidebarItem key={item.title} item={item} />
        ))}
      </ul>
    </div>
  );
};

export default MobileMenu;
