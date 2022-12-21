import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useSelector, useDispatch } from 'react-redux';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // or whatever storage backend you want to use

import colorsReducer from 'slices/colors';
import configReducer from 'slices/config';
import leftSidebarReducer from 'slices/left-sidebar';
import navigationReducer from 'slices/navigation';
import pokerReducer from 'slices/poker';

const rootReducer = combineReducers({
  colors: colorsReducer,
  config: configReducer,
  leftSidebar: leftSidebarReducer,
  navigation: navigationReducer,
  poker: pokerReducer,
});

const persistConfig = {
  key: 'root',
  version: 1,
  storage,
  blacklist: ['leftSidebar', 'navigation'], // you can also specify a list of reducers to not persist
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type AppState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;

export const useAppDispatch = (): AppDispatch => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<AppState> = useSelector;
