import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Define a type for the slice state
interface PokerState {
  game: string;
  stackDepth: number;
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
}

// Define the initial state using that type
const initialState: PokerState = {
  game: 'MTT',
  stackDepth: 30,
  seatCount: 8,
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
  node: 'preflop',
  pot: 0,
  EP: {
    stack: 100,
    range:
      '22+, A2s+, K2s+, Q2s+, J2s+, T2s+, 92s+, 82s+, 72s+, 62s+, 52s+, 42s+, 32s+, A2o+, K2o+, Q2o+, J2o+, T2o+, 92o+, 82o+, 72o+, 62o+, 52o+, 42o+, 32o+',
    action: '',
  },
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
