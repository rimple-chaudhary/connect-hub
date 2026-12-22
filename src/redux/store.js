import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import AuthSliceReducer from "./slice/AuthSlice";
import FriendSliceReducer from "./slice/FriendSlice";
import PostSliceReducer from "./slice/PostSlice";

const rootReducer = combineReducers({
  AuthSlice: AuthSliceReducer,
  FriendSlice: FriendSliceReducer,
  PostSlice: PostSliceReducer,
});

export const createStore = () =>
  configureStore({
    reducer: persistReducer({ key: "connect-hub", storage }, rootReducer),
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }),
  });

export const store = createStore();
export const persistor = persistStore(store);

// Earlier versions saved plain-text passwords under this key.
storage.removeItem("persist:root");
