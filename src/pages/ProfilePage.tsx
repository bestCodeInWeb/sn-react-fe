import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { IUser } from '../utils/types';
import { useAppDispatch } from '../redux/hooks';
import { setAlertAC } from '../redux/alertSlice';
import MainLayout from '../components/layouts/MainLayout';
import Loader from '../components/UI/Loader';
import ProfileHeader from '../components/business/profile/ProfileHeader';
import ProfileContent from '../components/business/profile/ProfileContent';

const ProfilePage: React.FC = () => {
  const [user, setUser] = useState<IUser | null>({
    id: '123',
    email: 'john.doe@example.com',
    firstName: 'John',
    lastName: 'Doe',
    username: 'johndoe',
    bio: 'Hello, I am John Doe',
    website: 'https://johndoe.com',
    location: 'New York, USA',
    birthDate: '1990-01-01',
    createdAt: '2023-01-01',
    updatedAt: '2023-01-01',
    photoUrl: 'https://images.ctfassets.net/lh3zuq09vnm2/yBDals8aU8RWtb0xLnPkI/19b391bda8f43e16e64d40b55561e5cd/How_tracking_user_behavior_on_your_website_can_improve_customer_experience.png',
    isPrivate: false,
    coverPhotoUrl: undefined,
  });
  const [isLoading, setIsLoading] = useState(false);

  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  // const isMe = localStorage.getItem('userId') === id;
  const isMe = true; // todo: replace with real logic

  const getUser = async (userId: string) => {
    // try {
    //   const response = await getUserById(userId);
    //   setUser(response.data);
    // } catch (error) {
    //   setAlert('Cannot fetch user', 'error');
    // }
  };

  const loadData = async () => {
    if (!id) return;

    setIsLoading(true);
    // setUser(null);
    try {
      await getUser(id);
    } catch (error) {
      dispatch(setAlertAC({ text: 'Cannot fetch user', mode: 'error' }));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  return (
    <MainLayout>
      {isLoading ? (
        <Loader />
      ) : !user ? (
        <p className="text-center text-gray-500">User not found.</p>
      ) : (
        <>
          <ProfileHeader
            user={user}
            onGetUser={() => getUser(id!)}
            isMe={isMe}
          />

          {user.isPrivate && !isMe ? (
            <p className="text-2xl text-gray-500 font-semibold text-center">This account is locked</p>
          ) : (
            <ProfileContent isMe={isMe} user={user} onGetUser={() => getUser(id!)} />
          )}
        </>
      )}
    </MainLayout>
  );
};

export default ProfilePage;
