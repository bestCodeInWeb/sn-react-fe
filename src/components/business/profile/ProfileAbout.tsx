import { FC } from 'react';
import { IUser } from '../../../utils/types';

interface IProps {
  user: IUser | null;
}

const ProfileAbout: FC<IProps> = ({ user }) => {
  if (!user) {
    return null;
  }

  return (
    <div className='flex flex-col gap-2'>
      {user.bio && (
        <p><span className="font-semibold">Bio:</span> {user.bio}</p>
      )}
      {/* {user.location && (
        <p><span className="font-semibold">Location:</span> {user.location.country}, {user.location.city}</p> // todo correct data
      )} */}
      {user.email && (
        <p><span className="font-semibold">Email:</span> {user.email}</p>
      )}
      {/* {user.phone && (
        <p><span className="font-semibold">Phone:</span> {user.phone}</p> // todo correct data
      )} */}
      {user.website && (
        <p><span className="font-semibold">Website:</span> {user.website}</p>
      )}
      {/* {user.dateOfBirth && (
        <p><span className="font-semibold">Birthday:</span> {user.dateOfBirth}</p> // todo correct data
      )}
      {user.gender && (
        <p><span className="font-semibold">Gender:</span> {user.gender}</p> // todo correct data
      )} */}
    </div>
  );
};

export default ProfileAbout;
