import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { IUser } from '../../../utils/types';
import BaseButton from '../../UI/BaseButton';
import BaseCard from '../../UI/BaseCard';

interface IProps {
  person: IUser;
  onGetUsers: () => void;
}

const emptyAva = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png';

const PersonItem: React.FC<IProps> = ({ person, onGetUsers }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [me, setMe] = useState<IUser | null>(null);

  const navigate = useNavigate();

  const isFollowing = useMemo(() => {
    // return me?.followersIds?.includes(person.id);
    return true; // todo: replace with real logic
  }, [me, person]);

  const getUser = async () => {
    // try {
    //   const userId = localStorage.getItem('userId');
    //   if (userId) {
    //     const response = await getUserById(userId);
    //     setMe(response.data);
    //   }
    // } catch (error) {
    //   setAlert('Cannot fetch user', 'error');
    // }
  };

  const onFollow = async () => {
    // setIsProcessing(true);
    // try {
    //   const userId = localStorage.getItem('userId');
    //   if (userId) {
    //     await follow({ id: person._id, userId });
    //     await getUser();
    //     onGetUsers();
    //   }
    // } catch (error) {
    //   setAlert('Something went wrong while following user', 'error');
    // } finally {
    //   setIsProcessing(false);
    // }
  };

  const onUnfollow = async () => {
    // setIsProcessing(true);
    // try {
    //   const userId = localStorage.getItem('userId');
    //   if (userId) {
    //     await unfollow({ id: person._id, userId });
    //     await getUser();
    //     onGetUsers();
    //   }
    // } catch (error) {
    //   setAlert('Something went wrong while unfollowing user', 'error');
    // } finally {
    //   setIsProcessing(false);
    // }
  };

  useEffect(() => {
    getUser();
  }, [person]);

  return (
    <BaseCard>
      <div className="flex items-center gap-3 flex-grow-1">
        <img
          src={person?.photoUrl || emptyAva}
          alt="User Avatar"
          className="size-10 rounded-full cursor-pointer"
          onClick={() => navigate(`/profile/${person?.id}`)}
        />

        <div className="flex-grow-1">
          <span className="font-semibold cursor-pointer" onClick={() => navigate(`/profile/${person?.id}`)}>
            {person?.firstName ? `${person.firstName} ${person.firstName}` : person?.email || 'No Name'}
          </span>
          {person.username && <p className="text-gray-500">{person.username}</p>}
        </div>

        {me && me.id !== person.id && (
          <div>
            {!isFollowing ? (
              <BaseButton
                mode="success"
                onClick={onFollow}
                disabled={isProcessing}
              >
                {isProcessing ? 'Following...' : 'Follow'}
              </BaseButton>
            ) : (
              <BaseButton
                mode="warning"
                onClick={onUnfollow}
                disabled={isProcessing}
              >
                {isProcessing ? 'Unfollowing...' : 'Unfollow'}
              </BaseButton>
            )}
          </div>
        )}
      </div>
    </BaseCard>
  );
};

export default PersonItem;
