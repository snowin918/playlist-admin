import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/router';

const variants = {
  out: {
    opacity: 0,
    //y: 20,
    transition: {
      duration: 0.3,
    },
  },
  in: {
    opacity: 1,
    //y: 0,
    transition: {
      duration: 0.3,
    },
  },
};

const Transition = ({ children }) => {
  const { asPath } = useRouter();
  return (
    <div className='transitionWrap w-full h-full'>
      <AnimatePresence initial={false} mode='wait'>
        <motion.div
          key={asPath}
          variants={variants}
          animate='in'
          initial='out'
          exit='out'
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Transition;
