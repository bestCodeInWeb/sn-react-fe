import React, { useState } from 'react';
import { IComment, IPost } from '../../../utils/types';
import PostLikes from './PostLikes';
import PostComments from './PostComments';
import PostShare from './PostShare';
import PostSave from './PostSave';
import CommentsList from '../comments/CommentsList';

// Определяем интерфейс для пропсов
interface PostFooterProps {
  post: IPost;
  comments: IComment[];
  onGetPosts: () => void;
  onToggleSave: () => void;
  onGetComments: () => void;
}

const PostFooter: React.FC<PostFooterProps> = ({
  post,
  comments,
  onGetPosts,
  onToggleSave,
  onGetComments,
}) => {
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);

  const onToggleLike = async () => {
    // let likeIds = post.likeIds ? [...post.likeIds] : [];
    // const userId = localStorage.getItem('userId');
    // let likesCount = post.likesCount;

    // if (post.likeIds?.includes(userId!)) {
    //   likeIds = likeIds.filter(id => id !== userId);
    //   likesCount = likesCount - 1;
    // } else {
    //   likeIds = [...post.likeIds!, userId!];
    //   likesCount = likesCount + 1;
    // }
    
    // await updatePost({ postId: post._id, likeIds, likesCount });
    // onGetPosts();
  };

  const onEmitGetComments = async () => {
    onGetPosts();
    onGetComments();
  };

  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex gap-3 items-center">
          <PostLikes post={post} onToggle={onToggleLike} />
          <PostComments commentsCount={23} onToggleComments={() => setIsCommentsOpen(!isCommentsOpen)} />
          <PostShare shareCount={23} />
        </div>
        <PostSave post={post} onToggle={onToggleSave} />
      </div>

      {isCommentsOpen && (
        // В React для анимации переходов (аналог <transition>) обычно используют
        // сторонние библиотеки, такие как react-transition-group.
        // Здесь мы просто условно рендерим компонент,
        // что соответствует поведению v-if.
        <CommentsList
          comments={comments}
          postId={post.id}
          onGetComments={onEmitGetComments}
        />
      )}
    </>
  );
};

export default PostFooter;
