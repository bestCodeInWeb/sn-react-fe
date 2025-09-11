import React from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';

interface IProps {
  shareCount: number;
}

const PostShare: React.FC<IProps> = ({ shareCount }) => {
  return (
    <div className="flex items-center gap-1 cursor-pointer p-1">
      <PaperAirplaneIcon className="size-5 text-gray-700" />
      <span className="text-gray-700">{shareCount}</span>
    </div>
  );
};

export default PostShare;
