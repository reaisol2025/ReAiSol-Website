'use client';
import Services from '@/components/Services';
import {motion} from 'framer-motion';



const  ServicesPage=()=> {
  return (
     <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className=' py-30 '
    >
      <Services/>
    </motion.div>
    
    
  );
}
export default ServicesPage;