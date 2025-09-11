import React from 'react';
import PostItem from './PostItem'; // Убедитесь, что путь правильный
import { IPost } from '../../../utils/types';

// Определяем интерфейс для пропсов компонента PostList
interface PostListProps {
  posts: IPost[];
  onGetPosts: () => void;
}

const PostList: React.FC<PostListProps> = ({ posts, onGetPosts }) => {
  if (!posts || posts.length === 0) {
    return (
      <div className="mt-5">
        <p className="text-center text-gray-500 font-semibold">There are no posts yet.</p>
      </div>
    );
  }

  return (
    <>
      {posts.map((post) => (
        <PostItem
          key={post.id}
          post={post}
          onGetPosts={onGetPosts}
        />
      ))}
    </>
  );
};

export default PostList;
