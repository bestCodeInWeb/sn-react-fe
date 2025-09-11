import React, { useState, useEffect, useMemo, KeyboardEvent, FormEvent } from 'react';
import BaseButton from '../UI/BaseButton';
import BasePopup from './BasePopup';
import { XMarkIcon } from '@heroicons/react/24/solid';
import { IComment, IUser } from '../../utils/types';
import Textarea from '../UI/Textarea';

// Определяем интерфейс для пропсов
interface IProps {
  state: boolean;
  comment: IComment;
  user: IUser;
  onClose: () => void;
  onReply: (text: string) => void;
}

const ReplyCommentPopup: React.FC<IProps> = ({ state, comment, user, onClose, onReply }) => {
  const [text, setText] = useState('');

  const placeholder = useMemo(() => {
    return `Reply ${user?.firstName ? user?.firstName : user?.email || 'USER'}...`;
  }, [user]);

  useEffect(() => {
    if (!state) {
      setText('');
    }
  }, [state]);

  const handleReplyComment = (event: FormEvent) => {
    event.preventDefault();
    onReply(text);
  };

  const handleTextareaKeyup = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      onReply(text);
    }
  };

  return (
    <BasePopup isVisible={state} onClose={onClose}>
      <div className="w-[30rem]">
        <div className="flex justify-end">
          <XMarkIcon
            className="w-6 h-6 text-gray-800 hover:text-gray-600 transition duration-300 cursor-pointer"
            onClick={onClose}
          />
        </div>

        <div className="mb-2 rounded bg-orange-100 px-2 py-1 border-l-3 border-l-orange-500">
          <p className="font-semibold mb-1">{placeholder}</p>
          <p className="truncate">{comment.text}</p>
        </div>

        <form onSubmit={handleReplyComment} className="mb-5">
          <Textarea
            placeholder={placeholder}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyUp={handleTextareaKeyup}
          ></Textarea>

          <div className="flex justify-end items-center gap-2">
            <BaseButton onClick={onClose} type="button">
              Cancel
            </BaseButton>

            <BaseButton mode="primary" type="submit">
              Reply
            </BaseButton>
          </div>
        </form>
      </div>
    </BasePopup>
  );
};

export default ReplyCommentPopup;
