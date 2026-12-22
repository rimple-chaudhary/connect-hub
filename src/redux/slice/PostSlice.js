import { createSelector, createSlice, nanoid } from "@reduxjs/toolkit";
import { selectCurrentUserEmail } from "./AuthSlice";
import { selectFriendEmails } from "./FriendSlice";

const PostSlice = createSlice({
  name: "PostSlice",
  initialState: { posts: [] }, // newest first
  reducers: {
    postCreated: {
      prepare: ({ title, description, images, createdBy }) => ({
        payload: {
          id: nanoid(),
          title,
          description,
          images,
          createdBy,
          createdAt: new Date().toISOString(),
          likedBy: [],
        },
      }),
      reducer: (state, action) => {
        state.posts.unshift(action.payload);
      },
    },
    likeToggled: (state, action) => {
      const { postId, email } = action.payload;
      const post = state.posts.find(({ id }) => id === postId);
      if (!post) return;
      post.likedBy = post.likedBy.includes(email)
        ? post.likedBy.filter((likedBy) => likedBy !== email)
        : [...post.likedBy, email];
    },
  },
});

export const { postCreated, likeToggled } = PostSlice.actions;

/** The signed-in user's posts and their friends' posts. */
export const selectFeed = createSelector(
  [(state) => state.PostSlice.posts, selectCurrentUserEmail, selectFriendEmails],
  (posts, email, friends) =>
    posts.filter(({ createdBy }) => createdBy === email || friends.includes(createdBy))
);

export default PostSlice.reducer;
