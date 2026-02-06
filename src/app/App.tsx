import { RouterProvider } from 'react-router';
import { router } from './routes';
import { Toaster } from "@/app/components/ui/sonner";

// College Counseling Booking App
function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  );
}

export default App;