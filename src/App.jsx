import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase.js";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";

// Auth gate: only logged-in admins reach the dashboard.
export default function App() {
  const [session, setSession] = useState(undefined); // undefined = loading
  const [profile, setProfile] = useState(null);
  const [profileLoaded, setProfileLoaded] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) {
      setProfile(null);
      setProfileLoaded(false);
      return;
    }
    supabase
      .from("profiles")
      .select("*")
      .eq("id", session.user.id)
      .maybeSingle()
      .then(({ data }) => {
        setProfile(data);
        setProfileLoaded(true);
      });
  }, [session]);

  if (session === undefined) {
    return <div className="screen-center muted">Yükleniyor…</div>;
  }
  if (!session) {
    return <Login />;
  }
  if (profileLoaded && (!profile || !profile.is_admin)) {
    return (
      <div className="screen-center">
        <div className="auth-card" style={{ textAlign: "center" }}>
          <h2>Yetkiniz yok</h2>
          <p className="muted" style={{ marginTop: 8 }}>
            {session.user.email} bu panele erişim için yetkili değil.
          </p>
          <button
            className="btn"
            style={{ marginTop: 20 }}
            onClick={() => supabase.auth.signOut()}
          >
            Çıkış yap
          </button>
        </div>
      </div>
    );
  }
  return <Dashboard session={session} profile={profile} />;
}
