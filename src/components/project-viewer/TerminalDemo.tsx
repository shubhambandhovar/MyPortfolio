import { useEffect, useState, type FormEvent } from 'react';

type MemberCategory = 'New Member' | 'Coach' | 'Staff';

type DemoMember = {
  id: number;
  name: string;
  category: MemberCategory;
  phone: string;
  plan: string;
  joinedDate: string;
};

const STORAGE_KEY = 'shubham-fitness-demo-v1';

const INITIAL_DEMO_RECORDS: DemoMember[] = [
  { id: 101, name: 'Arjun Verma (Demo)', category: 'New Member', phone: '555-0101', plan: 'Quarterly Strength', joinedDate: '2026-01-10' },
  { id: 102, name: 'Meera Nair (Demo)', category: 'Coach', phone: '555-0102', plan: 'Mobility & Conditioning', joinedDate: '2025-11-18' },
  { id: 103, name: 'Kabir Joshi (Demo)', category: 'New Member', phone: '555-0103', plan: 'Annual Wellness', joinedDate: '2026-02-02' },
  { id: 104, name: 'Sanya Kapoor (Demo)', category: 'Staff', phone: '555-0104', plan: 'Front Desk Operations', joinedDate: '2025-09-14' },
];

type ScreenMode = 'menu' | 'add' | 'remove' | 'search' | 'view' | 'edit';

