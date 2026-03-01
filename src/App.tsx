import Sidebar from '@/components/layout/Sidebar';
import Viewer from '@/components/layout/Viewer';
import { ToastProvider } from '@/context';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  return (
    <ToastProvider>
      <div className="flex w-screen min-w-max">
        <ToastContainer />
        <div className="flex-none w-[250px] z-20">
          <Sidebar />
        </div>
        <div className="flex-grow min-h-screen">
          <Viewer />
        </div>
      </div>
    </ToastProvider>
  );
}
