import { useState } from "react";
import TopMenu from "components/gtoContentWidget/top-menu";
import SubMenu from "components/gtoContentWidget/sub-menu";
import ReportsContentWidget from "components/gtoContentWidget/reportsContentWidget";
import BreakdownContentWidget from "components/gtoContentWidget/breakdownContentWidget";
import RangeContentWidget from "components/gtoContentWidget/rangeContentWidget";
import AllStudyRangeContentWidget from "components/gtoContentWidget/allStudyRangeContentWidget";

export interface GameTabMenuModel {
  name: string;
  key: string;
}

interface GtoWizardState {
  gameTabMenu: GameTabMenuModel[];
  selectedTabIndex: number;
  selectedGameTabMenu: string;
  isOpenHelp: boolean;
}

const Index: React.FC = () => {
  const [state, setState] = useState({
    gameTabMenu: [
      {name: 'Strategy', key: 'strategy'},
      {name: 'Strategy + EV', key: 'strategy_ev'},
      {name: 'Strategy + EQ', key: 'strategy_eq'},
      {name: 'EV', key: 'ev'},
      {name: 'Equity', key: 'equity'},
      {name: 'Eqr', key: 'eqr'},
      {name: 'Range', key: 'range'},
      {name: 'All', key: 'all'},
    ],
    selectedTabIndex: 0,
    selectedGameTabMenu: 'strategy_ev',
    isOpenHelp: false
  } as GtoWizardState);

  const handleTabClick = (tabIndex: number) => {
    setState(state => ({
      ...state,
      selectedTabIndex: tabIndex
    }))
  }

  const handleGameContentClick = (gameTabMenu: string) => {
    setState(state => ({
      ...state,
      selectedTabIndex: 0,
      selectedGameTabMenu: state.selectedTabIndex > 0 ? state.selectedGameTabMenu : gameTabMenu
    }))
  }

  const handleOpenHelp = () => {
    setState(state => ({
      ...state,
      isOpenHelp: true
    }))
  }

  const renderContent = () => {
    switch (state.selectedTabIndex) {
      case 0: 
        return <AllStudyRangeContentWidget selectedGameTabMenu={state.selectedGameTabMenu} />;
      case 1:
        return <RangeContentWidget />;
      case 2:
        return <BreakdownContentWidget />;
      case 3:
        return <ReportsContentWidget />;
      default: return <></>;
    }
  }

  return (
    <>
      <TopMenu />
      <div className="lg:hidden flex shrink-0 justify-center overflow-x-auto overflow-y-hidden dark:bg-customBlack-100 rounded-b h-8 p-0 pointer-events-none">
        <div className="mx-2 my-0 flex flex-row items-center justify-center font-bold whitespace-nowrap">
          <div className="pr-2 text-base">1.5 BB</div>
          <div className="text-center text-sm text-customBlack-900 flex items-center justify-center">1.5 BB</div>
        </div>
      </div>
      <SubMenu gameTabMenu={state.gameTabMenu} selectedGameTabMenu={state.selectedGameTabMenu} tabIndex={state.selectedTabIndex} handleClick={handleTabClick} handleSelectContent={handleGameContentClick} openHelpModal={handleOpenHelp} />
      {renderContent()}
    </>
  );
};

export default Index;
