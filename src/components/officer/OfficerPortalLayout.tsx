import React, { useState } from 'react';
import { useApp, AppView } from '../../context/AppContext';
import { OfficerSidebar } from './OfficerSidebar';
import { OfficerHeader } from './OfficerHeader';
import { NccDashboardView } from './NccDashboardView';
import { NssDashboardView } from './NssDashboardView';
import { OfficerProfileView } from './OfficerProfileView';
import { OfficerPlaceholderView } from './OfficerPlaceholderView';
import { AccessDeniedView } from './AccessDeniedView';
import { OfficerEventsListView } from './OfficerEventsListView';
import { OfficerCreateEventView } from './OfficerCreateEventView';
import { OfficerEditEventView } from './OfficerEditEventView';
import { OfficerEventDetailsView } from './OfficerEventDetailsView';
import { X } from 'lucide-react';

export const OfficerPortalLayout: React.FC = () => {
  const { currentRole, currentView } = useApp();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const isNcc = currentRole === 'NCC_OFFICER';
  const isNss = currentRole === 'NSS_OFFICER';

  // Role Access Control & Subview Resolver
  const renderActiveView = () => {
    // 1. Check for explicit Access Denied
    if (currentView === 'access-denied') {
      return <AccessDeniedView />;
    }

    // 2. Organization Access Isolation Enforcements:
    // If an NCC Officer tries to access NSS routes
    if (isNcc && currentView.startsWith('nss-')) {
      return (
        <AccessDeniedView
          requiredRole="NSS Programme Officer"
          attemptedResource="National Service Scheme Cell Records"
        />
      );
    }

    // If an NSS Officer tries to access NCC routes
    if (isNss && currentView.startsWith('ncc-')) {
      return (
        <AccessDeniedView
          requiredRole="Associate NCC Officer (ANO)"
          attemptedResource="National Cadet Corps Directorate Records"
        />
      );
    }

    // 3. Render Authorized Views
    switch (currentView) {
      // NCC Routes
      case 'ncc-dashboard':
        return <NccDashboardView />;
      case 'ncc-events':
        return <OfficerEventsListView />;
      case 'ncc-events-create':
        return <OfficerCreateEventView />;
      case 'ncc-events-edit':
        return <OfficerEditEventView />;
      case 'ncc-events-detail':
        return <OfficerEventDetailsView />;
      case 'ncc-registrations':
        return <OfficerPlaceholderView moduleType="registrations" />;
      case 'ncc-attendance':
        return <OfficerPlaceholderView moduleType="attendance" />;
      case 'ncc-certificates':
        return <OfficerPlaceholderView moduleType="certificates" />;
      case 'ncc-reports':
        return <OfficerPlaceholderView moduleType="reports" />;

      // NSS Routes
      case 'nss-dashboard':
        return <NssDashboardView />;
      case 'nss-events':
        return <OfficerEventsListView />;
      case 'nss-events-create':
        return <OfficerCreateEventView />;
      case 'nss-events-edit':
        return <OfficerEditEventView />;
      case 'nss-events-detail':
        return <OfficerEventDetailsView />;
      case 'nss-registrations':
        return <OfficerPlaceholderView moduleType="registrations" />;
      case 'nss-attendance':
        return <OfficerPlaceholderView moduleType="attendance" />;
      case 'nss-certificates':
        return <OfficerPlaceholderView moduleType="certificates" />;
      case 'nss-reports':
        return <OfficerPlaceholderView moduleType="reports" />;

      // Shared Officer Routes
      case 'officer-profile':
        return <OfficerProfileView />;
      case 'officer-notifications':
        return <OfficerPlaceholderView moduleType="notifications" />;

      // Default fallback
      default:
        if (isNcc) return <NccDashboardView />;
        if (isNss) return <NssDashboardView />;
        return <AccessDeniedView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col font-sans selection:bg-[#1E3A5F] selection:text-white">
      <div className="flex flex-1 min-h-screen">
        
        {/* Desktop Fixed Sidebar */}
        <div className="hidden lg:block">
          <OfficerSidebar />
        </div>

        {/* Mobile Slide-over Drawer */}
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
              onClick={() => setMobileSidebarOpen(false)}
            />

            {/* Drawer */}
            <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white shadow-2xl z-10 animate-in slide-in-from-left duration-200">
              <div className="absolute top-3 right-3">
                <button
                  type="button"
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <OfficerSidebar onCloseMobile={() => setMobileSidebarOpen(false)} />
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <OfficerHeader onOpenMobileMenu={() => setMobileSidebarOpen(true)} />
          
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {renderActiveView()}
          </main>
        </div>
      </div>
    </div>
  );
};