export default function TerminalDemo() {
  const [records, setRecords] = useState<DemoMember[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch {
      // Ignore storage failures
    }
    return INITIAL_DEMO_RECORDS;
  });

  const [screen, setScreen] = useState<ScreenMode>('menu');
  const [statusLine, setStatusLine] = useState<string>(
    'Terminal Simulation Ready · Fictional demonstration records only (localStorage).'
  );

  // Form states for simulated menu flows
  const [newId, setNewId] = useState('105');
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<MemberCategory>('New Member');
  const [newPlan, setNewPlan] = useState('Monthly Cardio');

  const [searchQuery, setSearchQuery] = useState('');
  const [removeId, setRemoveId] = useState('');
  const [editId, setEditId] = useState('101');
  const [editName, setEditName] = useState('');
  const [editPlan, setEditPlan] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // Ignore storage quota issues
    }
  }, [records]);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    const id = Number.parseInt(newId, 10);
    if (Number.isNaN(id) || id <= 0) {
      setStatusLine('Error: Member ID must be a positive integer.');
      return;
    }
    if (records.some((r) => r.id === id)) {
      setStatusLine(`Error: Record ID ${id} already exists in demo store.`);
      return;
    }
    if (!newName.trim()) {
      setStatusLine('Error: Member name cannot be blank.');
      return;
    }
    const created: DemoMember = {
      id,
      name: newName.trim(),
      category: newCategory,
      phone: `555-0${id}`,
      plan: newPlan.trim() || 'Standard Plan',
      joinedDate: new Date().toISOString().slice(0, 10),
    };
    setRecords((prev) => [...prev, created]);
    setNewId(String(id + 1));
    setNewName('');
    setStatusLine(`Added fictional record #${created.id} (${created.name} · ${created.category}).`);
    setScreen('view');
  };

  const handleRemove = (targetId: number) => {
    if (!records.some((r) => r.id === targetId)) {
      setStatusLine(`Error: Record ID ${targetId} not found.`);
      return;
    }
    setRecords((prev) => prev.filter((r) => r.id !== targetId));
    setRemoveId('');
    setStatusLine(`Removed record #${targetId} from local browser storage.`);
  };

  const handleEdit = (e: FormEvent) => {
    e.preventDefault();
    const id = Number.parseInt(editId, 10);
    const idx = records.findIndex((r) => r.id === id);
    if (idx === -1) {
      setStatusLine(`Error: Record ID ${id} not found.`);
      return;
    }
    setRecords((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              name: editName.trim() || r.name,
              plan: editPlan.trim() || r.plan,
            }
          : r
      )
    );
    setEditName('');
    setEditPlan('');
    setStatusLine(`Updated record #${id} cleanly.`);
    setScreen('view');
  };

  const resetDemo = () => {
    setRecords(INITIAL_DEMO_RECORDS);
    setScreen('menu');
    setStatusLine('Demo database restored to initial 4 fictional sample records.');
  };

  const searchMatches = records.filter((r) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return String(r.id).includes(q) || r.name.toLowerCase().includes(q) || r.category.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-400/25 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-100">
        <span>
          Browser Terminal Simulation adapting C console operations (`stf.dat` replaced with browser `localStorage` &amp; fictional data). Not the compiled Windows `.exe`.
        </span>
        <button
          type="button"
          onClick={resetDemo}
          className="focus-ring rounded-md border border-amber-300/40 bg-black/40 px-3 py-1 text-[11px] font-bold text-amber-100 hover:bg-black/70"
        >
          ↺ Reset Demo Records
        </button>
      </div>

      {/* Simulated Console Window */}
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#060908] font-mono text-xs text-emerald-300 shadow-2xl">
        {/* Console Title Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-500/20 bg-[#0b120e] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 font-bold text-bone">FITNESS MANAGEMENT SYSTEM · TERMINAL ADAPTATION</span>
          </div>
          {screen !== 'menu' && (
            <button
              type="button"
              onClick={() => setScreen('menu')}
              className="rounded border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/20"
            >
              [0] Back to Main Menu
            </button>
          )}
        </div>

        {/* Interactive Console Body */}
        <div className="space-y-4 p-5">
          <p className="rounded border border-emerald-500/25 bg-emerald-500/5 px-3 py-2 text-[11px] text-emerald-200">
            STATUS &gt; {statusLine}
          </p>

          {screen === 'menu' && (
            <div className="space-y-4">
              <pre className="text-emerald-300">
{`================================================
        GYM / FITNESS RECORD MAIN MENU
================================================`}
              </pre>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { key: '1', id: 'add' as const, label: '[1] Add Members' },
                  { key: '2', id: 'remove' as const, label: '[2] Remove Members' },
                  { key: '3', id: 'search' as const, label: '[3] Search Records' },
                  { key: '4', id: 'view' as const, label: '[4] View Member List' },
                  { key: '5', id: 'edit' as const, label: '[5] Edit Member Records' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setScreen(opt.id)}
                    className="focus-ring rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-left font-bold text-emerald-200 transition hover:border-emerald-300 hover:bg-emerald-500/20"
                  >
                    {opt.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetDemo}
                  className="focus-ring rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-left font-bold text-bone transition hover:bg-white/10"
                >
                  [6] Restore Demo Records
                </button>
              </div>
            </div>
          )}

          {screen === 'add' && (
            <form onSubmit={handleAdd} className="space-y-3 rounded-xl border border-emerald-500/20 bg-black/40 p-4">
              <p className="font-bold text-bone">[1] ADD FICTIONAL MEMBER RECORD</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[11px] text-mist">Member ID</span>
                  <input
                    type="number"
                    value={newId}
                    onChange={(e) => setNewId(e.target.value)}
                    className="mt-1 w-full rounded border border-emerald-500/30 bg-[#050806] px-3 py-1.5 text-bone"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] text-mist">Category</span>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as MemberCategory)}
                    className="mt-1 w-full rounded border border-emerald-500/30 bg-[#050806] px-3 py-1.5 text-bone"
                  >
                    <option value="New Member">New Member</option>
                    <option value="Coach">Coach</option>
                    <option value="Staff">Staff</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-[11px] text-mist">Fictional Name</span>
                  <input
                    type="text"
                    value={newName}
                    placeholder="e.g. Demo Member"
                    onChange={(e) => setNewName(e.target.value)}
                    className="mt-1 w-full rounded border border-emerald-500/30 bg-[#050806] px-3 py-1.5 text-bone"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] text-mist">Membership Plan / Role</span>
                  <input
                    type="text"
                    value={newPlan}
                    onChange={(e) => setNewPlan(e.target.value)}
                    className="mt-1 w-full rounded border border-emerald-500/30 bg-[#050806] px-3 py-1.5 text-bone"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="rounded bg-emerald-500 px-4 py-2 font-bold text-black hover:bg-emerald-400"
              >
                Save Record
              </button>
            </form>
          )}

          {screen === 'remove' && (
            <div className="space-y-3 rounded-xl border border-emerald-500/20 bg-black/40 p-4">
              <p className="font-bold text-bone">[2] REMOVE MEMBER RECORD</p>
              <div className="flex flex-wrap gap-2">
                <input
                  type="number"
                  value={removeId}
                  onChange={(e) => setRemoveId(e.target.value)}
                  placeholder="Enter ID to delete..."
                  className="rounded border border-emerald-500/30 bg-[#050806] px-3 py-1.5 text-bone"
                />
                <button
                  type="button"
                  onClick={() => handleRemove(Number.parseInt(removeId, 10))}
                  className="rounded bg-crimson px-4 py-1.5 font-bold text-white"
                >
                  Delete by ID
                </button>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {records.map((r) => (
                  <div key={r.id} className="flex items-center justify-between rounded border border-white/10 px-3 py-2">
                    <span className="text-bone">#{r.id} · {r.name}</span>
                    <button
                      type="button"
                      onClick={() => handleRemove(r.id)}
                      className="text-rose-300 underline"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {screen === 'search' && (
            <div className="space-y-3 rounded-xl border border-emerald-500/20 bg-black/40 p-4">
              <p className="font-bold text-bone">[3] SEARCH RECORDS</p>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by ID, name, or category..."
                className="w-full rounded border border-emerald-500/30 bg-[#050806] px-3 py-2 text-bone"
              />
              <RecordTable records={searchMatches} />
            </div>
          )}

          {screen === 'view' && (
            <div className="space-y-3 rounded-xl border border-emerald-500/20 bg-black/40 p-4">
              <p className="font-bold text-bone">[4] ALL STORED DEMO RECORDS ({records.length})</p>
              <RecordTable records={records} />
            </div>
          )}

          {screen === 'edit' && (
            <form onSubmit={handleEdit} className="space-y-3 rounded-xl border border-emerald-500/20 bg-black/40 p-4">
              <p className="font-bold text-bone">[5] EDIT MEMBER RECORD</p>
              <div className="grid gap-3 sm:grid-cols-3">
                <label className="block">
                  <span className="text-[11px] text-mist">Select ID</span>
                  <select
                    value={editId}
                    onChange={(e) => setEditId(e.target.value)}
                    className="mt-1 w-full rounded border border-emerald-500/30 bg-[#050806] px-3 py-1.5 text-bone"
                  >
                    {records.map((r) => (
                      <option key={r.id} value={r.id}>
                        #{r.id} - {r.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-[11px] text-mist">New Name (optional)</span>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Leave blank to keep"
                    className="mt-1 w-full rounded border border-emerald-500/30 bg-[#050806] px-3 py-1.5 text-bone"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] text-mist">New Plan (optional)</span>
                  <input
                    type="text"
                    value={editPlan}
                    onChange={(e) => setEditPlan(e.target.value)}
                    placeholder="Leave blank to keep"
                    className="mt-1 w-full rounded border border-emerald-500/30 bg-[#050806] px-3 py-1.5 text-bone"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="rounded bg-emerald-500 px-4 py-2 font-bold text-black hover:bg-emerald-400"
              >
                Update Record
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function RecordTable({ records }: { records: DemoMember[] }) {
  if (!records.length) return <p className="text-mist">No matching records found.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-emerald-500/20 text-emerald-300">
            <th className="py-2 pr-3">ID</th>
            <th className="py-2 pr-3">Name</th>
            <th className="py-2 pr-3">Category</th>
            <th className="py-2 pr-3">Plan / Role</th>
            <th className="py-2 pr-3">Demo Phone</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id} className="border-b border-white/5 text-bone/90">
              <td className="py-2 pr-3 font-bold">#{r.id}</td>
              <td className="py-2 pr-3">{r.name}</td>
              <td className="py-2 pr-3">{r.category}</td>
              <td className="py-2 pr-3">{r.plan}</td>
              <td className="py-2 pr-3">{r.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
