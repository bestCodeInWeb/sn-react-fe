import React, { useState, useRef, useMemo, ChangeEvent, MouseEvent } from 'react';
import BasePopup from '../popups/BasePopup';
import { XMarkIcon, TrashIcon, ArrowUpTrayIcon } from '@heroicons/react/24/solid';
import Loader from './Loader';
import { IUser } from '../../utils/types';

interface Props {
  user: IUser | null;
  isUpdating: boolean;
  isMe: boolean;
  onUpload(file: File): void;
  onDelete(): void;
}

const emptyAva = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png';

const UserAvatar: React.FC<Props> = ({ user, isUpdating, isMe, onUpload, onDelete }) => {
  const [showPopup, setShowPopup] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const hasAvatar = useMemo(() => !!user?.photoUrl, [user]);

  const openPopup = () => {
    if (!user?.isPrivate || isMe) {
      setShowPopup(true);
    }
  };

  const handleUploadClick = (event: MouseEvent) => {
    event.stopPropagation();
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onUpload(file)
      console.log('Загрузка файла:', file.name);
    }
    event.target.value = ''; // Сброс значения input
  };

  const handleDelete = (event: MouseEvent) => {
    event.stopPropagation();
    onDelete()
    console.log('Удаление аватара');
  };

  return (
    <>
      <div
        className={`relative size-44 group rounded-full overflow-hidden ${(!user?.isPrivate || isMe) ? 'cursor-pointer' : ''}`}
        onClick={() => hasAvatar && openPopup()}
      >
        <img
          src={user?.photoUrl || emptyAva}
          alt="User Avatar"
          className="rounded-full w-full h-full object-cover border-3 border-white"
        />

        {isMe && (
          <div
            className="absolute inset-0 flex justify-center items-end gap-4 opacity-0 hover:opacity-100 transition-opacity rounded-full p-4"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
          >
            <button
              onClick={handleUploadClick}
              className="bg-white p-2 rounded-full hover:bg-gray-200 transition-colors"
              title="Загрузить фото"
            >
              <ArrowUpTrayIcon className="w-5 h-5 text-gray-700" />
            </button>

            {hasAvatar && (
              <button
                onClick={handleDelete}
                className="bg-white p-2 rounded-full hover:bg-gray-200 transition-colors"
                title="Удалить фото"
              >
                <TrashIcon className="w-5 h-5 text-gray-700" />
              </button>
            )}

            {isUpdating && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Loader />
              </div>
            )}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      <BasePopup isVisible={showPopup} onClose={() => setShowPopup(false)}>
        <div className="relative">
          <button
            onClick={() => setShowPopup(false)}
            className="absolute top-2 right-2 bg-white rounded-full p-1 shadow hover:bg-gray-100 transition-colors z-[1]"
          >
            <XMarkIcon className="w-6 h-6 text-gray-600 hover:text-gray-800 transition duration-300 cursor-pointer" />
          </button>

          <img
            src={user?.photoUrl || emptyAva}
            alt="Full Size Avatar"
            className="max-w-[90vw] max-h-[90vh] rounded-xl shadow-lg object-contain"
          />
        </div>
      </BasePopup>
    </>
  );
};

export default UserAvatar;
