import { FC } from 'react';
import BasePopup from './BasePopup';
import BaseButton from '../UI/BaseButton';
import { XMarkIcon } from '@heroicons/react/24/solid';

interface IProps {
  isVisible: boolean;
  onClose: () => void;
  onLogout: () => void;
}

const LogoutPopup: FC<IProps> = ({ isVisible, onClose, onLogout }) => {
  return (
    <BasePopup isVisible={isVisible} onClose={onClose}>
      <div className="flex flex-col">
        <div className='flex justify-end'>
          <XMarkIcon
            className='w-6 h-6 text-gray-800 hover:text-gray-600 transition duration-300 cursor-pointer'
            onClick={onClose}
          />
        </div>

        <h2 className='text-center text-gray-800 text-2xl font-semibold mb-4'>
          Logout
        </h2>

        <div className='mb-10'>
          <p className="text-gray-500 font-semibold text-center">Are you sure you want to logout?</p>
        </div>

        <div className='flex justify-end items-center gap-2'>
          <BaseButton onClick={onClose}>
            Cancel
          </BaseButton>

          <BaseButton onClick={onLogout} mode="primary">
            Logout
          </BaseButton>
        </div>
      </div>
    </BasePopup>
  );
};

export default LogoutPopup;
