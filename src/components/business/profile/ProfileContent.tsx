import { useState, FC } from 'react';
import Tabs, { Tab } from '../../UI/Tabs';
import { IUser } from '../../../utils/types';
import ProfilePosts from './ProfilePosts';
import ProfileAbout from './ProfileAbout';
import ProfileFollowers from '../people/ProfileFollowers';
import ProfileFollowing from './ProfileFollowing';
import ProfileFavorite from './ProfileFavorite';
import ProfileSavedPosts from './ProfileSavedPosts';

interface IProps {
  isMe: boolean;
  user: IUser | null;
  onGetUser: () => void;
}

const ProfileContent: FC<IProps> = ({ isMe, user, onGetUser }) => {
  const [activeTabName, setActiveTabName] = useState('Posts');

  return (
    <Tabs active={activeTabName} setActive={setActiveTabName}>
      <Tab name="Posts">
        <ProfilePosts user={user!} />
      </Tab>

      <Tab name="About">
        <ProfileAbout user={user} />
      </Tab>

      <Tab name="Followers">
        <ProfileFollowers />
      </Tab>

      <Tab name="Following">
        <ProfileFollowing />
      </Tab>

      {isMe && (
        <Tab name="Favorite">
          <ProfileFavorite />
        </Tab>
      )}

      {isMe && (
        <Tab name="Saved">
          <ProfileSavedPosts />
        </Tab>
      )}

      {isMe && (
        <Tab name="Settings">
          {/* <ProfileSettings user={user} onGetUser={onGetUser} /> */}
          Settings
        </Tab>
      )}
    </Tabs>
  );
};

export default ProfileContent;
