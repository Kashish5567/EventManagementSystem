import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StudentSidebar } from './StudentSidebar';
import { StudentHeader } from './StudentHeader';

// Subviews
import { StudentDashboardView } from './StudentDashboardView';
import { EventsBrowseView } from './EventsBrowseView';
import { EventDetailsView } from './EventDetailsView';
import { MyRegistrationsView } from './MyRegistrationsView';
import { RegistrationDetailsView } from './RegistrationDetailsView';
import { MyAttendanceView } from './MyAttendanceView';
import { VolunteerHoursView } from './VolunteerHoursView';
import { MyCertificatesView } from './MyCertificatesView';
import { StudentProfileView } from './StudentProfileView';
import { StudentNotificationsView } from './StudentNotificationsView';
import { StudentSettingsView } from './StudentSettingsView';

export const StudentPortalLayout: React.FC = () => {
  const { currentView } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderActiveView = () => {
    switch (currentView) {
      case 'dashboard':
        return <StudentDashboardView />;
      case 'events':
        return <EventsBrowseView />;
      case 'event-detail':
        return <EventDetailsView />;
      case 'registrations':
        return <MyRegistrationsView />;
      case 'registration-detail':
        return <RegistrationDetailsView />;
      case 'attendance':
        return <MyAttendanceView />;
      case 'hours':
        return <VolunteerHoursView />;
      case 'certificates':
        return <MyCertificatesView />;
      case 'profile':
        return <StudentProfileView />;
      case 'notifications':
        return <StudentNotificationsView />;
      case 'settings':
        return <StudentSettingsView />;
      default:
        return <StudentDashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#111827] flex font-sans selection:bg-[#1E3A5F] selection:text-white">
      
      {/* 1. Sidebar (Desktop Persistent & Mobile Drawer) */}
      <StudentSidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* 2. Main Content Container (Offset by Sidebar on Desktop) */}
      <div className="flex-1 md:pl-64 flex flex-col min-w-0">
        
        {/* Top Header */}
        <StudentHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {renderActiveView()}
        </main>
      </div>

    </div>
  );
};
