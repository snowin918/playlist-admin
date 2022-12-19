import { useAppSelector, useAppDispatch } from 'store';
import Navbar1 from 'components/navbar-1';
import LeftSidebar1 from 'components/left-sidebar-1';
import RightSidebar1 from 'components/right-sidebar-1';
import Script from 'next/script';
import { setConfig } from 'slices/config';
import clsx from 'clsx';

export type Layout1Props = {
  children: React.ReactNode;
};

const Layout1: React.FC<Layout1Props> = ({ children }) => {
  const config = useAppSelector((state) => state.config);
  const { background, layout, collapsed } = config;

  const navigation = useAppSelector((state) => state.navigation);
  const dispatch = useAppDispatch();

  const handleCloseSidebar = async () => {
    //console.log('handleCloseSidebar');
    //console.log('window.innerWidth', window.innerWidth);
    //if collapsed and on viewport width > 768px
    if (!collapsed) {
      if (window.innerWidth <= 768) {
        //console.log('collapsed', collapsed);
        dispatch(
          setConfig({
            collapsed: !collapsed,
          })
        );
      }
    }
  };

  return (
    <>
      <div
        data-layout={layout}
        data-collapsed={collapsed}
        data-background={background}
        className={`h-full w-full font-sans tracking-wide antialiased disable-scrollbars ${
          background === 'dark' ? 'dark' : ''
        }`}
      >
        <RightSidebar1 />
        <div className='h-full wrapper'>
          <LeftSidebar1 />
          <div
            onClick={handleCloseSidebar}
            className='main w-full bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white'
          >
            <Navbar1 />
            <div
              className={clsx(
                !collapsed && 'overflow-y-hidden',
                collapsed && '',
                'h-full w-full'
              )}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Layout1;
