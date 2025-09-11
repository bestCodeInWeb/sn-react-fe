import React, { useState, useEffect, KeyboardEvent, FormEvent } from 'react';
import BaseButton from '../UI/BaseButton';
import BasePopup from './BasePopup';
import { XMarkIcon } from '@heroicons/react/24/solid';
import Textarea from '../UI/Textarea';

interface IProps {
  state: boolean;
  text: string;
  onClose: () => void;
  onUpdate: (text: string) => void;
}

const UpdateCommentPopup: React.FC<IProps> = ({ state, text: initialText, onClose, onUpdate }) => {
  const [commentText, setCommentText] = useState(initialText);

  useEffect(() => {
    setCommentText(initialText);
  }, [initialText]);

  const handleUpdateComment = (event: FormEvent) => {
    event.preventDefault();
    onUpdate(commentText);
  };

  const handleTextareaKeyup = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      onUpdate(commentText);
    }
  };

  return (
    <BasePopup isVisible={state} onClose={onClose}>
      <div>
        <div className="flex justify-end">
          <XMarkIcon
            className="w-6 h-6 text-gray-800 hover:text-gray-600 transition duration-300 cursor-pointer"
            onClick={onClose}
          />
        </div>

        <h2 className="text-center text-dark text-2xl font-semibold mb-4">
          Update Comment
        </h2>

        <form onSubmit={handleUpdateComment} className="mb-5">
          <Textarea
            placeholder="Update your comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyUp={handleTextareaKeyup}
          ></Textarea>
        </form>

        <div className="flex justify-end items-center gap-2">
          <BaseButton onClick={onClose}>
            Cancel
          </BaseButton>

          <BaseButton mode="primary">
            Save
          </BaseButton>
        </div>
      </div>
    </BasePopup>
  );
};

export default UpdateCommentPopup;
