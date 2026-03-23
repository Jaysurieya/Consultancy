import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Mail, MapPin, Phone, Package, LogOut } from 'lucide-react';
import { COLORS } from '../constants';
import toast from 'react-hot-toast';

interface ProfilePageProps {
  onNavigateHome: () => void;
  onLogout: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigateHome, onLogout }) => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const storedUser = localStorage.getItem('user');
        const token = localStorage.getItem('token');

        if (!storedUser) {
          toast.error('Not logged in');
          onNavigateHome();
          return;
        }

        const user = JSON.parse(storedUser);

        // If it's a Firebase synced user, it won't have a direct JWT 'token', but
        // for local users, we have a token.
        // Wait, for Firebase users, we need their ID token to get the profile.
        // Let's check how they logged in.
        
        // For now, let's just display the info we have in localStorage
        // In a full implementation, we'd fetch fresh data from /api/users/me using the token/firebase token
        setProfile(user);
        setLoading(false);
      } catch (error) {
        console.error('Error loading profile:', error);
        toast.error('Failed to load profile');
        onNavigateHome();
      }
    };

    fetchProfile();
  }, [onNavigateHome]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#ff3f6c] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#F8FAFC] pt-20"
    >
      <div className="max-w-4xl mx-auto px-6 py-12">
        <button
          onClick={onNavigateHome}
          className="flex items-center space-x-2 text-gray-500 hover:text-[#ff3f6c] transition-colors mb-8 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold text-sm tracking-wider uppercase">Back to Store</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
              <div className="w-24 h-24 bg-[#fceef2] rounded-full mx-auto flex items-center justify-center mb-4">
                <User size={40} className="text-[#ff3f6c]" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">
                {profile?.firstName} {profile?.lastName}
              </h2>
              <p className="text-sm text-gray-500 mt-1">{profile?.email}</p>

              <button
                onClick={onLogout}
                className="mt-8 w-full flex items-center justify-center space-x-2 py-3 border border-red-200 text-red-500 rounded-lg hover:bg-red-50 transition-colors font-semibold"
              >
                <LogOut size={18} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            {/* Account Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center border-b border-gray-100 pb-4">
                <User size={20} className="mr-3 text-[#ff3f6c]" />
                Personal Information
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-gray-500 font-semibold tracking-wider uppercase mb-1">First Name</p>
                  <p className="font-medium text-gray-900">{profile?.firstName || '—'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-semibold tracking-wider uppercase mb-1">Last Name</p>
                  <p className="font-medium text-gray-900">{profile?.lastName || '—'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-semibold tracking-wider uppercase mb-1 flex items-center">
                    <Mail size={14} className="mr-1" /> Email
                  </p>
                  <p className="font-medium text-gray-900">{profile?.email || '—'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-semibold tracking-wider uppercase mb-1 flex items-center">
                    <Phone size={14} className="mr-1" /> Phone
                  </p>
                  <p className="font-medium text-gray-900">{profile?.phone || 'Not provided'}</p>
                </div>
              </div>
              
              {/* If they are linked to Firebase, show a badge */}
              {profile?.firebaseUid && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                    Linked with Google
                  </span>
                </div>
              )}
            </div>

            {/* Recent Orders Placeholder */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center border-b border-gray-100 pb-4">
                <Package size={20} className="mr-3 text-[#ff3f6c]" />
                Recent Orders
              </h3>
              <div className="text-center py-8">
                <Package size={48} className="mx-auto text-gray-200 mb-4" />
                <p className="text-gray-500 font-medium">You haven't placed any orders yet.</p>
                <button 
                  onClick={onNavigateHome}
                  className="mt-4 text-[#ff3f6c] hover:text-[#d82a54] font-bold text-sm"
                >
                  Start Shopping
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfilePage;
