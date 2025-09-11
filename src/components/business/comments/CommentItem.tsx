import React, { useState, useEffect, useMemo, MouseEvent, Ref, FC, forwardRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartIcon as SolidHeartIcon } from '@heroicons/react/24/solid';
import { HeartIcon as OutlineHeartIcon } from '@heroicons/react/24/outline';
import { useAppDispatch } from '../../../redux/hooks';
import { IComment, IUser } from '../../../utils/types';
import BaseContextMenu, { IContextMenuItem } from '../../UI/ContextMenu'
import DeleteCommentPopup from '../../popups/DeleteCommentPopup';
import UpdateCommentPopup from '../../popups/UpdateCommentPopup';
import ReplyCommentPopup from '../../popups/ReplyCommentPopup';

interface IProps {
  comment: IComment;
  highlightedId: string | null;
  onGetComments: () => void;
  onReply: (text: string, parentCommentId: string) => void;
  onScrollTo: (parentCommentId: string) => void;
  ref: Ref<HTMLDivElement>;
}

const emptyAva = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png';

const CommentItem: FC<IProps> = forwardRef(({
  comment,
  highlightedId,
  onGetComments,
  onReply,
  onScrollTo,
}, ref: React.Ref<HTMLDivElement>) => {
  const [user, setUser] = useState<IUser | null>(null);
  const [isCommentMenuOpen, setIsCommentMenuOpen] = useState(false);
  const [isDeleteCommentPopupOpen, setIsDeleteCommentPopupOpen] = useState(false);
  const [isUpdateCommentPopupOpen, setIsUpdateCommentPopupOpen] = useState(false);
  const [isReplyCommentPopupOpen, setIsReplyCommentPopupOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false); // todo: initial from comment
  const [repliedComment, setRepliedComment] = useState<IComment | null>(null);
  const [repliedUser, setRepliedUser] = useState<IUser | null>(null);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const isMe = useMemo(() => {
    // return localStorage.getItem('userId') === comment.userId;
    return true; // todo return correct value
  }, []); // todo add comment.userId to deps

  const commentMenuOptions = useMemo<IContextMenuItem[]>(() => {
    const options: IContextMenuItem[] = [
      { text: 'Reply', onSelect: () => setIsReplyCommentPopupOpen(true) },
    ];

    if (isMe) {
      options.push({ text: 'Update', onSelect: () => setIsUpdateCommentPopupOpen(true), color: 'blue' });
      options.push({ text: 'Delete', onSelect: () => setIsDeleteCommentPopupOpen(true), color: 'red' });
    }

    return options;
  }, [isMe]);

  const getUser = async () => {
    // try {
    //   const response = await getUserById(comment.userId);
    //   setUser(response.data);
    // } catch (error) {
    //   setAlert('Cannot fetch user', 'error');
    // }
  };

  const getRepliedUser = async (userId: string) => {
    // try {
    //   const response = await getUserById(userId);
    //   setRepliedUser(response.data);
    // } catch (error) {
    //   setAlert('Something went wrong with fetching user', 'error');
    // }
  };

  const getRepliedComment = async () => {
    // if (comment.parentCommentId) {
    //   try {
    //     const response = await getCommentById(comment.parentCommentId);
    //     setRepliedComment(response.data);
    //     await getRepliedUser(response.data.userId);
    //   } catch (error) {
    //     setAlert('Cannot fetch comment', 'error');
    //   }
    // }
  };

  const onDeleteComment = async () => {
    // try {
    //   await deleteComment(comment._id);
    //   onGetComments();
    //   setAlert('Comment is deleted', 'warning');
    // } catch (error) {
    //   setAlert('Something went wrong with deleting comment', 'error');
    // }
  };

  const onUpdateComment = async (text: string) => {
    // try {
    //   if (!text.trim()) return;
    //   await updateComment({ commentId: comment._id, text });
    //   onGetComments();
    //   setIsUpdateCommentPopupOpen(false);
    // } catch (error) {
    //   setAlert('Something went wrong while creating comment', 'error');
    // }
  };

  const toggleLike = async (event: MouseEvent) => {
    event.stopPropagation();
    setIsLiked(!isLiked);
    // let likeIds = comment.likeIds ? [...comment.likeIds] : [];
    // const userId = localStorage.getItem('userId');

    // if (comment.likeIds?.includes(userId!)) {
    //   likeIds = likeIds.filter(id => id !== userId);
    // } else {
    //   likeIds.push(userId!);
    // }
    // await updateComment({ commentId: comment._id, likeIds });
    // onGetComments();
  };

  const onReplyComment = async (repliedText: string) => {
    if (!repliedText.trim()) return;
    onReply(repliedText, comment.id);
    setIsReplyCommentPopupOpen(false);
  };

  const scrollToParentComment = () => {
    // if (comment.parentCommentId) {
    //   onScrollTo(comment.parentCommentId);
    // }
  };

  useEffect(() => {
    getUser();
    getRepliedComment();
  }, [comment]);

  return (
    <BaseContextMenu state={isCommentMenuOpen} setState={setIsCommentMenuOpen} items={commentMenuOptions}>
      <div>
        <div
          ref={ref}
          className={`rounded transition duration-300  ${highlightedId === comment.id ? 'bg-yellow-100' : 'hover:bg-gray-100'}`}
        >
          {!!comment.parentCommentId && (
            <div
              className="mb-2 rounded px-2 py-1 border-l-3 border-l-yellow-500 hover:bg-gray-200 transition duration-300 cursor-pointer"
              onClick={scrollToParentComment}
            >
              <div className="flex items-center gap-3">
                <img
                  src={repliedUser?.photoUrl || emptyAva}
                  alt="User Avatar"
                  className="size-5 rounded-full cursor-pointer"
                  onClick={(e: MouseEvent) => {
                    e.stopPropagation();
                    navigate(`/profile/${repliedUser?.id}`);
                  }}
                />
                <div className="flex-grow-1">
                  <p className="font-semibold text-xs">{!!repliedUser?.firstName ? repliedUser.firstName : repliedUser?.email}</p>
                  <p className="truncate text-xs max-w-96">{repliedComment?.text}</p>
                </div>
              </div>
            </div>
          )}

          <div
            className={`w-full px-2 py-1 mb-1 flex gap-2 items-start rounded ${isCommentMenuOpen ? 'shadow bg-white' : ''}`}
            onClick={() => setIsCommentMenuOpen(!isCommentMenuOpen)}
          >
            <img
              src={user?.photoUrl || emptyAva}
              alt="User Avatar"
              className="size-6 rounded-full mr-3 cursor-pointer"
              onClick={(e: MouseEvent) => {
                e.stopPropagation();
                navigate(`/profile/${user?.id}`);
              }}
            />
            <p className="flex-grow-1">{comment.text}</p>

            <div className="flex items-center gap-1 cursor-pointer" onClick={toggleLike}>
              {isLiked ? (
                <SolidHeartIcon className="size-4 text-red-500" />
              ) : (
                <OutlineHeartIcon className="size-4 text-gray-600" />
              )}
              <span className="text-gray-700">{comment.likeIds?.length}</span>
            </div>
          </div>
        </div>

        <DeleteCommentPopup
          state={isDeleteCommentPopupOpen}
          onClose={() => setIsDeleteCommentPopupOpen(false)}
          onDelete={onDeleteComment}
        />

        <UpdateCommentPopup
          state={isUpdateCommentPopupOpen}
          onClose={() => setIsUpdateCommentPopupOpen(false)}
          text={comment.text}
          onUpdate={onUpdateComment}
        />

        <ReplyCommentPopup
          state={isReplyCommentPopupOpen}
          onClose={() => setIsReplyCommentPopupOpen(false)}
          comment={comment}
          user={user!}
          onReply={onReplyComment}
        />
      </div>
    </BaseContextMenu>
  );
});

export default CommentItem;
