import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define a type for the slice state
interface PokerState {
  game: string;
  bbs: number;
  seatCount: number;
  actionSeat: number;
  previousAction: string;
  flop: string;
  turn: string;
  river: string;
  filters: {
    suitsFilter: string;
    ranksFilter: string;
    rangesFilter: string;
    handTypeFilter: string;
  };
  gridViews: {
    rangeView: string;
    boardView: string;
  };
  layoutViews: {
    collapsedTimeline: boolean;
  };
  node: string;
  pot: number;
  EP: {
    stack: number;
    range: string;
    action: string;
  };
  street: string;
  preFlopAction: string;
  seat1: string;
  seat2: string;
}

// Define the initial state using that type
const initialState: PokerState = {
  game: 'MTT',
  bbs: 30,
  preFlopAction: 'rfi',
  seatCount: 8,
  seat1: 'EP',
  seat2: 'BB',
  actionSeat: 0,
  previousAction: '0',
  flop: '',
  turn: '',
  river: '',
  filters: {
    suitsFilter: 'off',
    ranksFilter: 'off',
    rangesFilter: 'off',
    handTypeFilter: 'off',
  },
  gridViews: {
    rangeView: 'off',
    boardView: 'off',
  },
  layoutViews: {
    collapsedTimeline: false,
  },
  node: '',
  pot: 0,
  EP: {
    stack: 100,
    range: 'AA',
    action: '',
  },
  street: 'preflop',
};

export const pokerSlice = createSlice({
  name: 'poker',
  initialState,
  reducers: {
    setPoker: (state, action: PayloadAction<Partial<PokerState>>) => {
      return {
        ...state,
        ...action.payload,
      };
    },
  },
});

export const { setPoker } = pokerSlice.actions;

export default pokerSlice.reducer;
