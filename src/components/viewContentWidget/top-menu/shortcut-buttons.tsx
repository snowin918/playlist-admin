import { useState } from 'react';

export type ShortcutButtons = {
  title: string;
  icon: React.ReactNode;
  keyboard?: string;
};

export const items: ShortcutButtons[] = [
  {
    title: 'Bookmark',
    icon: (
      <i className='mdi mdi-bookmark-outline leading-6 text-2xl w-6 h-6'></i>
    ),
    keyboard: 'J',
  },
  {
    title: 'Reset spot',
    icon: <i className='mdi mdi-restart leading-6 text-2xl w-6 h-6'></i>,
    keyboard: 'G',
  },
  {
    title: 'Saved solutions',
    icon: <i className='mdi mdi-content-save leading-6 text-2xl w-6 h-6'></i>,
    keyboard: 'M',
  },
  {
    title: 'Practice this spot',
    icon: (
      <i className='mdi mdi-google-controller leading-6 text-2xl w-6 h-6'></i>
    ),
  },
];

interface ShortcutButtonComponentProps {
  collapseStatus: boolean;
  handleCollapse: () => void;
}

const ShortcutButtons: React.FC<ShortcutButtonComponentProps> = (
  props: ShortcutButtonComponentProps
) => {
  const { collapseStatus, handleCollapse } = props;

  return (
    <>
      <div className='flex gap-1 h-full'>
        {items.map((item, i) => (
          <div
            key={`${item.title}-${i}`}
            className='relative py-0 px-2 h-9 text-gray-100 bg-gray-500 dark:bg-customBlack-200 hover:bg-primary rounded-[4px] cursor-pointer flex items-center group '
          >
            {item.icon}
            <div className='z-0 opacity-0 hidden group-hover:z-3 group-hover:opacity-100 group-hover:block absolute translate-x-9 whitespace-nowrap rounded font-normal text-sm py-1 px-3 bg-customBlack-300'>
              {item.title}
              {item.keyboard && (
                <span className='bg-black/50 ml-1 py-[1px] px-[4px] uppercase font-bold text-[0.8em] rounded'>
                  {item.keyboard}
                </span>
              )}
            </div>
          </div>
        ))}
        <div
          className='hidden lg:flex py-0 px-2 h-9 text-gray-100 bg-gray-500 dark:bg-customBlack-200 hover:bg-primary rounded cursor-pointer items-center group relative'
          onClick={handleCollapse}
        >
          {collapseStatus ? (
            <i className='mdi leading-6 text-2xl w-6 h-6 mdi-arrow-expand-vertical'></i>
          ) : (
            <i className='mdi leading-6 text-2xl w-6 h-6 mdi-arrow-collapse-vertical'></i>
          )}
          <div className='z-0 opacity-0 hidden group-hover:z-3 group-hover:opacity-100 group-hover:block absolute translate-x-9 whitespace-nowrap rounded font-normal text-sm py-1 px-3 bg-customBlack-300'>
            {collapseStatus ? 'Expand' : 'Collapse'}
            <span className='bg-black/50 ml-1 py-[1px] px-[4px] uppercase font-bold text-[0.8em] rounded'>
              L
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShortcutButtons;
