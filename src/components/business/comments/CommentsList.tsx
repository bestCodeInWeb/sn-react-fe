import { useState, useEffect, useRef, KeyboardEvent, FC } from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';
import { IComment } from '../../../utils/types';
import BaseButton from '../../UI/BaseButton';
import Textarea from '../../UI/Textarea';
import CommentItem from './CommentItem';

interface IProps {
  comments: IComment[];
  postId: string;
  onGetComments: () => void;
}

const CommentsList: FC<IProps> = ({ comments, postId, onGetComments }) => {
  const [text, setText] = useState('');
  const [highlightedCommentId, setHighlightedCommentId] = useState<string | null>(null);
  const commentsContainerRef = useRef<HTMLDivElement>(null);
  const commentRefs = useRef<any[]>([]);

  const scrollToLastComment = () => {
    if (commentsContainerRef.current) {
      setTimeout(() => {
        commentsContainerRef.current!.scrollTop = commentsContainerRef.current!.scrollHeight;
      }, 100);
    }
  };

  useEffect(() => {
    scrollToLastComment();
  }, [comments]);

  const onCreateComment = async (event: React.FormEvent) => {
    // event.preventDefault();
    // if (!text.trim()) return;

    // try {
    //   await createComment({ postId, text: text, userId: localStorage.getItem('userId')! });
    //   onGetComments();
    //   setText('');
    //   scrollToLastComment();
    // } catch (error) {
    //   setAlert('Something went wrong while creating comment', 'error');
    // }
  };

  const onReplyComment = async (repliedText: string, parentCommentId: string) => {
    // try {
    //   await createComment({ postId, text: repliedText, userId: localStorage.getItem('userId')!, parentCommentId });
    //   onGetComments();
    //   setText('');
    //   scrollToLastComment();
    // } catch (error) {
    //   setAlert('Something went wrong while creating comment', 'error');
    // }
  };

  const handleTextareaKeyup = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      onCreateComment(event as unknown as React.FormEvent);
    }
  };

  const onScrollTo = (parentCommentId: string) => {
    const parentCommentIndex = comments.findIndex(c => c.id === parentCommentId);
    
    if (parentCommentIndex !== -1) {
      const componentInstance = commentRefs.current[parentCommentIndex];
      if (componentInstance && componentInstance.rootEl) {
        setHighlightedCommentId(parentCommentId);
        
        componentInstance.rootEl.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'nearest'
        });

        setTimeout(() => {
          setHighlightedCommentId(null);
        }, 1000);
      }
    }
  };

  const setCommentRef = (el: any, index: number) => {
    commentRefs.current[index] = el;
  };

  return (
    <div className="w-full rounded-lg bg-gray-50 p-2 mt-3">
      <div ref={commentsContainerRef} className="h-96 overflow-auto scrollbar-md">
        {!comments.length ? (
          <div className="w-full h-full flex items-center justify-center font-semibold text-gray-500">
            There are no comments yet!
          </div>
        ) : (
          <div>
            {comments.map((comment, index) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                onGetComments={onGetComments}
                onReply={onReplyComment}
                onScrollTo={onScrollTo}
                ref={(el: any) => setCommentRef(el, index)}
                highlightedId={highlightedCommentId}
              />
            ))}
          </div>
        )}
      </div>

      <form onSubmit={onCreateComment} className="flex items-end gap-3">
        <Textarea
          placeholder="Leave your comment..."
          value={text}
          onChange={(e: any) => setText(e.target.value)}
          onKeyUp={handleTextareaKeyup}
        ></Textarea>

        <BaseButton mode="primary" disabled={!text.trim()}>
          <PaperAirplaneIcon className="size-5 text-white" />
        </BaseButton>
      </form>
    </div>
  );
};

export default CommentsList;
