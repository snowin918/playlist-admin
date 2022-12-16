import { useState } from 'react';
import strategyRanges from 'json/layout2/strategyRanges.json';

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

interface AllStudyRangeContentWidgetProps {
  selectedGameTabMenu: string;
}

interface AllStudyRangeContentWidgetState {
  isActiveKey: string;
}

const AllStudyRangeContentWidget: React.FC<AllStudyRangeContentWidgetProps> = (
  props: AllStudyRangeContentWidgetProps
) => {
  const { selectedGameTabMenu } = props;
  const [state, setState] = useState({
    isActiveKey: '',
  } as AllStudyRangeContentWidgetState);

  const isBlur =
    selectedGameTabMenu === 'strategy_eq' ||
    selectedGameTabMenu === 'equity' ||
    selectedGameTabMenu === 'eqr';

  const handleActiveToggleKey = (key: string) => {
    setState((state) => ({
      ...state,
      isActiveKey: key === state.isActiveKey ? '' : key,
    }));
  };

  const renderBlurContent = () => (
    <div
      className={classNames(
        isBlur ? 'flex' : 'hidden',
        'backdrop-blur-[6px] absolute min-h-full left-0 top-0 h-auto w-auto bg-[rgba(0,0,0,.525)] min-w-full z-[6] overflow-auto justify-center'
      )}
    >
      <div className='mt-2 lg:mt-16 mx-2 lg:mx-4 text-center bg-customBlack-50 p-8 rounded-lg self-start flex flex-col items-center shadow-[0_0_4px_#121212]'>
        <div className='max-w-[45rem] mb-1 text-xl font-bold text-gray-100'>
          {selectedGameTabMenu === 'strategy_eq' &&
            'Select a post-flop spot to see Strategy + EQ.'}
          {selectedGameTabMenu === 'equity' &&
            'Select a post-flop spot to see Equity.'}
          {selectedGameTabMenu === 'eqr' &&
            'Select a post-flop spot to see EQR.'}
        </div>
        {/* <div className='mt-4 mx-auto'>
          <button className="relative mt-2 text-base font-medium uppercase tracking-widest bg-customBlack-500 min-h-[52px] h-[3.25rem] min-w-[5.75rem] py-0 px-[1.4rem] rounded before:content-[''] before:absolute before:bottom-0 before:left-0 before:top-0 before:right-0 before:opacity-0 hover:before:opacity-10 before:bg-white before:rounded">
            <span className='max-w-full flex items-center justify-center'>
              <i className='mdi mdi-bookmark-outline text-2xl mr-2'></i>
              Select postflop spot
            </span>
          </button>
        </div> */}
      </div>
    </div>
  );

  const renderBasicContent = () => {
    return (
      <>
        {strategyRanges.map((item) => (
          <div
            key={item.key}
            className={classNames(
              state.isActiveKey === item.key
                ? 'rtc_active z-10'
                : 'z-0 rangeItem',
              'min-h-[2rem] bg-customBlack-100',
              'flex shrink-0 overflow-hidden cursor-pointer relative text-gray-100'
            )}
            style={
              item.gradientPercent.length === 2
                ? {
                    backgroundImage:
                      'linear-gradient(to right, rgb(240, 60, 60), rgb(240, 60, 60)), linear-gradient(to right, rgb(61, 124, 184), rgb(61, 124, 184))',
                    backgroundSize: `${item.gradientPercent[0]}% 100%, ${item.gradientPercent[1]}% 100%`,
                  }
                : item.background === 'red'
                ? {
                    backgroundImage:
                      'linear-gradient(to right, rgb(240, 60, 60), rgb(240, 60, 60))',
                    backgroundSize: `${item.gradientPercent[0]}% 100%`,
                  }
                : {
                    backgroundImage:
                      'linear-gradient(to right, rgb(61, 124, 184), rgb(61, 124, 184))',
                    backgroundSize: `${item.gradientPercent[0]}% 100%`,
                  }
            }
            onClick={() => handleActiveToggleKey(item.key)}
          >
            <div className='absolute rangeItem-div text-[0.8rem] lg:text-[clamp(0.8rem,2vh,1.25rem)] z-1 top-0 lg:left-[4px]'>
              {item.title}
            </div>
            {selectedGameTabMenu === 'strategy_ev' && (
              <div className='hidden lg:block absolute lg:text-[clamp(0.8rem,1vw,1rem)] z-1 bottom-0 lg:right-[4px]'>
                {item.value}
              </div>
            )}
          </div>
        ))}
      </>
    );
  };

  const renderDefaultContent = () => {
    return (
      <>
        {strategyRanges.map((item) => (
          <div
            key={item.key}
            className={classNames(
              'min-h-[2rem] bg-customBlack-100 h-full w-full studyRangeItem',
              'flex shrink-0 overflow-hidden relative z-0 text-gray-100'
            )}
          >
            <div className='absolute text-[0.8rem] lg:text-[clamp(0.8rem,2vh,1.25rem)] z-1 top-0 lg:left-[4px] opacity-25'>
              {item.title}
            </div>
          </div>
        ))}
      </>
    );
  };

  const renderRangeContent = () => {
    return (
      <>
        {strategyRanges.map((item) => (
          <div
            key={item.key}
            className={classNames(
              state.isActiveKey === item.key
                ? 'rtc_active z-10'
                : 'z-0 rangeItem',
              'min-h-[2rem] bg-customBlack-100',
              'flex shrink-0 overflow-hidden cursor-pointer relative text-gray-100 bg-gradient-to-r from-orangeColor to-orangeColor'
            )}
            style={{ backgroundSize: `100% 100%` }}
            onClick={() => handleActiveToggleKey(item.key)}
          >
            <div className='absolute text-[0.8rem] lg:text-[clamp(0.8rem,2vh,1.25rem)] z-1 top-0 lg:left-[4px]'>
              {item.title}
            </div>
            <div className='hidden lg:block absolute lg:text-[clamp(0.8rem,1vw,1rem)] z-1 bottom-0 lg:right-[4px]'>
              1
            </div>
          </div>
        ))}
      </>
    );
  };

  const renderContent = () => {
    switch (selectedGameTabMenu) {
      case 'strategy_eq':
        return renderDefaultContent();
      case 'equity':
        return renderDefaultContent();
      case 'eqr':
        return renderDefaultContent();
      case 'range':
        return renderRangeContent();
      default:
        return renderBasicContent();
    }
  };

  let bbs = '40c';
  let heroSeat = 'HJ';
  let villainSeat = 'BB';
  let flop = '8s8h5d';
  let node = 'r:0:c:b15';

  return (
    <div className='min-h-0 relative flex flex-col flex-1 z-1'>
      <div className='flex flex-1 min-h-0'>
        <div className='relative min-w-[42%] w-full hidden lg:flex flex-1 flex-col z-2'>
          <div>
            <label>
              BBs:
              <input
                className='text-white dark:text-black'
                type='text'
                name='bbs'
                value={bbs}
              />
            </label>
            <br />
            <label>
              Hero Seat:
              <input
                className='text-white dark:text-black'
                type='text'
                name='heroSeat'
                value={heroSeat}
              />
            </label>
            <br />
            <label>
              Villain Seat:
              <input
                className='text-white dark:text-black'
                type='text'
                name='villainSeat'
                value={villainSeat}
              />
            </label>
            <br />
            <label>
              Flop:
              <input
                className='text-white dark:text-black'
                type='text'
                name='flop'
                value={flop}
              />
            </label>
            <br />
            <label>
              Node:
              <input
                className='text-white dark:text-black'
                type='text'
                name='node'
                value={node}
              />
            </label>
            <button>
              <span>Submit</span>
            </button>
          </div>
        </div>
        <div className='relative lg:min-w-[58%] flex flex-1 flex-col z-1'>
          {renderBlurContent()}
          <div className='grid flex-1 relative max-w-screen gap-2 bg-transparent overflow-x-hidden overflow-y-auto '>
            <div className='flex-1 z-2 order-1 relative flex flex-col min-h-0'>
              <div className='relative grid flex-1 gap-px grid-cols-[repeat(13,1fr)] grid-rows-[repeat(13,1fr)]'>
                {renderContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllStudyRangeContentWidget;
