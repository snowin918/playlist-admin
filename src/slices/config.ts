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
  colorTheme: {
    actions: {
      call: string;
      fold: string;
      raise: string;
      check: string;
      small: string;
      medium: string;
      big: string;
      overbet: string;
      range: string;
      gradient: string;
      oop: string;
      ip: string;
    };
    trainer: {
      hero: string;
      villain: string;
      pnft: string;
      playerFolded: string;
      canvasBg: string;
      tableBg: string;
      tableBorder: string;
      activeCanvasBg: string;
      activeTableBg: string;
      activeTableBorder: string;
      pattern: string;
    };
    cards: {
      diamonds: string;
      clubs: string;
      hearts: string;
      spades: string;
      cardTheme: string;
      cardBackTheme: string;
    };
    text: {
      shadow: string;
      rangeText: string;
      activeRangeBg: string;
      foldedRangeBg: string;
      showFreq: boolean;
      freqShadow: boolean;
      handText: string;
    };
  };
  prefferedSeats: {
    twoPlayer: string;
    threePlayer: string;
    fourPlayer: string;
    fivePlayer: string;
    sixPlayer: string;
    sevenPlayer: string;
    eightPlayer: string;
  };
  other: {
    displayBetAs: string;
    actionsGrouping: string;
    showTips: boolean;
  };
  hotkeys: {
    fold: string;
    call: string;
    raise: string;
    check: string;
    repeat: string;
    newHand: string;
    hints: string;
    resetFilters: string;
    savedSolutions: string;
  };
  language: string;
}

// Define the initial state using that type
const initialState: ConfigState = {
  name: 'RangeTrainer.app',
  description: 'The best way to improve your poker game!',
  url: 'https://rangetrainerpro.com',
  layout: 'layout-1',
  collapsed: true,
  rightSidebar: false,
  background: 'dark',
  plan: 'basic',
  colorTheme: {
    actions: {
      call: '#fff',
      fold: '#fff',
      raise: '#fff',
      check: '#fff',
      small: '#fff',
      medium: '#fff',
      big: '#fff',
      overbet: '#fff',
      range: '#fff',
      gradient: '#fff',
      oop: '#fff',
      ip: '#fff',
    },
    trainer: {
      hero: '#fff',
      villain: '#fff',
      pnft: '#fff',
      playerFolded: '#fff',
      canvasBg: '#fff',
      tableBg: '#fff',
      tableBorder: '#fff',
      activeCanvasBg: '#fff',
      activeTableBg: '#fff',
      activeTableBorder: '#fff',
      pattern: '#fff',
    },
    cards: {
      diamonds: '#fff',
      clubs: '#fff',
      hearts: '#fff',
      spades: '#fff',
      cardTheme: '#fff',
      cardBackTheme: '#fff',
    },
    text: {
      shadow: '#fff',
      rangeText: '#fff',
      activeRangeBg: '#fff',
      foldedRangeBg: '#fff',
      showFreq: true,
      freqShadow: true,
      handText: '#fff',
    },
  },
  prefferedSeats: {
    twoPlayer: '1',
    threePlayer: '1',
    fourPlayer: '1',
    fivePlayer: '1',
    sixPlayer: '1',
    sevenPlayer: '1',
    eightPlayer: '1',
  },
  other: {
    displayBetAs: '1',
    actionsGrouping: '1',
    showTips: true,
  },
  hotkeys: {
    fold: 'a',
    call: 's',
    raise: 'd',
    check: 'f',
    repeat: 'r',
    newHand: 'n',
    hints: 'h',
    resetFilters: 'x',
    savedSolutions: 'q',
  },
  language: 'English',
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
