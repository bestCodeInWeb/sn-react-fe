import React, { useMemo } from 'react';
import { BookmarkIcon as SolidBookmarkIcon } from '@heroicons/react/24/solid';
import { BookmarkIcon as OutlineBookmarkIcon } from '@heroicons/react/24/outline';
import { IPost } from '../../../utils/types';

// Определяем интерфейс для пропсов
interface IProps {
  post: IPost;
  onToggle: () => void;
}

const PostSave: React.FC<IProps> = ({ post, onToggle }) => {
  const [isSaved, setIsSaved] = React.useState(false); // todo: инициализировать на основе post.savedByIds

  const handleToggleSaved = () => {
    setIsSaved(prevIsSaved => !prevIsSaved);
    onToggle();
  };

  return (
    <div className="p-1 cursor-pointer" onClick={handleToggleSaved}>
      {isSaved ? (
        <SolidBookmarkIcon className="size-5 text-yellow-500" />
      ) : (
        <OutlineBookmarkIcon className="size-5 text-gray-600" />
      )}
    </div>
  );
};

export default PostSave;
