import {BrowserRouter, Route, Routes} from "react-router-dom";
import PageLayout from "./components/layout/PageLayout";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import PasswordPage from "./pages/PasswordPage";
import AuthLayout from "./components/layout/AuthLayout";
import PasswordCodeVerificationPage from "./pages/PasswordCodeVerificationPage";
import PasswordResetPage from "./pages/PasswordResetPage";
import ProtectRoutesLayout from "./components/layout/ProtectRoutesLayout.jsx";
import {useWindowWidth} from "./hooks/useWindowWidth.js";
import SplashPage from "./pages/SplashPage.jsx";
import FilterPage from "./pages/FilterPage.jsx";
import CallPage from "./pages/CallPage.jsx";
import StatusPage from "./pages/StatusPage.jsx";
import HomeTabletSection from "./components/home/HomeTabletSection.jsx";
import AppDesktopLayout from "./components/layout/AppDesktopLayout.jsx";
import FilterSection from "./components/filter/FilterSection.jsx";
import CallSection from "./components/call/CallSection.jsx";
import StatusSection from "./components/status/StatusSection.jsx";
import HomeMobileSection from "./components/home/HomeMobileSection.jsx";
import RoomPage from "./pages/RoomPage.jsx";
import {useSelector} from "react-redux";
import NotificationPage from "./pages/NotificationPage.jsx";
import NotificationSection from "./components/notification/NotificationSection.jsx";
import GroupPage from "./pages/GroupPage.jsx";
import GroupSection from "./components/group/GroupSection.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import ProfileSection from "./components/profile/ProfileSection.jsx";
import FriendPage from "./pages/FriendPage.jsx";
import FriendSection from "./components/friend/FriendSection.jsx";
import SettingsPrivacyPage from "./pages/SettingsPrivacyPage.jsx";
import SettingsPrivacySection from "./components/settings/SettingsPrivacySection.jsx";
import HelpPage from "./pages/HelpPage.jsx";
import HelpSection from "./components/help/HelpSection.jsx";
import LanguageSection from "./components/language/LanguageSection.jsx";
import LanguagePage from "./pages/LanguagePage.jsx";
import LogoutPage from "./pages/LogoutPage.jsx";

export default function App() {
  const USER_ID = useSelector(state => state.messageUI.userId);
  const width = useWindowWidth();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" exact element={<PageLayout />}>
          {!USER_ID && <Route index element={<SplashPage />} /> }
          <Route element={<ProtectRoutesLayout />}>
            <Route path={"/logout"} element={<LogoutPage />} />
            {width < 768 ? (
              <Route>
                {USER_ID && <Route index element={<HomeMobileSection width={width}/>}/>}
                <Route path="/room/:room_id" element={<RoomPage className={"h-dvh"} />} />
                <Route path="/create-filter" element={<FilterPage />} />
                <Route path={"/create-group"} element={<GroupPage />} />
                <Route path={"/edit-profile"} element={<ProfilePage />} />
                <Route path={"/add-friends"} element={<FriendPage />} />
                <Route path="/calls" element={<CallPage />} />
                <Route path={"/status/*"} element={<StatusPage />} />
                <Route path={"/notifications"} element={<NotificationPage />} />
                <Route path={"/settings"} element={<SettingsPrivacyPage /> } />
                <Route path={"/help"} element={<HelpPage /> } />
                <Route path={"/language"} element={<LanguagePage /> } />
              </Route>
            ) : (
              <>
                {USER_ID && <Route index element={<HomeTabletSection width={width} home={true}/>}/>}
                <Route element={<AppDesktopLayout />}>
                  <Route path="/room/:room_id" element={<HomeTabletSection home={false} width={width}><RoomPage /></HomeTabletSection>} />
                  <Route path="/create-filter" element={<FilterSection />} />
                  <Route path={"/create-group"} element={<GroupSection />} />
                  <Route path="/edit-profile" element={<ProfileSection />} />
                  <Route path="/add-friends" element={<FriendSection />} />
                  <Route path="/calls" element={<CallSection />} />
                  <Route path="/status/*" element={<StatusSection />} />
                  <Route path={"/notifications"} element={<NotificationSection />} />
                  <Route path={"/settings"} element={<SettingsPrivacySection />} />
                  <Route path={"/help"} element={<HelpSection />} />
                  <Route path={"/language"} element={<LanguageSection />} />
                </Route>
              </>
            )}
          </Route>
          <Route element={<AuthLayout />}>
            <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/sign-up" element={<SignUpPage />} />
            <Route path="/forgot-password" element={<PasswordPage />} />
            <Route path="/otp-verification" element={<PasswordCodeVerificationPage />} />
            <Route path="/reset-password" element={<PasswordResetPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
