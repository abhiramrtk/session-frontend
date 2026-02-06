import { Link } from 'react-router';
import { Navigation } from '@/app/components/Navigation';
import { Button } from '@/app/components/ui/button';
import { Heart, Calendar, Users, Shield } from 'lucide-react';

export function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-blue-50 pb-20">
      <div className="bg-gradient-to-r from-teal-600 to-teal-500 px-4 pt-8 pb-12 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
            <Heart className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-white text-xl font-medium">
              College Counseling
            </h1>
            <p className="text-teal-100 text-sm">
              We're here for you
            </p>
          </div>
        </div>
        
        <p className="text-white/90 text-base leading-relaxed">
          Professional support for your mental health and wellbeing. Book a confidential session at your convenience.
        </p>
      </div>
      
      <div className="px-4 -mt-6">
        <Link to="/book">
          <Button className="w-full bg-white hover:bg-gray-50 text-teal-600 py-6 text-base rounded-2xl shadow-lg font-medium">
            <Calendar className="w-5 h-5 mr-2" />
            Book a Session
          </Button>
        </Link>
      </div>
      
      <div className="px-4 mt-8 space-y-3">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Users className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <h3 className="font-medium text-slate-800 mb-1">
                Professional Support
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Licensed counselors experienced in student mental health
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium text-slate-800 mb-1">
                Flexible Scheduling
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Morning, afternoon, or evening slots available
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-cyan-600" />
            </div>
            <div>
              <h3 className="font-medium text-slate-800 mb-1">
                Confidential & Safe
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                All sessions are completely confidential
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="px-4 mt-8">
        <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4">
          <p className="text-sm text-teal-800 text-center">
            <Heart className="w-4 h-4 inline mr-1" />
            You're not alone. We're here to help.
          </p>
        </div>
      </div>
      
      <Navigation />
    </div>
  );
}