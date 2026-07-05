# Tape Feedback

This folder owns the public comment and rating UI inside the home page tape preview modal.

## Data Flow

- `TapeFeedbackSection` is the stateful shell. It loads the latest backend-provided comments for the current `tapeId`, owns form state, submits new comments, and reloads comments after a successful post.
- `tapeCommentsApi.js` is the only file that knows the HTTP endpoints:
  - `GET /api/tapes/{tape}/comments` returns the latest 7 comments, newest first.
  - `POST /api/tapes/{tape}/comments` creates a comment for the signed-in user.
- Logged-out users can still read comments. Clicking `Sign in to comment` stores the current preview tape redirect intent and sends them to `/sign-in`.

## Components

- `TapeFeedbackHeader` renders the title, loading spinner, and logged-out sign-in button.
- `TapeCommentForm` renders the signed-in comment form:
  - textarea first
  - `Good`, `Bad`, `Neutral` radio buttons for experience
  - optional 1-5 star rating
  - submit button and character count
- `TapeCommentList` renders the empty state and the latest comment cards.

## Backend Contract

The frontend does not sort, paginate, or slice comments. The backend must return the latest 7 comments in the correct order. The UI simply renders `payload.data` as an array.

Expected comment fields:

```js
{
  id,
  tape_id,
  user_id,
  sentiment, // "good" | "bad" | "neutral"
  rating, // 1-5 or null
  comment,
  created_at,
  user: { id, name }
}
```

## Design Notes

The section keeps the primary action in the header for logged-out users. The form appears only after authentication so the public reading experience stays compact.
