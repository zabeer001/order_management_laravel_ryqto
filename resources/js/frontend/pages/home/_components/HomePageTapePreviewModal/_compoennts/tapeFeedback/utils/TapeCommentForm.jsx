import React from 'react';
import useTapeFeedbackStore from '../useTapeFeedbackStore';
import MentionInput from './MentionInput';

export default function TapeCommentForm() {
    const {
        comment,
        isSubmitting,
        mentionUsers,
        setComment,
        setMentionUsers,
        submitComment,
    } = useTapeFeedbackStore();
    const trimmedCommentLength = comment.trim().length;

    const handleSubmit = async (event) => {
        event.preventDefault();

        await submitComment();
    };

    return (
        <form className="space-y-2 rounded-lg bg-base-200/50 p-2" onSubmit={handleSubmit}>
            <MentionInput
                value={comment}
                placeholder="add a comment"
                minHeightClassName="min-h-14"
                selectedUsers={mentionUsers}
                onChange={setMentionUsers}
                onValueChange={setComment}
            />

            <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-base-content/50">{trimmedCommentLength}/1000</span>
                <button
                    type="submit"
                    className="btn btn-xs btn-neutral text-neutral-content"
                    disabled={!trimmedCommentLength || isSubmitting}
                >
                    {isSubmitting ? 'Posting...' : 'Post Comment'}
                </button>
            </div>
        </form>
    );
}
