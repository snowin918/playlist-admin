import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define a type for the slice state
interface ConfigState {
  name: string;
  description: string;
  url: string;
  layout: string;
  collapsed: boolean;
  rightSidebar: boolean;
  background: string;
  plan: string;
}

// Define the initial state using that type
const initialState: ConfigState = {
  name: 'RangeTrainer.app',
  description: 'The best way to improve your mental math!',
  url: 'https://rangetrainerpro.com',
  layout: 'layout-1',
  collapsed: true,
  rightSidebar: false,
  background: 'light',
  plan: 'basic',
};

export const configSlice = createSlice({
  name: 'config',
  initialState,
  reducers: {
    setConfig: (state, action: PayloadAction<Partial<ConfigState>>) => {
      return {
        ...state,
        ...action.payload,
      };
    },
  },
});

export const { setConfig } = configSlice.actions;

export default configSlice.reducer;
