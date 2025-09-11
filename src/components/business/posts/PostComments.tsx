import React, { MouseEvent } from 'react';
import { ChatBubbleOvalLeftIcon } from '@heroicons/react/24/outline';

interface IProps {
  commentsCount: number;
  onToggleComments: () => void;
}

const PostComments: React.FC<IProps> = ({ commentsCount, onToggleComments }) => {
  const handleToggleComments = (event: MouseEvent) => {
    event.stopPropagation();
    onToggleComments();
  };

  return (
    <div className="flex items-center gap-1 cursor-pointer p-1" onClick={handleToggleComments}>
      <ChatBubbleOvalLeftIcon className="size-5 text-gray-700" />
      <span className="text-gray-700">{commentsCount}</span>
    </div>
  );
};

export default PostComments;
