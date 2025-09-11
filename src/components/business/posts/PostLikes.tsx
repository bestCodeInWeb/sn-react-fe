import React, { useState, MouseEvent } from 'react';
import { HeartIcon as SolidHeartIcon } from '@heroicons/react/24/solid';
import { HeartIcon as OutlineHeartIcon } from '@heroicons/react/24/outline';
import { IPost } from '../../../utils/types';

interface IProps {
  post: IPost;
  onToggle: () => void;
}

const PostLikes: React.FC<IProps> = ({ post, onToggle }) => {
  const [isLiked, setIsLiked] = useState(false); // todo: инициализировать на основе post.likeIds

  const handleToggleLike = (event: MouseEvent) => {
    event.stopPropagation();
    setIsLiked(prevIsLiked => !prevIsLiked);
    onToggle();
  };

  return (
    <div className="flex items-center gap-1 cursor-pointer p-1" onClick={handleToggleLike}>
      {isLiked ? (
        <SolidHeartIcon className="size-5 text-red-500" />
      ) : (
        <OutlineHeartIcon className="size-5 text-gray-600" />
      )}
      <span className="text-gray-700">23</span>
    </div>
  );
};

export default PostLikes;
