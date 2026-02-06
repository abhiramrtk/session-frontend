import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Navigation } from '@/app/components/Navigation';
import { BookingForm } from '@/app/components/BookingForm';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

export function BookSession() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = (bookingData: any) => {
    setIsSubmitting(true);
    
    // Simulate a brief delay for better UX
    setTimeout(() => {
      toast.success('Session request sent!', {
        description: 'Our team will confirm your appointment soon.',
      });
      setIsSubmitting(false);
      navigate('/');
    }, 800);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-blue-50 pb-20">
      <div className="bg-gradient-to-r from-teal-600 to-teal-500 px-4 pt-8 pb-8 rounded-b-3xl shadow-lg">
        <Link to="/" className="inline-flex items-center gap-2 text-white mb-4">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm">Back</span>
        </Link>
        
        <h1 className="text-white text-2xl font-medium mb-2">
          Book a Session
        </h1>
        <p className="text-teal-100 text-sm">
          Choose a time that works for you
        </p>
      </div>
      
      <div className="px-4 mt-6">
        <BookingForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
      </div>
      
      <Navigation />
    </div>
  );
}