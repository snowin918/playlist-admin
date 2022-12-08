import { useAppSelector } from 'store';

const Text: React.FC = () => {
  const config = useAppSelector((state) => state.config);
  const { name } = config;
  return (
    <div className='wow animate__animated animate__fadeIn flex flex-col items-start justify-center w-full text-gray-900 dark:text-white lg:w-full'>
      {/* <p className="mb-4 text-3xl font-bold">Welcome to {name}!</p> */}
      <p>The best way to improve your mental math!</p>
    </div>
  );
};
export default Text;
