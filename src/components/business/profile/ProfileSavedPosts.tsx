import { useState, useEffect, FC } from 'react';
import PostsList from '../posts/PostsList';
import { IPost } from '../../../utils/types';
import Loader from '../../UI/Loader';

const ProfileSavedPosts: FC = () => {
  const [posts, setPosts] = useState<IPost[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const getPosts = async () => {
    // try {
    //   const userId = localStorage.getItem('userId');
    //   if (userId) {
    //     const response = await fetchPosts({ likerId: userId });
    //     setPosts(response.data);
    //   }
    // } catch (error) {
    //   // Ошибка обработки
    // }
  };

  const loadData = async () => {
    // setIsLoading(true);
    // try {
    //   await getPosts();
    // } catch (error) {
    //   setAlert('Cannot fetch posts', 'error');
    // } finally {
    //   setIsLoading(false);
    // }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div>
      <PostsList posts={posts} onGetPosts={getPosts} />
    </div>
  );
};

export default ProfileSavedPosts;
