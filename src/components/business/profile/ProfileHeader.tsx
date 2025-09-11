import React, { useState, useEffect, useRef, useMemo, ChangeEvent } from 'react';
import { ArrowUpTrayIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { IUser } from '../../../utils/types';
import BaseAvatar from '../../UI/BaseAvatar';

interface IProps {
  user: IUser | null;
  isMe: boolean;
  onGetUser: () => void;
}

const ProfileHeader: React.FC<IProps> = ({ user, isMe, onGetUser }) => {
  const [isUpdatingAva, setIsUpdatingAva] = useState(false);
  const [isUpdatingCover, setIsUpdatingCover] = useState(false);
  const [coverImageUrl, setCoverImageUrl] = useState<string | null>(user?.coverPhotoUrl ?? null);

  const fileInputCoverRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setCoverImageUrl(user?.coverPhotoUrl ?? null);
  }, [user]);

  const coverStyle = useMemo(() => {
    if (coverImageUrl) {
      return {
        backgroundImage: `url(${coverImageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: 'transparent',
      };
    } else {
      return {
        backgroundColor: 'sandybrown',
      };
    }
  }, [coverImageUrl]);

  const onUpdateUser = async () => {
    // try {
    //   await updateUser(updateUserDTO);
    //   onGetUser();
    // } catch (error) {
    //   setAlert('Something went wrong', 'error');
    // }
  };

  const onUploadAva = async (file: File) => {
    // setIsUpdatingAva(true);
    // try {
    //   const imageUrl = await getPhotoLink(file);
    //   await onUpdateUser({ userId: user?._id!, photoUrl: imageUrl });
    //   setAlert('Avatar is updated', 'success');
    // } catch (error) {
    //   setAlert('Cannot load avatar', 'error');
    // } finally {
    //   setIsUpdatingAva(false);
    // }
  };

  const onDeleteAva = async () => {
    // try {
    // //   await onUpdateUser({ userId: user?._id!, photoUrl: null });
    //   setAlert('Avatar is deleted', 'warning');
    // } catch (error) {
    //   setAlert('Cannot delete avatar', 'error');
    // }
  };

  const handleUploadCoverClick = () => {
    fileInputCoverRef.current?.click();
  };

  const handleFileChangeCover = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    await onUploadCover(file);
  };

  const onUploadCover = async (file: File) => {
    // setIsUpdatingCover(true);
    // try {
    //   const imageUrl = await getPhotoLink(file);
    //   await onUpdateUser({ userId: user?._id!, coverPhotoUrl: imageUrl });
    //   setCoverImageUrl(imageUrl);
    //   setAlert('Cover image updated', 'success');
    // } catch (error) {
    //   setAlert('Cannot load cover image', 'error');
    // } finally {
    //   setIsUpdatingCover(false);
    // }
  };

  const onDeleteCover = async () => {
    // setIsUpdatingCover(true);
    // try {
    //   await onUpdateUser({ userId: user?._id!, coverPhotoUrl: null });
    //   setCoverImageUrl(null);
    //   setAlert('Cover image deleted', 'warning');
    // } catch (error) {
    //   setAlert('Cannot delete cover image', 'error');
    // } finally {
    //   setIsUpdatingCover(false);
    // }
  };

  return (
    <>
      <div className="h-72 w-full relative mb-5 group overflow-hidden rounded-lg" style={coverStyle}>
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-10 z-[1] inline-block">
          <BaseAvatar
            user={user}
            isMe={isMe}
            isUpdating={isUpdatingAva}
            onUpload={onUploadAva}
            onDelete={onDeleteAva}
          />
        </div>

        {isMe && (
          <div className="absolute top-0 right-0 p-3 flex flex-col items-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleUploadCoverClick}
              className="bg-white p-2 rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
              title="Load"
            >
              <ArrowUpTrayIcon className="w-5 h-5 text-gray-700" />
            </button>
            {user?.coverPhotoUrl && (
              <button
                onClick={onDeleteCover}
                className="bg-white p-2 rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
                title="Delete"
              >
                <XMarkIcon className="w-5 h-5 text-gray-700" />
              </button>
            )}
            {isUpdatingCover && (
              <div className="absolute top-1/2 right-4 -translate-y-1/2">
                Loading...
              </div>
            )}
          </div>
        )}

        <input
          ref={fileInputCoverRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChangeCover}
        />
      </div>

      <div className="px-5 flex justify-between mb-5">
        <div className="mb-5">
          {(!user?.firstName && !user?.lastName) ? (
            <p className="font-semibold text-2xl">{user?.email}</p>
          ) : (
            <p className="font-semibold text-2xl">{user?.firstName} {user?.lastName}</p>
          )}
          {user?.username && <p className="font-semibold text-xl text-gray-600">{user.username}</p>}
        </div>
      </div>
    </>
  );
};

export default ProfileHeader;
