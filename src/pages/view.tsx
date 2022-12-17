import { useState } from 'react';
import TopMenu from 'components/viewContentWidget/top-menu';
import SubMenu from 'components/viewContentWidget/sub-menu';
import ReportsContentWidget from 'components/viewContentWidget/reportsContentWidget';
import BreakdownContentWidget from 'components/viewContentWidget/breakdownContentWidget';
import RangeContentWidget from 'components/viewContentWidget/rangeContentWidget';
import AllStudyRangeContentWidget from 'components/viewContentWidget/allStudyRangeContentWidget';
import {
  CardSymbol,
  Direction,
  FilterCardsModel,
  HandComboHeight,
  HandComboModel,
} from 'models/layout2.models';

export interface GameTabMenuModel {
  name: string;
  key: string;
}

interface ViewPageState {
  gameTabMenu: GameTabMenuModel[];
  selectedTabIndex: number;
  selectedGameTabMenu: string;
  isOpenHelp: boolean;
  filterCards: FilterCardsModel;
  isInclude: boolean;
  handComboStyles: HandComboModel;
}

const Index: React.FC = () => {
  const [state, setState] = useState({
    gameTabMenu: [
      { name: 'Strategy', key: 'strategy' },
      { name: 'Strategy + EV', key: 'strategy_ev' },
      { name: 'Strategy + EQ', key: 'strategy_eq' },
      { name: 'EV', key: 'ev' },
      { name: 'Equity', key: 'equity' },
      { name: 'Eqr', key: 'eqr' },
      { name: 'Range', key: 'range' },
      { name: 'All', key: 'all' },
    ],
    selectedTabIndex: 0,
    selectedGameTabMenu: 'strategy_ev',
    isOpenHelp: false,
    filterCards: {
      primaryCard: null,
      seconaryCard: null,
    },
    isInclude: true,
    handComboStyles: {
      height: HandComboHeight.RangeHeight,
      direction: Direction.Vertical,
      showLine: false,
    },
  } as ViewPageState);

  const handleTabClick = (tabIndex: number) => {
    setState((state) => ({
      ...state,
      selectedTabIndex: tabIndex,
    }));
  };

  const handleGameContentClick = (gameTabMenu: string) => {
    setState((state) => ({
      ...state,
      selectedTabIndex: 0,
      selectedGameTabMenu:
        state.selectedTabIndex > 0 ? state.selectedGameTabMenu : gameTabMenu,
    }));
  };

  const handleOpenHelp = () => {
    setState((state) => ({
      ...state,
      isOpenHelp: true,
    }));
  };

  const handleToggleCardInclude = () => {
    setState((state) => ({
      ...state,
      isInclude: !state.isInclude,
    }));
  };

  const handleSelectFilterCard = (field: string, value: CardSymbol) => {
    state.filterCards[field] =
      state.filterCards[field] !== value ? value : null;
    setState((state) => ({
      ...state,
    }));
  };

  const handleClearFilterCard = () => {
    setState((state) => ({
      ...state,
      filterCards: {
        primaryCard: null,
        seconaryCard: null,
      },
    }));
  };

  const handleChangeHandComboStyle = (field: string, value: any) => {
    state.handComboStyles[field] = value;
    setState((state) => ({
      ...state,
    }));
  };

  const renderContent = () => {
    switch (state.selectedTabIndex) {
      case 0:
        return (
          <AllStudyRangeContentWidget
            selectedGameTabMenu={state.selectedGameTabMenu}
          />
        );
      case 1:
        return <RangeContentWidget />;
      case 2:
        return <BreakdownContentWidget />;
      case 3:
        return <ReportsContentWidget />;
      default:
        return <></>;
    }
  };

  return (
    <>
      <div className='relative flex-auto flex flex-col h-full w-full leading-normal'>
        <div className='flex flex-col flex-1 min-h-0 overflow-clip dark:bg-customBlack-50 w-full z-2 h-screen'>
          <div className='flex flex-col flex-1  min-h-0 overflow-clip dark:bg-customBlack-50 m-auto w-full'>
            <TopMenu />
            <div className='lg:hidden flex shrink-0 justify-center overflow-x-auto overflow-y-hidden dark:bg-customBlack-100 rounded-b h-8 p-0 pointer-events-none'>
              <div className='mx-2 my-0 flex flex-row items-center justify-center font-bold whitespace-nowrap'>
                <div className='pr-2 text-base'>1.5 BB</div>
                <div className='text-center text-sm text-customBlack-900 flex items-center justify-center'>
                  1.5 BB
                </div>
              </div>
            </div>
            <SubMenu
              gameTabMenu={state.gameTabMenu}
              selectedGameTabMenu={state.selectedGameTabMenu}
              tabIndex={state.selectedTabIndex}
              filterCards={state.filterCards}
              isInclude={state.isInclude}
              handComboStyles={state.handComboStyles}
              handleClick={handleTabClick}
              handleSelectContent={handleGameContentClick}
              openHelpModal={handleOpenHelp}
              toggleCardInclude={handleToggleCardInclude}
              selectFilterCard={handleSelectFilterCard}
              allClearFilterCard={handleClearFilterCard}
              onChangeStyle={handleChangeHandComboStyle}
            />
            {renderContent()}
          </div>
        </div>
      </div>
    </>
  );
};

export default Index;
