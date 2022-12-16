import { EventCardModel } from 'models/layout2.models';

interface EventCardProps {
  events: EventCardModel[];
  collapseStatus: boolean;
  handleDetail: (status: boolean) => void;
}

const EventCards: React.FC<EventCardProps> = (props: EventCardProps) => {
  const { events, collapseStatus, handleDetail } = props;
  return (
    <>
      <div className='relative overflow-x-auto overflow-y-hidden select-none w-full top-0 rounded flex lg:hidden'>
        {events.map((item, i) => (
          <div
            key={`${item.title}-${i}`}
            className={`
            ${
              item.active
                ? 'animate-border from-teal-500 via-purple-500 to-pink-500 bg-[length:400%_400%] p-0.5 transition bg-gradient-to-r'
                : 'border-transparent border-2 border-solid hover:border-primary'
            }
            h-[2.5em] min-w-[5em] group overflow-hidden rounded-md shrink-0  bg-clip-padding flex cursor-pointer`}
            onClick={() => handleDetail(true)}
          >
            <div
              className={`
              ${
                item.active
                  ? 'bg-white dark:bg-gray-800'
                  : 'bg-white dark:bg-customBlack-100'
              }
              w-full h-full flex flex-row dark:group-hover:bg-gray-800 rounded-md`}
            >
              <div
                className={`
                ${item.active ? 'text-primary' : 'dark:text-customBlack-900'}
                px-[0.5em] py-0 h-full flex items-center text-[1em] font-bold uppercase group-hover:text-primary rtpFont`}
              >
                {' '}
                {item.title}{' '}
              </div>
              <div className='w-full'>
                <div className='dark:text-customBlack-900 h-full flex items-center p-0 pr-[0.5em]'>
                  Take action
                </div>
                {item.actions &&
                  item.actions.length &&
                  item.actions.map((action, i) => (
                    <div
                      key={`${item.title}-${action.text}-${i}`}
                      className='leading-[1.125em] h-[1.125em] hidden lg:flex items-center hover:bg-gray-200 dark:hover:bg-customBlack-300'
                    >
                      <div
                        className={`
                      ${
                        item.active
                          ? 'text-black dark:text-gray-100'
                          : 'text-black dark:text-customBlack-900'
                      }
                      py-0 px-[0.8em] text-[1em] w-full flex items-center whitespace-nowrap uppercase dark:group-hover:text-gray-100`}
                      >
                        {action.text} {action?.value}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className='relative overflow-x-auto overflow-y-hidden select-none w-full top-0 rounded hidden lg:flex'>
        {events.map((item, i) => (
          <div
            key={`${item.title}-${i}`}
            className={`
            ${
              item.active
                ? 'animate-border from-teal-500 via-purple-500 to-pink-500 bg-[length:400%_400%] p-0.5 transition bg-gradient-to-r'
                : 'border-transparent border-2 border-solid hover:border-primary'
            }
            ${
              collapseStatus
                ? 'h-[2.5em] min-w-[5em]'
                : 'lg:h-[9.25em] lg:min-w-[7.625em]'
            }
            group overflow-hidden rounded-md shrink-0  bg-clip-padding flex cursor-pointer`}
            onClick={() => collapseStatus && handleDetail(true)}
          >
            <div
              className={`
              ${
                item.active
                  ? 'bg-white dark:bg-gray-800'
                  : 'bg-white dark:bg-customBlack-100'
              }
              ${collapseStatus ? 'flex-row' : 'flex-row lg:flex-col'}
              rounded-md w-full h-full flex dark:group-hover:bg-gray-800`}
            >
              <div
                className={`
                ${item.active ? 'text-primary' : 'dark:text-customBlack-900'}
                ${
                  collapseStatus
                    ? 'px-[0.5em] py-0 h-full'
                    : 'px-[0.5em] py-0 h-full lg:h-auto lg:px-[0.8em] lg:pt-[0.25em] lg:pb-0'
                }
                flex items-center text-[1em] font-bold uppercase group-hover:text-primary rtpFont`}
              >
                {' '}
                {item.title}{' '}
              </div>
              <div className='w-full'>
                <div
                  className={`
                  dark:text-customBlack-900
                  ${
                    collapseStatus
                      ? 'h-full flex items-center p-0 pr-[0.5em]'
                      : 'h-full flex items-center p-0 pr-[0.5em] lg:hidden'
                  }
                  `}
                >
                  Take action
                </div>
                {item.actions &&
                  item.actions.length &&
                  item.actions.map((action, i) => (
                    <div
                      key={`${item.title}-${action.text}-${i}`}
                      className='leading-[1.125em] h-[1.125em] hidden lg:flex items-center hover:text-white hover:dark:text-inherit hover:bg-gradient-to-r hover:bg-opacity-30 from-blue-500 to-purple-500'
                    >
                      <div
                        className={`
                      ${
                        item.active
                          ? 'text-black hover:text-white dark:text-gray-100'
                          : 'text-black hover:text-white dark:text-customBlack-900'
                      }
                      py-0 px-[0.8em] text-[1em] w-full flex items-center whitespace-nowrap uppercase dark:group-hover:text-gray-100`}
                      >
                        {action.text} {action?.value}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default EventCards;
