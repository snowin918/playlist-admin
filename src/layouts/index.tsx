import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Centered from 'layouts/centered';
import Layout1 from 'layouts/layout-1';
import TrainLayout from 'layouts/train';
import ECommerce from 'layouts/e-commerce';
import { setConfig } from 'slices/config';
import { useHotkeys } from 'react-hotkeys-hook';
import { useAppSelector, useAppDispatch } from 'store';
import Layout2 from './layout-2';

export type LayoutProps = {
  children: React.ReactNode;
};

const Layouts: React.FC<LayoutProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const config = useAppSelector((state) => state.config);
  const { background } = config;

  useEffect(() => {
    const root = window.document.documentElement;
    const backgroundClass = background === 'light' ? 'dark' : 'light';
    root.classList.remove(backgroundClass);
    root.classList.add(background);
  }, [background]);

  useHotkeys(
    'ctrl+i',
    () => {
      const root = window.document.documentElement;
      const backgroundClass = background === 'light' ? 'dark' : 'light';
      root.classList.remove(backgroundClass);
      root.classList.add(background);
      dispatch(
        setConfig({
          background: backgroundClass,
        })
      );
    },
    [background]
  );

  const router = useRouter();
  const { pathname } = router;
  switch (pathname) {
    case '/404':
    case '/500':
      return <Centered>{children}</Centered>;
    case '/login-1':
    case '/contact-us-1':
    case '/contact-us':
    case '/create-account':
    case '/signup':
    case '/email-confirmation':
    case '/logout':
    case '/reset-password':
    case '/forgotPassword':
    case '/lock-screen':
    case '/subscribe':
    case '/error-page':
    case '/privacy-policy':
    case '/terms-of-service':
    case '/coming-soon':
      return <Centered>{children}</Centered>;
    case '/':
    case '/login':
    case '/login-3':
    case '/sidebars':

    case '/sidebars':
      return <>{children}</>;
    case '/e-commerce':
      return <ECommerce>{children}</ECommerce>;
    case '/train':
      return <TrainLayout>{children}</TrainLayout>;
    case "/view":
      return <Layout2>{children}</Layout2>;
    default:
      return <Layout1>{children}</Layout1>;
  }
};

export default Layouts;
