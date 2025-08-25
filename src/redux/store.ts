import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    // users: usersSlice,
    // alert: alertSlice,
    // posts: postsSlice,
    // stories: storiesSlice,
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
