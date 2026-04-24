import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard,
  Settings,
  User,
  LogOut,
  Plus,
  KeyRound,
  RefreshCw,
  Link2,
  Eye,
  EyeOff,
  Trash2,
  UserPlus,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

interface DashboardProps {
  onLogout: () => void;
}

export const Dashboard = ({ onLogout }: DashboardProps) => {
  const [activeTab, setActiveTab] = useState<"archive" | "profile" | "nodes">("archive");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [apiKeys, setApiKeys] = useState<string[]>([
    "nms_live_7f3e9a2b61c4a8e2",
    "nms_team_9ad4c7e1526f03b1",
  ]);
  const [visibleKeys, setVisibleKeys] = useState<string[]>([]);
  const [selectedKey, setSelectedKey] = useState("nms_live_7f3e9a2b61c4a8e2");
  const [connectedUsers, setConnectedUsers] = useState([
    { name: "Ava (Social Lead)", key: "nms_live_7f3e9a2b61c4a8e2", connected: true },
    { name: "Noah (Security Ops)", key: "nms_team_9ad4c7e1526f03b1", connected: true },
    { name: "Liam (Brand Team)", key: null, connected: false },
    { name: "Olivia (Legal)", key: null, connected: false },
    { name: "Mason (Growth)", key: null, connected: false },
    { name: "Emma (Comms)", key: null, connected: false },
    { name: "Lucas (Content Ops)", key: null, connected: false },
    { name: "Sophia (Finance)", key: null, connected: false },
    { name: "Ethan (Engineering)", key: null, connected: false },
    { name: "Mia (Executive Office)", key: null, connected: false },
  ]);
  const [newUserName, setNewUserName] = useState("");
  const [userSearch, setUserSearch] = useState("");
  const [visibleUserCount, setVisibleUserCount] = useState(5);
  const [notifyThresholdInput, setNotifyThresholdInput] = useState("");
  const [notifyThresholds, setNotifyThresholds] = useState<number[]>([250, 500, 1000]);
  const spendingTrend = [98, 124, 136, 112, 168, 154, 192];
  const previousMonthSeries = [220, 280, 340, 410, 470, 620, 580, 650, 720, 810, 900, 1020];
  const currentMonthSeries = [140, 190, 260, 310, 420, 560, 690, 740, 820, 910, 980, 1120];

  const generateApiKey = () => {
    const random = Math.random().toString(16).slice(2, 18);
    const key = `nms_live_${random}`;
    setApiKeys((prev) => [key, ...prev]);
    setSelectedKey(key);
  };

  const deleteApiKey = (keyToDelete: string) => {
    const remaining = apiKeys.filter((k) => k !== keyToDelete);
    if (remaining.length === 0) return;
    setApiKeys(remaining);
    setVisibleKeys((prev) => prev.filter((k) => k !== keyToDelete));
    if (selectedKey === keyToDelete) setSelectedKey(remaining[0]);
    setConnectedUsers((prev) =>
      prev.map((u) =>
        u.key === keyToDelete
          ? { ...u, key: remaining[0], connected: true }
          : u,
      ),
    );
  };

  const toggleKeyVisibility = (key: string) => {
    setVisibleKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const connectUserToKey = (userName: string) => {
    setConnectedUsers((prev) =>
      prev.map((u) => {
        if (u.name !== userName) return u;
        const alreadyConnectedToSelected = u.connected && u.key === selectedKey;
        if (alreadyConnectedToSelected) {
          return { ...u, connected: false };
        }
        return { ...u, key: selectedKey, connected: true };
      }),
    );
  };

  const addUser = () => {
    const name = newUserName.trim();
    if (!name) return;
    if (connectedUsers.some((u) => u.name.toLowerCase() === name.toLowerCase())) {
      setNewUserName("");
      return;
    }
    setConnectedUsers((prev) => [...prev, { name, key: null, connected: false }]);
    setNewUserName("");
  };

  const addNotifyPoint = () => {
    const parsed = Number(notifyThresholdInput);
    if (!Number.isFinite(parsed) || parsed <= 0) return;
    if (notifyThresholds.includes(parsed)) {
      setNotifyThresholdInput("");
      return;
    }
    setNotifyThresholds((prev) => [...prev, parsed].sort((a, b) => a - b));
    setNotifyThresholdInput("");
  };

  const removeNotifyPoint = (value: number) => {
    setNotifyThresholds((prev) => prev.filter((v) => v !== value));
  };

  const maskKey = (key: string) => `${key.slice(0, 12)}••••${key.slice(-4)}`;
  const filteredUsers = connectedUsers.filter((u) =>
    u.name.toLowerCase().includes(userSearch.toLowerCase()),
  );
  const chartMax = Math.max(
    ...previousMonthSeries,
    ...currentMonthSeries,
    ...(notifyThresholds.length ? notifyThresholds : [0]),
    1200,
  );

  const buildAreaPath = (values: number[], width: number, height: number) => {
    const step = width / (values.length - 1);
    const points = values.map((v, i) => {
      const x = i * step;
      const y = height - (v / chartMax) * height;
      return `${x},${y}`;
    });
    return `M0,${height} L${points.join(" L")} L${width},${height} Z`;
  };

  const buildLinePath = (values: number[], width: number, height: number) => {
    const step = width / (values.length - 1);
    return values
      .map((v, i) => {
        const x = i * step;
        const y = height - (v / chartMax) * height;
        return `${i === 0 ? "M" : "L"}${x},${y}`;
      })
      .join(" ");
  };

  const sidebarContent = (onNavigate?: () => void) => (
    <>
      <div className="flex items-center justify-between">
        <div className="font-serif text-xl font-semibold tracking-tight text-white">Nemesis</div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="cursor-pointer rounded-md p-1.5 text-white/70 transition hover:bg-white/10 hover:text-white md:hidden"
          aria-label="Close sidebar"
        >
          <X size={16} />
        </button>
      </div>

      <nav className="flex-1 space-y-1">
        {[
          { id: "archive" as const, icon: LayoutDashboard, label: "Archive" },
          { id: "nodes" as const, icon: Settings, label: "Nodes" },
          { id: "profile" as const, icon: User, label: "Profile" },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                onNavigate?.();
              }}
              className={`cursor-pointer flex w-full items-center gap-2.5 rounded-md p-2.5 text-xs font-serif font-semibold tracking-tight transition-colors ${
                activeTab === tab.id
                  ? "border border-white/15 bg-white/5 text-white"
                  : "text-white/45 hover:text-white"
              }`}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      <button
        onClick={onLogout}
        className="cursor-pointer flex items-center gap-2.5 rounded-md p-2.5 text-xs font-serif font-semibold tracking-tight text-[#dffb7a] transition-colors hover:text-[#ecff9d]"
      >
        <LogOut size={14} />
        <span>Log out</span>
      </button>
    </>
  );

  return (
    <div className="relative flex h-screen overflow-hidden bg-black text-white">
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 25%, rgba(223,251,122,0.07), transparent 60%)",
        }}
      />

      {/* Desktop Sidebar */}
      <aside className="relative z-10 hidden h-full w-56 shrink-0 flex-col space-y-6 border-r border-white/10 bg-[#0d0d0d] p-4 md:flex">
        {sidebarContent()}
      </aside>

      {/* Mobile Sidebar (drawer) */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
              className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col space-y-6 border-r border-white/10 bg-[#0d0d0d] p-4 md:hidden"
            >
              {sidebarContent(() => setSidebarOpen(false))}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="relative z-10 flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-black/60 px-3 backdrop-blur sm:px-5">
          <div className="flex min-w-0 items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="cursor-pointer rounded-md p-1.5 text-white/70 transition hover:bg-white/10 hover:text-white md:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={18} />
            </button>
            <span className="truncate text-xs font-serif font-semibold tracking-tight text-[#dffb7a]">
              Node 01 / Home
            </span>
            <div className="hidden h-4 w-px bg-white/20 sm:block" />
            <span className="hidden text-xs font-serif text-white/55 sm:inline">
              Status: Operational
            </span>
          </div>
          <button className="cursor-pointer flex shrink-0 items-center gap-1.5 rounded-md border border-white/30 bg-white px-3 py-1.5 text-[11px] font-serif font-semibold tracking-tight text-black shadow-sm transition hover:bg-white/90 sm:px-4">
            <Plus size={14} />
            <span className="hidden sm:inline">New Asset</span>
            <span className="sm:hidden">New</span>
          </button>
        </header>

        <div className="flex-1 space-y-6 overflow-auto p-3 sm:p-5">
          <header className="space-y-2">
            <h1 className="font-serif text-2xl font-semibold leading-tight text-white md:text-3xl">
              {activeTab === "archive" && "See Nemesis in Action"}
              {activeTab === "profile" && "Profile overview"}
              {activeTab === "nodes" && "Node management"}
            </h1>
            <p className="max-w-2xl text-xs text-white/65 md:text-sm">
              {activeTab === "archive" &&
                "Scenario: A scammer tries to clone an executive's face from LinkedIn."}
              {activeTab === "profile" &&
                "Prototype profile panel showing identity settings and consent defaults for your account."}
              {activeTab === "nodes" &&
                "Prototype node panel showing network status, active relays, and integrity health."}
            </p>
          </header>

          {activeTab === "archive" && (
            <>
              <div className="grid gap-2.5 md:grid-cols-4">
                <div className="rounded-lg border border-white/10 bg-[#111111] p-3.5">
                  <div className="text-[11px] text-white/55">API spend (this month)</div>
                  <div className="mt-1 text-xl font-serif font-semibold tracking-tight text-white">$1,284.32</div>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#111111] p-3.5">
                  <div className="text-[11px] text-white/55">Estimated next invoice</div>
                  <div className="mt-1 text-xl font-serif font-semibold tracking-tight text-white">$1,542.10</div>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#111111] p-3.5">
                  <div className="text-[11px] text-white/55">Cost per 1k requests</div>
                  <div className="mt-1 text-xl font-serif font-semibold tracking-tight text-white">$0.86</div>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#111111] p-3.5">
                  <div className="text-[11px] text-white/55">Budget status</div>
                  <div className="mt-1 text-xl font-serif font-semibold tracking-tight text-[#dffb7a]">Within limit</div>
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-[#111111] p-3.5">
                <div className="mb-2 text-[11px] text-white/55">API spending trend (last 7 days)</div>
                <div className="mb-3 text-xs text-white/40">Daily usage cost in USD</div>
                <div className="grid grid-cols-7 gap-1 sm:gap-2">
                  {spendingTrend.map((value, i) => (
                    <div key={`${value}-${i}`} className="flex flex-col items-center gap-1">
                      <div className="flex h-20 w-full items-end sm:h-24">
                        <div
                          className="w-full rounded-sm bg-[#dffb7a]/75"
                          style={{ height: `${Math.max(12, (value / 192) * 100)}%` }}
                        />
                      </div>
                      <div className="text-[9px] text-white/45 sm:text-[10px]">D{i + 1}</div>
                      <div className="text-[9px] text-white/70 sm:text-[10px]">${value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-2.5 md:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg border border-white/10 bg-[#111111] p-4"
                >
                  <div className="mb-2 text-[11px] text-[#dffb7a]">Original Image</div>
                  <div className="mb-2 h-52 overflow-hidden rounded-md border border-white/15 bg-black/40">
                    <img src="/demo-original.png" alt="Original executive headshot" className="h-full w-full object-cover" />
                  </div>
                  <p className="text-xs text-white/75">Public LinkedIn photo - Scammer downloads this.</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                  className="rounded-lg border border-white/10 bg-[#111111] p-4"
                >
                  <div className="mb-2 text-[11px] text-[#dffb7a]">Cloaked Image</div>
                  <div className="mb-2 h-52 overflow-hidden rounded-md border border-white/15 bg-black/40">
                    <img src="/demo-original.png" alt="Cloaked executive headshot" className="h-full w-full object-cover" />
                  </div>
                  <p className="text-xs text-white/75">
                    Nemesis cloaked this photo with invisible noise. Human sees normal. AI sees garbage.
                  </p>
                </motion.div>
              </div>

              <div className="grid gap-2.5 md:grid-cols-3">
                {[
                  { label: "Images blocked", value: "1,284", series: [35, 48, 62, 55, 72, 88, 95] },
                  { label: "Voice minutes protected", value: "32 min", series: [20, 24, 31, 30, 44, 52, 61] },
                  { label: "Alerts triggered", value: "47", series: [4, 6, 5, 8, 9, 7, 10] },
                ].map((metric) => (
                  <div key={metric.label} className="rounded-lg border border-white/10 bg-[#111111] p-3.5">
                    <div className="text-[11px] text-white/55">{metric.label}</div>
                    <div className="mt-1 text-xl font-serif font-semibold tracking-tight text-white">{metric.value}</div>
                    <div className="mt-2.5 flex h-10 items-end gap-1">
                      {metric.series.map((h, i) => (
                        <div
                          key={`${metric.label}-${i}`}
                          className="flex-1 rounded-sm bg-white/20"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                    <div className="mt-2 text-[10px] text-[#dffb7a]">last 7 days trend</div>
                  </div>
                ))}
              </div>

              <div className="rounded-lg border border-white/10 bg-[#111111] p-4">
                <div className="mb-3 text-[11px] text-[#dffb7a]">Visual Layout (Side by side)</div>
                <div className="grid gap-2.5 md:grid-cols-2">
                  <div className="rounded-md border border-white/10 bg-black/35 p-3">
                    <div className="mb-2 text-xs font-serif font-semibold text-white">Before (Unprotected)</div>
                    <ul className="space-y-1 text-xs text-white/70">
                      <li>Executive photo</li>
                      <li>Scammer downloads</li>
                      <li className="text-emerald-300">Clone succeeds</li>
                      <li>No alert</li>
                    </ul>
                  </div>
                  <div className="rounded-md border border-white/10 bg-black/35 p-3">
                    <div className="mb-2 text-xs font-serif font-semibold text-white">After (Nemesis)</div>
                    <ul className="space-y-1 text-xs text-white/70">
                      <li>Same photo (visually identical)</li>
                      <li>Scammer downloads</li>
                      <li className="text-red-300">Clone fails</li>
                      <li>Instant alert + takedown</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-3 rounded-md border border-white/10 bg-black/40 px-3 py-2.5 text-xs text-white/85">
                  Nemesis cloaks image and it is invisible to human eye but prevents ML models from training on your data.
                </div>
              </div>
            </>
          )}

          {activeTab === "profile" && (
            <div className="grid gap-2.5 md:grid-cols-2">
              <div className="rounded-lg border border-white/10 bg-[#111111] p-4">
                <div className="mb-3 text-xs text-[#dffb7a]">Identity</div>
                <div className="space-y-1.5 text-xs text-white/80">
                  <p>Name: Demo User</p>
                  <p>Email: demo@nemesis.io</p>
                  <p>Plan: Prototype</p>
                </div>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#111111] p-4">
                <div className="mb-3 text-xs text-[#dffb7a]">Consent Defaults</div>
                <div className="space-y-1.5 text-xs text-white/80">
                  <p>Text cloaking: enabled</p>
                  <p>Image cloaking: enabled</p>
                  <p>Audio cloaking: enabled</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "nodes" && (
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-3 rounded-lg border border-white/10 bg-[#111111] p-4">
                <div className="flex items-center gap-2 text-xs text-[#dffb7a]">
                  <KeyRound size={14} />
                  API key management
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={generateApiKey}
                    className="cursor-pointer rounded-md border border-white/30 bg-white px-3 py-2 text-[11px] text-black transition hover:bg-white/90"
                  >
                    <span className="inline-flex items-center gap-1">
                      <RefreshCw size={12} />
                      Generate
                    </span>
                  </button>
                </div>

                <div className="space-y-2">
                  {apiKeys.map((key) => (
                    <div
                      key={key}
                      className={`flex items-center gap-2 rounded-md border px-2 py-2 text-xs transition ${
                        selectedKey === key
                          ? "border-[#dffb7a]/40 bg-[#dffb7a]/10 text-white"
                          : "border-white/10 bg-black/30 text-white/70"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedKey(key)}
                        className="flex-1 cursor-pointer text-left"
                      >
                        {visibleKeys.includes(key) ? key : maskKey(key)}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleKeyVisibility(key)}
                        className="cursor-pointer rounded border border-white/20 p-1 text-white/70 hover:text-white"
                        aria-label={visibleKeys.includes(key) ? "Hide key" : "Show key"}
                      >
                        {visibleKeys.includes(key) ? <EyeOff size={12} /> : <Eye size={12} />}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteApiKey(key)}
                        disabled={apiKeys.length === 1}
                        className="cursor-pointer rounded border border-white/20 p-1 text-white/70 transition hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-40"
                        aria-label="Delete key"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 rounded-lg border border-white/10 bg-[#111111] p-4">
                <div className="flex items-center gap-2 text-xs text-[#dffb7a]">
                  <Link2 size={14} />
                  Connect users to API key
                </div>
                <p className="text-[11px] text-white/55">
                  Users are connected to this key for access. The raw key is never shared in full.
                </p>
                <div className="rounded-md border border-white/10 bg-black/30 px-3 py-2">
                  <input
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search user to connect"
                    className="w-full bg-transparent text-xs text-white outline-none placeholder:text-white/35"
                  />
                </div>
                <div className="max-h-56 space-y-2 overflow-auto pr-1">
                  {filteredUsers.slice(0, 2).map((user) => (
                    <div key={user.name} className="flex items-center justify-between rounded-md border border-white/10 bg-black/30 px-3 py-2">
                      <div>
                        <div className="text-xs text-white">{user.name}</div>
                        <div className="text-[11px] text-white/45">
                          {user.key ? maskKey(user.key) : "No key assigned"}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => connectUserToKey(user.name)}
                        className={`cursor-pointer rounded-md border px-2.5 py-1.5 text-[11px] transition ${
                          user.connected && user.key === selectedKey
                            ? "border-green-500/40 bg-green-500/10 text-green-300 hover:bg-green-500/15"
                            : "border-white/20 bg-black text-white hover:bg-white/5"
                        }`}
                      >
                        {user.connected && user.key === selectedKey ? "Connected" : "Connect"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 rounded-lg border border-white/10 bg-[#111111] p-4 md:col-span-2">
                <div className="text-xs text-[#dffb7a]">List of all users</div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    value={newUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                    placeholder="Add user to workspace"
                    className="w-full rounded-md border border-white/15 bg-black/40 px-3 py-2 text-xs text-white outline-none placeholder:text-white/35"
                  />
                  <button
                    type="button"
                    onClick={addUser}
                    className="cursor-pointer shrink-0 rounded-md border border-white/30 bg-black px-3 py-2 text-[11px] text-white transition hover:bg-white/5"
                  >
                    <span className="inline-flex items-center gap-1">
                      <UserPlus size={12} />
                      Add
                    </span>
                  </button>
                </div>
                {connectedUsers.slice(0, visibleUserCount).map((user) => (
                  <div key={`all-${user.name}`} className="flex items-center justify-between rounded-lg border border-white/10 bg-black/30 p-3">
                    <div>
                      <div className="text-xs font-serif text-white">{user.name}</div>
                      <div className="text-[11px] text-white/50">
                        {user.key ? maskKey(user.key) : "No key connected"}
                      </div>
                    </div>
                    <div
                      className={`text-[11px] ${
                        user.connected ? "text-green-300" : "text-white/45"
                      }`}
                    >
                      {user.connected ? "Connected" : "Disconnected"}
                    </div>
                  </div>
                ))}
                {visibleUserCount < connectedUsers.length && (
                  <button
                    type="button"
                    onClick={() => setVisibleUserCount((c) => Math.min(c + 5, connectedUsers.length))}
                    className="cursor-pointer rounded-md border border-white/20 bg-black px-3 py-2 text-[11px] text-white transition hover:bg-white/5"
                  >
                    Load more
                  </button>
                )}
              </div>

              <div className="space-y-2.5 rounded-lg border border-white/10 bg-[#111111] p-4 md:col-span-2">
                <div className="text-xs text-[#dffb7a]">Spending notify points</div>
                <p className="text-[11px] text-white/50">
                  Get alerted when monthly API spending crosses these values.
                </p>
                <div className="relative rounded-md border border-white/10 bg-black/30 p-3">
                  <div className="mb-2 flex items-center justify-between text-[10px] text-white/45">
                    <span>Previous month spending (USD)</span>
                    <span className="text-white/35">Layered area view</span>
                  </div>
                  <div className="relative h-44">
                    {/* Threshold walls */}
                    {notifyThresholds.map((threshold) => {
                      const top = `${100 - (Math.min(threshold, chartMax) / chartMax) * 100}%`;
                      return (
                        <div
                          key={`threshold-${threshold}`}
                          className="absolute left-0 right-0 border-t border-dashed border-red-400/80"
                          style={{ top }}
                        >
                          <span className="absolute right-0 -top-2 bg-black px-1 text-[10px] text-red-300">
                            ${threshold}
                          </span>
                        </div>
                      );
                    })}

                    {/* Layered spend areas */}
                    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 220" preserveAspectRatio="none">
                      <path
                        d={buildAreaPath(previousMonthSeries, 600, 220)}
                        fill="rgba(173, 223, 232, 0.45)"
                      />
                      <path
                        d={buildAreaPath(currentMonthSeries, 600, 220)}
                        fill="rgba(91, 176, 196, 0.55)"
                      />
                      <path
                        d={buildLinePath(previousMonthSeries, 600, 220)}
                        fill="none"
                        stroke="rgba(30, 64, 175, 0.75)"
                        strokeWidth="2.2"
                      />
                      <path
                        d={buildLinePath(currentMonthSeries, 600, 220)}
                        fill="none"
                        stroke="rgba(59, 130, 246, 0.9)"
                        strokeWidth="1.8"
                      />
                    </svg>
                    <div className="absolute bottom-0 left-0 right-0 flex justify-between px-1 text-[9px] text-white/35">
                      <span>W1</span>
                      <span>W2</span>
                      <span>W3</span>
                      <span>W4</span>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-4 text-[10px] text-white/50">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[rgba(30,64,175,0.75)]" />
                      Previous month
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[rgba(59,130,246,0.9)]" />
                      Current month
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    value={notifyThresholdInput}
                    onChange={(e) => setNotifyThresholdInput(e.target.value)}
                    placeholder="Set amount in USD (e.g. 750)"
                    className="w-full rounded-md border border-white/15 bg-black/40 px-3 py-2 text-xs text-white outline-none placeholder:text-white/35"
                  />
                  <button
                    type="button"
                    onClick={addNotifyPoint}
                    className="cursor-pointer shrink-0 rounded-md border border-white/30 bg-black px-3 py-2 text-[11px] text-white transition hover:bg-white/5"
                  >
                    Add point
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {notifyThresholds.map((threshold) => (
                    <button
                      key={threshold}
                      type="button"
                      onClick={() => removeNotifyPoint(threshold)}
                      className="cursor-pointer rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[11px] text-white/80 transition hover:border-red-400/40 hover:text-red-300"
                      title="Remove notify point"
                    >
                      ${threshold}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <footer className="flex h-10 shrink-0 items-center justify-between border-t border-white/10 px-3 text-[10px] text-white/35 sm:px-5 sm:text-[11px]">
          <span className="truncate">Project Nemesis © 2026</span>
          <div className="flex gap-3 sm:gap-8">
            <span className="hidden sm:inline">Terminal: Operational</span>
            <span>Uplink: Active</span>
          </div>
        </footer>
      </main>
    </div>
  );
};
