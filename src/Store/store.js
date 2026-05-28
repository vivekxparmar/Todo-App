import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../Features/todoSlice";

import storageModule from "redux-persist/lib/storage";
const storage = storageModule.default ?? storageModule;
import { persistReducer, persistStore } from "redux-persist";

const persistConfig = {
  key: "root",
  storage,
};

const persistedReducer = persistReducer(persistConfig, todoReducer);


export const store = configureStore({
  reducer: {
    //key: reducerName
    todo: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    }),
});

export const persistor = persistStore(store);
