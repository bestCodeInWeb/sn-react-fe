import React, { useState, useEffect, useMemo, useRef, MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { EllipsisVerticalIcon } from '@heroicons/react/24/solid';
import { IPost, IUser, MediaType } from '../../../utils/types';
import ContextMenu, { IContextMenuItem } from '../../UI/ContextMenu';
import Card from '../../UI/BaseCard';
import BasePhoto from '../../UI/BasePhoto';
import { formatDate } from '../../../utils/data-configs';
import PostFooter from './PostFooter';

interface PostItemProps {
  post: IPost;
  onGetPosts: () => void;
}

const emptyAva = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png';

const PostItem: React.FC<PostItemProps> = ({ post, onGetPosts }) => {
  const [isPostMenuOpen, setIsPostMenuOpen] = useState(false);
  const [isDeletePostPopupOpen, setIsDeletePostPopupOpen] = useState(false);
  const [user, setUser] = useState<IUser | null>(null);
  const [comments, setComments] = useState<any[]>([
    {
      id: '1',
      text: 'This is a comment',
      user: {
        id: '1',
        email: 'user1@example.com',
        firstName: 'User',
        lastName: 'One',
        username: 'user1',
      },
      postId: post.id,
      parentCommentId: null,
      likeIds: [],
    },
  ]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const navigate = useNavigate();

  const isMe = useMemo(() => {
    return localStorage.getItem('userId') === post.owner.id;
  }, [post.owner.id]);

  const isSaved = useMemo(() => {
    // return post.saveIds?.includes(localStorage.getItem('userId') || '');
    return false;
  }, []); // todo: add post.saveIds to IPost

  const getUser = async () => {
    // try {
    //   const response = await getUserById(post.owner.id);
    //   setUser(response.data);
    // } catch (error) {
    //   setAlert('Cannot fetch user', 'error');
    // }
  };

  const getComments = async () => {
    // try {
    //   const response = await fetchComments({ postId: post._id });
    //   setComments(response.data);
    // } catch (error) {
    //   setAlert('Cannot fetch comments', 'error');
    // }
  };

  const onSavePost = async () => {
    // let saveIds = post.saveIds ? [...post.saveIds] : [];
    // const userId = localStorage.getItem('userId');
    // const isPostSaved = isSaved;

    // if (isPostSaved) {
    //   saveIds = saveIds.filter(id => id !== userId);
    // } else {
    //   saveIds.push(userId!);
    // }

    // try {
    //   await updatePost({ postId: post._id, saveIds });

    //   if (isPostSaved) {
    //     setAlert('Post is unsaved', 'warning');
    //   } else {
    //     setAlert('Post is saved', 'success');
    //   }

    //   onGetPosts();
    // } catch (error) {
    //   setAlert('Something went wrong with saving post', 'error');
    // }
  };

  const onDeletePost = async () => {
    // try {
    //   await deletePost(post._id);
    //   onGetPosts();
    //   setAlert('Post is deleted', 'warning');
    // } catch (error) {
    //   setAlert('Something went wrong with deleting post', 'error');
    // }
  };

  const handleUploadClick = (event: MouseEvent) => {
    event.stopPropagation();
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    // Здесь должна быть логика загрузки
    onGetPosts();
    event.target.value = '';
  };

  const postMenuOptions = useMemo<IContextMenuItem[]>(() => {
    const options: IContextMenuItem[] = [
      { text: isSaved ? 'Unsave' : 'Save', onSelect: onSavePost },
    ];

    if (isMe) {
      options.push({ text: 'Delete', onSelect: () => setIsDeletePostPopupOpen(true), color: 'red-500' });
    }

    return options;
  }, [isSaved, isMe]);

  useEffect(() => {
    getUser();
    getComments();
  }, []);

  return (
    <Card>
      <div className="flex justify-between">
        <div className="user-info flex items-center mb-8">
          <img
            src={post?.owner.photoUrl || emptyAva}
            alt="User Avatar"
            className="w-12 h-12 rounded-full mr-3 cursor-pointer"
            onClick={() => navigate(`/profile/${post?.owner.id}`)}
          />
          <div>
            <p
              className="font-semibold text-lg cursor-pointer"
              onClick={() => navigate(`/profile/${post?.owner.id}`)}
            >
              {(!!post?.owner.firstName || !!post?.owner.lastName)
                ? `${post?.owner.firstName} ${post?.owner.lastName}`
                : post?.owner.email}
            </p>
            <p className="text-sm text-gray-500">{formatDate(new Date(post.createdAt))}</p>
          </div>
        </div>

        <ContextMenu state={isPostMenuOpen} setState={setIsPostMenuOpen} items={postMenuOptions}>
          <EllipsisVerticalIcon
            className="p-2 size-10 text-gray-600 cursor-pointer rounded-full hover:bg-gray-200 active:text-gray-800 active:bg-gray-300 transition duration-300"
            onClick={() => setIsPostMenuOpen(true)}
          />
        </ContextMenu>
      </div>

      <div className="post-content mb-4 text-gray-800">
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>

      {post.media && post.media.length > 0 && (
        <div className="mb-3">
          {post.media.map((media, index) => (
            <div
              key={index}
              className="media-item rounded-lg overflow-hidden border"
            >
              {media.type === MediaType.IMAGE && <BasePhoto photo={media.uri} />}
              {media.type === MediaType.VIDEO && (
                <video
                  src={media.uri}
                  controls
                  className="w-full h-full object-cover"
                ></video>
              )}
              {media.type === MediaType.AUDIO && (
                <audio
                  src={media.uri}
                  controls
                  className="w-full h-10"
                ></audio>
              )}
            </div>
          ))}
        </div>
      )}

      {/* {post.hashtags && post.hashtags.length > 0 && (
        <div className="post-hashtags flex flex-wrap gap-2 mb-5">
          {post.hashtags.map((hashtag, index) => (
            <span
              key={index}
              className="hashtag text-sm text-blue-600 bg-blue-100 px-3 py-1 rounded-full"
            >
              #{hashtag}
            </span>
          ))}
        </div>
      )} */}

      <PostFooter
        post={post}
        comments={comments}
        onGetPosts={onGetPosts}
        onToggleSave={onSavePost}
        onGetComments={getComments}
      />

      {/* <DeletePostPopup
        state={isDeletePostPopupOpen}
        onClose={() => setIsDeletePostPopupOpen(false)}
        onDelete={onDeletePost}
      /> */}
    </Card>
  );
};

export default PostItem;
