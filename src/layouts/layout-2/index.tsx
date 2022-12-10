import Head from 'next/head';

export type Layout2Props = {
  children: React.ReactNode;
};

const Layout2: React.FC<Layout2Props> = ({ children }) => {
  return (
    <>
      <Head>
        <title>RangeTrainerPro</title>
      </Head>
      <div className='relative flex-auto flex flex-col min-h-screen max-w-full leading-normal'>
        <div className='flex flex-col flex-1 w-screen min-h-0 overflow-clip bg-customBlack-50 max-w-screen fixed top-0 left-0 z-2 h-screen'>
          <div className='flex flex-col flex-1 w-screen min-h-0 overflow-clip bg-customBlack-50 m-auto max-w-screen'>
            <div className='flex flex-col flex-1 w-screen min-h-0'>
              {children}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Layout2;
