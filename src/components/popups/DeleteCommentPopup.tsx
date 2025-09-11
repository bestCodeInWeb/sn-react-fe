import React from 'react';
import BaseButton from '../UI/BaseButton';
import BasePopup from './BasePopup';
import { XMarkIcon } from '@heroicons/react/24/solid';

// Определяем интерфейс для пропсов
interface DeleteCommentPopupProps {
  state: boolean;
  onClose: () => void;
  onDelete: () => void;
}

const DeleteCommentPopup: React.FC<DeleteCommentPopupProps> = ({ state, onClose, onDelete }) => {
  const handleClose = () => {
    onClose();
  };

  const handleDelete = () => {
    onDelete();
  };

  return (
    <BasePopup isVisible={state} onClose={handleClose}>
      <div className="flex justify-end">
        <XMarkIcon
          className="w-6 h-6 text-gray-800 hover:text-gray-600 transition duration-300 cursor-pointer"
          onClick={handleClose}
        />
      </div>

      <h2 className="text-center text-dark text-2xl font-semibold mb-4">
        Delete Comment
      </h2>

      <div className="mb-10">
        <p className="text-gray-500 font-semibold text-center">Are you sure you want to delete your comment?</p>
        <p className="text-gray-500 font-semibold text-center">There is no way to restore it!</p>
      </div>

      <div className="flex justify-end items-center gap-2">
        <BaseButton onClick={handleClose}>
          Cancel
        </BaseButton>

        <BaseButton onClick={handleDelete} mode="error">
          Delete
        </BaseButton>
      </div>
    </BasePopup>
  );
};

export default DeleteCommentPopup;
