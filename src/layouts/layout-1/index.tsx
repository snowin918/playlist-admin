import { useAppSelector, useAppDispatch } from 'store';
import Navbar1 from 'components/navbar-1';
import LeftSidebar1 from 'components/left-sidebar-1';
import RightSidebar1 from 'components/right-sidebar-1';
import Script from 'next/script';
import { setConfig } from 'slices/config';
import clsx from 'clsx';
import Transition from 'components/Transitions/Transition';

export type Layout1Props = {
  children: React.ReactNode;
};

const Layout1: React.FC<Layout1Props> = ({ children }) => {
  const config = useAppSelector((state) => state.config);
  const { background, layout, collapsed, rightSidebar } = config;

  //function that returns true if the viewport is is less than 768px wide and the sidebar is not collapsed
  const isMobile = () => {
    //if window is not undefined

    if (typeof window !== 'undefined') {
      if (window.innerWidth <= 768 && !collapsed) {
        return true;
      }
    } else {
      return false;
    }
  };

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
    } else if (rightSidebar) {
      if (window.innerWidth <= 768) {
        //console.log('collapsed', collapsed);
        dispatch(
          setConfig({
            rightSidebar: !rightSidebar,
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
        <div
          className={clsx(
            isMobile() && 'overflow-y-hidden',
            !isMobile() && '',
            'h-full wrapper'
          )}
        >
          <LeftSidebar1 />

          <div
            onClick={handleCloseSidebar}
            className='main w-full bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white'
          >
            <Navbar1 />
            <Transition>
              <div className='h-full w-full'>{children}</div>
            </Transition>
          </div>
        </div>
      </div>
    </>
  );
};
export default Layout1;
