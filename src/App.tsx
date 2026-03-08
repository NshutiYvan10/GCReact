import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomeDashboard from './screens/HomeDashboard';
import PersonalProfile from './screens/PersonalProfile';
import TravelBudget from './screens/TravelBudget';
import TravelRequest from './screens/TravelRequest';
import BulletinBoard from './screens/BulletinBoard';
import MyDevices from './screens/MyDevices';
import ITSupport from './screens/ITSupport';
import ExpenseSubmission from './screens/ExpenseSubmission';
import ManagerApproval from './screens/ManagerApproval';
import TicketTracker from './screens/TicketTracker';
import Notifications from './screens/Notifications';
import SettingsScreen from './screens/SettingsScreen';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-neutral-50 flex justify-center">
        <div className="w-full max-w-iphone bg-white shadow-2xl">
          <Routes>
            <Route path="/" element={<HomeDashboard />} />
            <Route path="/profile" element={<PersonalProfile />} />
            <Route path="/travel-budget" element={<TravelBudget />} />
            <Route path="/travel-request" element={<TravelRequest />} />
            <Route path="/bulletin" element={<BulletinBoard />} />
            <Route path="/devices" element={<MyDevices />} />
            <Route path="/support" element={<ITSupport />} />
            <Route path="/expenses" element={<ExpenseSubmission />} />
            <Route path="/approvals" element={<ManagerApproval />} />
            <Route path="/tickets" element={<TicketTracker />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/settings" element={<SettingsScreen />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
