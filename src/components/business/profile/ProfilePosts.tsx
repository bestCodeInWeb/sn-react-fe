import { useState, useEffect, FC } from 'react';
import { useNavigate } from 'react-router-dom';
import PostsList from '../posts/PostsList';
import { IPost, IUser } from '../../../utils/types';
import Loader from '../../UI/Loader';
import BaseButton from '../../UI/BaseButton';

interface IProps {
  user: IUser;
}

const ProfilePosts: FC<IProps> = ({ user }) => {
  const [posts, setPosts] = useState<IPost[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const getPosts = async () => {
    // try {
    //   const response = await fetchPosts({ receiverId: user._id });
    //   setPosts(response.data);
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
  }, [user.id]); // Загружаем посты при первом рендере и при изменении ID пользователя

  const handleCreatePostClick = () => {
    navigate(`/profile/${user?.id}/post/create`);
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div>
      <div className="flex justify-center items-center gap-5">
        <h2 className="font-semibold">
          {user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : `${user?.email} Wall`}
        </h2>

        <BaseButton
          mode="success"
          onClick={handleCreatePostClick}
        >
          Create Post
        </BaseButton>
      </div>

      <PostsList posts={posts!} onGetPosts={getPosts} />
    </div>
  );
};

export default ProfilePosts;
