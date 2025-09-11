import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ChatBubbleBottomCenterIcon,
  Cog6ToothIcon,
  NewspaperIcon,
  PuzzlePieceIcon,
  UserIcon,
  UsersIcon
} from '@heroicons/react/24/solid';
import SidebarItem from './SidebarItem';

const Sidebar = () => {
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

  return (
    <div className="fixed flex flex-col justify-between left-0 top-0 w-52 h-screen p-2 bg-orange-100 z-[2]">
      <div>
        <Link to='/' className="text-orange-500 font-bold text-3xl p-2 block">NETWORK</Link>

        <ul className="h-4/5 mb-[10px] mt-7 overflow-y-auto">
          {sidebarItems.map((item) => (
            <SidebarItem key={item.title} item={item} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
