import { useState } from "react";
import { supabase } from "../lib/supabase.js";
import logo from "../logo.png";
import Overview from "./Overview.jsx";
import Activity from "./Activity.jsx";
import Subscribers from "./Subscribers.jsx";
import Members from "./Members.jsx";
import Campaigns from "./Campaigns.jsx";
import Contacts from "./Contacts.jsx";

const NAV = [
  { id: "overview", label: "Genel Bakış" },
  { id: "activity", label: "Aktivite" },
  { id: "contacts", label: "Pazarlama Listesi" },
  { id: "subscribers", label: "Aboneler" },
  { id: "members", label: "Üyeler" },
  { id: "campaigns", label: "Kampanyalar" },
];

function Placeholder({ title }) {
  return (
    <div className="page">
      <h1>{title}</h1>
      <p className="muted" style={{ marginTop: 10 }}>Bu bölüm yakında eklenecek.</p>
    </div>
  );
}

export default function Dashboard({ session, profile }) {
  const [tab, setTab] = useState("overview");

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="side-brand">
          <img src={logo} alt="" />
          <span>studio <b>HATCH</b></span>
        </div>
        <nav className="side-nav">
          {NAV.map((n) => (
            <button
              key={n.id}
              className={tab === n.id ? "on" : ""}
              onClick={() => setTab(n.id)}
            >
              {n.label}
            </button>
          ))}
        </nav>
        <div className="side-foot">
          <p className="side-user">{profile?.name || session.user.email}</p>
          <button className="btn-text" onClick={() => supabase.auth.signOut()}>
            Çıkış yap
          </button>
        </div>
      </aside>

      <main className="content">
        {tab === "overview" && <Overview />}
        {tab === "activity" && <Activity />}
        {tab === "contacts" && <Contacts />}
        {tab === "subscribers" && <Subscribers />}
        {tab === "members" && <Members />}
        {tab === "campaigns" && <Campaigns />}
      </main>
    </div>
  );
}
