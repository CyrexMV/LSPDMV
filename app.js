/* ==========================================================================
   LSPD Mitarbeiterliste - Application Logic & Persistence
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'lspd_mitarbeiterliste_v2';

  /* ------------------------------------------------------------------------
     Default Schema: Official LSPD Ranks, Main Groups, 8 Departments & Empty Roster
     ------------------------------------------------------------------------ */
  function createDefaultState() {
    const categories = [
      { id: 'leaderschaft',    name: 'Leaderschaft',        bg: '#b80000', fg: '#ffffff', widthClass: 'wide-1' },
      { id: 'department_lead', name: 'Department Lead',     bg: '#5b3e96', fg: '#ffffff', widthClass: 'wide-dl' },
      { id: 'high_command',    name: 'High Command',        bg: '#0b5394', fg: '#ffffff', widthClass: 'wide-2' },
      { id: 'command',         name: 'Command',             bg: '#e69138', fg: '#111111', widthClass: 'wide-2' },
      { id: 'officer_plus',    name: 'Officer und weitere', bg: '#274e13', fg: '#ffffff', widthClass: 'wide-2 gap-left' }
    ];

    const statDepts = [
      { id: 'HR',   name: 'HR',   fullName: 'Human Resources',             bg: '#cc0000', fg: '#ffffff', widthClass: 'wide-1' },
      { id: 'IAD',  name: 'IAD',  fullName: 'Internal Affairs Division',   bg: '#8e7cc3', fg: '#ffffff', widthClass: 'wide-dl' },
      { id: 'SWAT', name: 'SWAT', fullName: 'Special Weapons and Tactics', bg: '#2ca05a', fg: '#ffffff', widthClass: 'wide-2' },
      { id: 'TF',   name: 'TF',   fullName: 'Task Force',                  bg: '#1c4587', fg: '#ffffff', widthClass: 'wide-2' },
      { id: 'PA',   name: 'PA',   fullName: 'Police Academy',              bg: '#3c78d8', fg: '#ffffff', widthClass: 'half-2 gap-left' },
      { id: 'APU',  name: 'APU',  fullName: 'Air Patrol Unit',             bg: '#5bc0de', fg: '#111111', widthClass: 'half-2' },
      { id: 'PR',   name: 'PR',   fullName: 'Public Relations',            bg: '#46bdc6', fg: '#ffffff', widthClass: 'half-1 gap-left' },
      { id: 'TOW',  name: 'TOW',  fullName: 'TOW Department',              bg: '#6aa84f', fg: '#ffffff', widthClass: 'half-1' }
    ];

    const badges = [
      // Leaderschaft
      { name: 'LSPD Leader',      bg: '#bf9000', fg: '#ffffff', statGroup: '' },

      // Curators (Department Lead)
      { name: 'Curator of HR',    bg: '#990000', fg: '#ffffff', statGroup: '' },
      { name: 'Curator of IAD',   bg: '#990000', fg: '#ffffff', statGroup: '' },
      { name: 'Curator of SWAT',  bg: '#990000', fg: '#ffffff', statGroup: '' },
      { name: 'Curator of TF',    bg: '#990000', fg: '#ffffff', statGroup: '' },
      { name: 'Curator of PA',    bg: '#990000', fg: '#ffffff', statGroup: '' },
      { name: 'Curator of APU',   bg: '#990000', fg: '#ffffff', statGroup: '' },
      { name: 'Curator of PR',    bg: '#990000', fg: '#ffffff', statGroup: '' },
      { name: 'Curator of TOW',   bg: '#990000', fg: '#ffffff', statGroup: '' },

      // SWAT – Special Weapons and Tactics
      { name: 'SWAT',             bg: '#2ca05a', fg: '#ffffff', statGroup: 'SWAT' },
      { name: 'SWAT-Leitung',     bg: '#1f7a43', fg: '#ffffff', statGroup: 'SWAT' },
      { name: 'SWAT-Vizeleitung', bg: '#93c47d', fg: '#111111', statGroup: 'SWAT' },

      // PR – Public Relations
      { name: 'PR',               bg: '#46bdc6', fg: '#ffffff', statGroup: 'PR' },
      { name: 'PR-Leitung',       bg: '#2a929a', fg: '#ffffff', statGroup: 'PR' },
      { name: 'PR-Vizeleitung',   bg: '#8ed8de', fg: '#111111', statGroup: 'PR' },

      // TOW – TOW Department
      { name: 'TOW',              bg: '#6aa84f', fg: '#ffffff', statGroup: 'TOW' },
      { name: 'TOW-Leitung',      bg: '#4e8238', fg: '#ffffff', statGroup: 'TOW' },
      { name: 'TOW-Vizeleitung',  bg: '#a8d08d', fg: '#111111', statGroup: 'TOW' },

      // TF – Task Force
      { name: 'TF',               bg: '#1c4587', fg: '#ffffff', statGroup: 'TF' },
      { name: 'TF-Leitung',       bg: '#122f5e', fg: '#ffffff', statGroup: 'TF' },
      { name: 'TF-Vizeleitung',   bg: '#6d9eeb', fg: '#111111', statGroup: 'TF' },

      // PA – Police Academy
      { name: 'PA',               bg: '#3c78d8', fg: '#ffffff', statGroup: 'PA' },
      { name: 'PA-Leitung',       bg: '#2458ab', fg: '#ffffff', statGroup: 'PA' },
      { name: 'PA-Vizeleitung',   bg: '#8ab4f8', fg: '#111111', statGroup: 'PA' },

      // APU – Air Patrol Unit
      { name: 'APU',              bg: '#5bc0de', fg: '#111111', statGroup: 'APU' },
      { name: 'APU-Leitung',      bg: '#2b94b3', fg: '#ffffff', statGroup: 'APU' },
      { name: 'APU-Vizeleitung',  bg: '#a6e1f2', fg: '#111111', statGroup: 'APU' },

      // HR – Human Resources
      { name: 'HR',               bg: '#cc0000', fg: '#ffffff', statGroup: 'HR' },
      { name: 'HR-Leitung',       bg: '#990000', fg: '#ffffff', statGroup: 'HR' },
      { name: 'HR-Vizeleitung',   bg: '#ea9999', fg: '#111111', statGroup: 'HR' },

      // IAD – Internal Affairs Division
      { name: 'IAD',              bg: '#8e7cc3', fg: '#ffffff', statGroup: 'IAD' },
      { name: 'IAD-Leitung',      bg: '#674ea7', fg: '#ffffff', statGroup: 'IAD' },
      { name: 'IAD-Vizeleitung',  bg: '#b4a7d6', fg: '#111111', statGroup: 'IAD' }
    ];

    const ranks = [
      // Leaderschaft (30 - 28)
      { order: 30, label: '30. Chief of Police',            categoryId: 'leaderschaft' },
      { order: 29, label: '29. Vice Chief of Police',       categoryId: 'leaderschaft' },
      { order: 28, label: '28. Assistant Chief of Police',  categoryId: 'leaderschaft' },

      // Department Lead (27 - 25)
      { order: 27, label: '27. Curator of Department',      categoryId: 'department_lead' },
      { order: 26, label: '26. Chief of Department',        categoryId: 'department_lead' },
      { order: 25, label: '25. Deputy Chief of Department', categoryId: 'department_lead' },

      // High Command (24 - 20)
      { order: 24, label: '24. Police Lieutenant',          categoryId: 'high_command' },
      { order: 23, label: '23. Police Commander',           categoryId: 'high_command' },
      { order: 22, label: '22. Police Captain',             categoryId: 'high_command' },
      { order: 21, label: '21. Personalmanager HR',         categoryId: 'high_command' },
      { order: 20, label: '20. Inspector',                  categoryId: 'high_command' },

      // Command (19 - 11)
      { order: 19, label: '19. TOW Captain',                categoryId: 'command' },
      { order: 18, label: '18. Patrol Supervisor',          categoryId: 'command' },
      { order: 17, label: '17. Detective II',               categoryId: 'command' },
      { order: 16, label: '16. Detective I',                categoryId: 'command' },
      { order: 15, label: '15. Senior Sergeant',            categoryId: 'command' },
      { order: 14, label: '14. Sergeant',                   categoryId: 'command' },
      { order: 13, label: '13. Traffic Sergeant',           categoryId: 'command' },
      { order: 12, label: '12. Senior Corporal',            categoryId: 'command' },
      { order: 11, label: '11. Corporal',                   categoryId: 'command' },

      // Officer und weitere (10 - 01)
      { order: 10, label: '10. Supervising Officer',        categoryId: 'officer_plus' },
      { order: 9,  label: '09. Traffic Officer',            categoryId: 'officer_plus' },
      { order: 8,  label: '08. Officer First Class',        categoryId: 'officer_plus' },
      { order: 7,  label: '07. Senior Officer',             categoryId: 'officer_plus' },
      { order: 6,  label: '06. Officer II',                 categoryId: 'officer_plus' },
      { order: 5,  label: '05. Officer I',                  categoryId: 'officer_plus' },
      { order: 4,  label: '04. Rookie',                     categoryId: 'officer_plus' },
      { order: 3,  label: '03. Traffic Rookie',             categoryId: 'officer_plus' },
      { order: 2,  label: '02. Urlaub / Suspendiert',       categoryId: 'officer_plus' },
      { order: 1,  label: '01. Visitor',                    categoryId: 'officer_plus' }
    ];

    const modules = [
      { id: 'GA',    short: 'GA',     desc: 'Grundausbildung' },
      { id: 'SRS',   short: 'SRS',    desc: 'Staatsrechtschulung' },
      { id: 'IMS',   short: 'IMS',    desc: 'Instandhaltung / IMS' },
      { id: 'SG',    short: 'SG',     desc: 'Sondergenehmigung / SG' },
      { id: 'EHK',   short: 'EHK',    desc: 'Erste-Hilfe-Kurs' },
      { id: 'TR',    short: 'TR',     desc: 'Taktisches Training' },
      { id: 'KS',    short: 'KS',     desc: 'Kommunikationsschulung / KS' },
      { id: 'OK',    short: 'OK',     desc: 'Ortskundeschulung' },
      { id: 'FTS',   short: 'FTS',    desc: 'Fahrsicherheitstraining' },
      { id: 'FTP',   short: 'FTP',    desc: 'Field Training Program' },
      { id: 'JP',    short: 'JP',     desc: 'Justizpraktikum / JP' },
      { id: 'ZE',    short: 'ZE',     desc: 'Zivileinsatz' },
      { id: 'ELVHF', short: 'EL/VHF', desc: 'Einsatzleitung / Verhandlungsführung' },
      { id: 'AKS',   short: 'AKS',    desc: 'Aktenkundeschulung' }
    ];

    // Start completely empty as requested
    const employees = [];
    const dnSlots = {}; // { "1": { id: "102030", name: "Max Mustermann", manualName: false }, ... }
    const archivedEmployees = []; // Historical archive of removed employees

    return {
      settings: {
        title: 'LSPD',
        subtitle: 'Mitarbeiterliste',
        mausText: 'Mausparkplatz',
        customLogoDataUrl: ''
      },
      categories,
      statDepts,
      badges,
      ranks,
      modules,
      employees,
      dnSlots,
      archivedEmployees
    };
  }

  /* ------------------------------------------------------------------------
     State Management
     ------------------------------------------------------------------------ */
  const MAX_DN = 420;
  const DN_BLOCK_SIZE = 30;
  const LOCAL_USERS_KEY = 'lspd_local_users_v1';
  const LOCAL_SESSION_KEY = 'lspd_local_session_v1';
  const CLOUD_CFG_STORAGE_KEY = 'lspd_cloud_cfg_v1';
  const AUDIT_LOGS_KEY = 'lspd_audit_logs_v1';
  const MAX_AUDIT_LOGS = 2000;

  const SUPABASE_SETUP_SQL = `-- =====================================================================
-- LSPD Mitarbeiterliste & Dienstnummern - Supabase Setup (Echtzeit & RLS)
-- Einmalig im Supabase "SQL Editor" einfuegen und auf "Run" klicken
-- =====================================================================

create table if not exists public.lspd_state (
  id text primary key,
  payload jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists public.lspd_permissions (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  display_name text default '',
  role text not null check (role in ('admin', 'editor')),
  can_edit_structure boolean not null default false,
  created_at timestamptz default now()
);

-- Separate Audit-Logs Tabelle (Schreiben: Bearbeiter & Admins | Lesen/Loeschen: NUR Admins!)
create table if not exists public.lspd_logs (
  id uuid primary key default gen_random_uuid(),
  ts text not null,
  actor_name text default '',
  actor_ident text default '',
  actor_role text default 'editor',
  category text not null,
  action text not null,
  target text default '',
  details text default '',
  created_at timestamptz default now()
);

create or replace function public.is_lspd_admin()
returns boolean language sql security definer set search_path = public as $$
  select exists (
    select 1 from public.lspd_permissions
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
      and role = 'admin'
  );
$$;

create or replace function public.can_edit_lspd()
returns boolean language sql security definer set search_path = public as $$
  select exists (
    select 1 from public.lspd_permissions
    where lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
      and role in ('admin', 'editor')
  );
$$;

-- Erster angemeldeter Nutzer wird automatisch Haupt-Admin (nur solange 0 Admins existieren)
create or replace function public.claim_initial_admin(p_display_name text default 'Seiten-Admin')
returns boolean language plpgsql security definer set search_path = public as $$
declare
  v_email text := lower(coalesce(auth.jwt() ->> 'email', ''));
begin
  if v_email = '' then return false; end if;
  if exists (select 1 from public.lspd_permissions where role = 'admin') then return false; end if;
  insert into public.lspd_permissions (email, display_name, role, can_edit_structure)
  values (v_email, p_display_name, 'admin', true)
  on conflict (email) do update set role = 'admin', can_edit_structure = true;
  return true;
end;
$$;

-- Eigener Anzeigename fuer angemeldete Admins & Bearbeiter aktualisieren
create or replace function public.set_my_display_name(p_name text)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  v_email text := lower(coalesce(auth.jwt() ->> 'email', ''));
begin
  if v_email = '' or coalesce(trim(p_name), '') = '' then return false; end if;
  update public.lspd_permissions
  set display_name = trim(p_name)
  where lower(email) = v_email;
  return found;
end;
$$;

alter table public.lspd_state enable row level security;
alter table public.lspd_permissions enable row level security;
alter table public.lspd_logs enable row level security;

drop policy if exists "Jeder darf Liste lesen" on public.lspd_state;
create policy "Jeder darf Liste lesen" on public.lspd_state for select using (true);

drop policy if exists "Freigeschaltete duerfen speichern" on public.lspd_state;
create policy "Freigeschaltete duerfen speichern" on public.lspd_state for all
  using (public.can_edit_lspd()) with check (public.can_edit_lspd());

drop policy if exists "Rollen lesen" on public.lspd_permissions;
create policy "Rollen lesen" on public.lspd_permissions for select
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')) or public.is_lspd_admin());

drop policy if exists "Admins verwalten Zugriffe" on public.lspd_permissions;
create policy "Admins verwalten Zugriffe" on public.lspd_permissions for all
  using (public.is_lspd_admin()) with check (public.is_lspd_admin());

drop policy if exists "Bearbeiter schreiben Logs" on public.lspd_logs;
create policy "Bearbeiter schreiben Logs" on public.lspd_logs for insert
  with check (public.can_edit_lspd());

drop policy if exists "Nur Admins lesen Logs" on public.lspd_logs;
create policy "Nur Admins lesen Logs" on public.lspd_logs for select
  using (public.is_lspd_admin());

drop policy if exists "Nur Admins loeschen Logs" on public.lspd_logs;
create policy "Nur Admins loeschen Logs" on public.lspd_logs for delete
  using (public.is_lspd_admin());

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and tablename = 'lspd_state'
  ) then
    alter publication supabase_realtime add table public.lspd_state;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and tablename = 'lspd_logs'
  ) then
    alter publication supabase_realtime add table public.lspd_logs;
  end if;
end $$;`;

  let state = loadState();
  let auditLogs = loadLocalAuditLogs();
  let activeView = 'roster'; // 'roster' | 'dn' | 'archive' | 'logs'
  let dnLayoutMode = 'side'; // 'side' | 'grid'
  let dnMatrixVisible = true;
  let dnSearchQuery = '';
  let archiveSearchQuery = '';
  let logsSearchQuery = '';
  let logsCategoryFilter = 'all';
  let activeFilter = null; // { type: 'category'|'statDept', id: string, label: string }
  let searchQuery = '';

  // Auth, Permissions & Cloud State
  let supabaseClient = null;
  let supabaseChannel = null;
  let supabaseLogsChannel = null;
  let cloudSaveTimer = null;
  let ignoreNextRealtimeTs = '';
  let cloudPermissionsCache = [];
  let authModalMode = 'signin'; // 'signin' | 'signup'
  let pendingAuthDisplayName = '';

  let currentSession = {
    role: 'admin',           // 'admin' | 'editor' | 'viewer'
    ident: 'admin',
    displayName: 'Seiten-Admin',
    canEditStructure: true,
    isCloud: false,
    isPreview: false
  };

  function canEditRoster() {
    return currentSession.role === 'admin' || currentSession.role === 'editor';
  }

  function canEditStructure() {
    return currentSession.role === 'admin' || (currentSession.role === 'editor' && Boolean(currentSession.canEditStructure));
  }

  function isAdminUser() {
    return currentSession.role === 'admin';
  }

  function loadLocalUsers() {
    try {
      const raw = localStorage.getItem(LOCAL_USERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return [
      { id: 'loc_admin', ident: 'admin', displayName: 'Seiten-Admin', pass: 'admin123', role: 'admin', canEditStructure: true }
    ];
  }

  function saveLocalUsers(users) {
    try {
      localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
    } catch (e) {}
  }

  let localUsers = loadLocalUsers();
  let colorLogTimers = {};

  function loadLocalAuditLogs() {
    try {
      const raw = localStorage.getItem(AUDIT_LOGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return [];
  }

  function saveLocalAuditLogs() {
    try {
      if (auditLogs.length > MAX_AUDIT_LOGS) {
        auditLogs.length = MAX_AUDIT_LOGS;
      }
      localStorage.setItem(AUDIT_LOGS_KEY, JSON.stringify(auditLogs));
    } catch (e) {}
  }

  function fullTimestampString() {
    const d = new Date();
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    return `${dd}.${mm}.${yyyy}, ${hh}:${mi}:${ss}`;
  }

  function getCurrentEditorName() {
    const rawName = String(currentSession.displayName || '').trim();
    if (rawName) return toDisplayIdent(rawName);
    const cleanIdent = toDisplayIdent(currentSession.ident || '');
    return cleanIdent || 'Unbekannt';
  }

  function stampEmployeeEdit(emp, actionSummary) {
    if (!emp) return;
    emp.lastEditedBy = getCurrentEditorName();
    emp.lastEditedAt = fullTimestampString();
    if (actionSummary) {
      emp.lastEditAction = actionSummary;
    }
  }

  function logAction(category, action, target, details, actorOverride) {
    const resolvedName = actorOverride?.name || getCurrentEditorName();
    const resolvedIdent = toDisplayIdent(actorOverride?.ident || currentSession.ident || '');
    const entry = {
      id: 'log_' + Date.now() + '_' + Math.floor(Math.random() * 10000),
      ts: fullTimestampString(),
      actorName: resolvedName || 'System',
      actorIdent: resolvedIdent,
      actorRole: actorOverride?.role || currentSession.role || 'admin',
      category: category || 'system',
      action: action || 'Aktion',
      target: target || '—',
      details: details || '—'
    };

    if (canEditRoster() && ['employee', 'dn', 'training', 'archive', 'structure'].includes(entry.category)) {
      state.lastGlobalEdit = {
        by: entry.actorName,
        at: entry.ts,
        action: entry.action,
        target: entry.target
      };
      if (entry.category === 'dn') {
        state.lastDnEdit = {
          by: entry.actorName,
          at: entry.ts,
          action: entry.action,
          target: entry.target
        };
      }
      renderLastEditIndicators();
    }

    auditLogs.unshift(entry);
    saveLocalAuditLogs();

    if (supabaseClient && currentSession.isCloud && canEditRoster()) {
      supabaseClient
        .from('lspd_logs')
        .insert({
          ts: entry.ts,
          actor_name: entry.actorName,
          actor_ident: entry.actorIdent,
          actor_role: entry.actorRole,
          category: entry.category,
          action: entry.action,
          target: entry.target,
          details: entry.details
        })
        .then(({ error }) => {
          if (error) console.warn('Cloud audit log insert warning:', error.message);
        });
    }

    renderNavBadges();
    if (isAdminUser() && activeView === 'logs') {
      renderLogsView();
    }
  }

  function logDebouncedColorChange(key, category, action, target, hex) {
    if (colorLogTimers[key]) clearTimeout(colorLogTimers[key]);
    colorLogTimers[key] = setTimeout(() => {
      logAction(category, action, target, `Neue Farbe: ${String(hex).toUpperCase()}`);
    }, 650);
  }

  function loadState() {
    try {
      localStorage.removeItem('lspd_mitarbeiterliste_v1');
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.categories) && Array.isArray(parsed.employees)) {
          if (!parsed.dnSlots || typeof parsed.dnSlots !== 'object') {
            parsed.dnSlots = {};
          }
          if (!Array.isArray(parsed.archivedEmployees)) {
            parsed.archivedEmployees = [];
          }
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Could not load saved state, falling back to default:', e);
    }
    return createDefaultState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast('Speicherfehler (LocalStorage voll?)');
    }
    if (supabaseClient && currentSession.isCloud && canEditRoster()) {
      scheduleCloudSave();
    }
  }

  function scheduleCloudSave() {
    if (cloudSaveTimer) clearTimeout(cloudSaveTimer);
    cloudSaveTimer = setTimeout(async () => {
      if (!supabaseClient || !canEditRoster()) return;
      try {
        const ts = new Date().toISOString();
        ignoreNextRealtimeTs = ts;
        const { error } = await supabaseClient
          .from('lspd_state')
          .upsert({ id: 'main', payload: state, updated_at: ts }, { onConflict: 'id' });
        if (error) {
          console.warn('Cloud save error:', error);
          showToast('Cloud-Speicherung fehlgeschlagen: ' + error.message);
        }
      } catch (err) {
        console.warn('Cloud save exception:', err);
      }
    }, 240);
  }

  function todayString() {
    const d = new Date();
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `${dd}.${mm}.${yyyy}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Custom Modern Dark Dialogs (Confirm / Prompt / Alert) & HSV Color Picker
     ------------------------------------------------------------------------ */
  let activeDialogResolver = null;
  let activeDialogMode = 'confirm'; // 'confirm' | 'prompt' | 'alert'

  function closeCustomDialog(resultValue) {
    const modal = document.getElementById('customDialogModal');
    modal.classList.add('hidden');
    if (activeDialogResolver) {
      const resolve = activeDialogResolver;
      activeDialogResolver = null;
      resolve(resultValue);
    }
  }

  function showConfirmDialog(opts) {
    const {
      title = 'Bestätigung',
      messageHtml = '',
      confirmText = 'Bestätigen',
      cancelText = 'Abbrechen',
      variant = 'danger',
      icon = variant === 'danger' ? '🗑' : (variant === 'warn' ? '⚠' : 'ℹ')
    } = opts || {};

    closeColorPicker();
    activeDialogMode = 'confirm';
    const modal = document.getElementById('customDialogModal');
    const iconWrap = document.getElementById('dialogIconWrap');
    const titleEl = document.getElementById('dialogTitle');
    const msgEl = document.getElementById('dialogMessage');
    const inputWrap = document.getElementById('dialogInputWrap');
    const cancelBtn = document.getElementById('dialogCancelBtn');
    const confirmBtn = document.getElementById('dialogConfirmBtn');

    iconWrap.className = 'dialog-icon-wrap ' + variant;
    iconWrap.textContent = icon;
    titleEl.textContent = title;
    msgEl.innerHTML = messageHtml;
    inputWrap.classList.add('hidden');
    cancelBtn.classList.remove('hidden');
    cancelBtn.textContent = cancelText;
    confirmBtn.textContent = confirmText;
    confirmBtn.className = 'btn ' + (variant === 'danger' ? 'btn-danger' : 'btn-primary');

    modal.classList.remove('hidden');
    setTimeout(() => confirmBtn.focus(), 20);

    return new Promise(resolve => {
      activeDialogResolver = resolve;
    });
  }

  function showPromptDialog(opts) {
    const {
      title = 'Eingabe',
      messageHtml = '',
      placeholder = '',
      defaultValue = '',
      confirmText = 'Hinzufügen',
      cancelText = 'Abbrechen',
      icon = '＋'
    } = opts || {};

    closeColorPicker();
    activeDialogMode = 'prompt';
    const modal = document.getElementById('customDialogModal');
    const iconWrap = document.getElementById('dialogIconWrap');
    const titleEl = document.getElementById('dialogTitle');
    const msgEl = document.getElementById('dialogMessage');
    const inputWrap = document.getElementById('dialogInputWrap');
    const promptInp = document.getElementById('dialogPromptInput');
    const cancelBtn = document.getElementById('dialogCancelBtn');
    const confirmBtn = document.getElementById('dialogConfirmBtn');

    iconWrap.className = 'dialog-icon-wrap info';
    iconWrap.textContent = icon;
    titleEl.textContent = title;
    msgEl.innerHTML = messageHtml;
    inputWrap.classList.remove('hidden');
    promptInp.placeholder = placeholder;
    promptInp.value = defaultValue;
    cancelBtn.classList.remove('hidden');
    cancelBtn.textContent = cancelText;
    confirmBtn.textContent = confirmText;
    confirmBtn.className = 'btn btn-primary';

    modal.classList.remove('hidden');
    setTimeout(() => {
      promptInp.focus();
      promptInp.select();
    }, 20);

    return new Promise(resolve => {
      activeDialogResolver = resolve;
    });
  }

  function showAlertDialog(opts) {
    const {
      title = 'Hinweis',
      messageHtml = '',
      confirmText = 'Verstanden',
      variant = 'danger',
      icon = '⚠'
    } = opts || {};

    closeColorPicker();
    activeDialogMode = 'alert';
    const modal = document.getElementById('customDialogModal');
    const iconWrap = document.getElementById('dialogIconWrap');
    const titleEl = document.getElementById('dialogTitle');
    const msgEl = document.getElementById('dialogMessage');
    const inputWrap = document.getElementById('dialogInputWrap');
    const cancelBtn = document.getElementById('dialogCancelBtn');
    const confirmBtn = document.getElementById('dialogConfirmBtn');

    iconWrap.className = 'dialog-icon-wrap ' + variant;
    iconWrap.textContent = icon;
    titleEl.textContent = title;
    msgEl.innerHTML = messageHtml;
    inputWrap.classList.add('hidden');
    cancelBtn.classList.add('hidden');
    confirmBtn.textContent = confirmText;
    confirmBtn.className = 'btn btn-primary';

    modal.classList.remove('hidden');
    setTimeout(() => confirmBtn.focus(), 20);

    return new Promise(resolve => {
      activeDialogResolver = resolve;
    });
  }

  // --- Custom HSV Color Picker ---
  const LSPD_COLOR_PRESETS = [
    '#bf9000', '#cc0000', '#990000', '#e69138', '#facc15', '#2ca05a', '#274e13', '#6aa84f', '#93c47d',
    '#0b5394', '#1c4587', '#3c78d8', '#46bdc6', '#5bc0de', '#5b3e96', '#8e7cc3', '#ffffff', '#111111'
  ];

  let cpState = { h: 145, s: 0.72, v: 0.63, activeSwatch: null, onChange: null };

  function normalizeHex(hex) {
    let s = String(hex || '').trim().replace(/^#/, '');
    if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    if (!/^[0-9a-fA-F]{6}$/.test(s)) return '#2ca05a';
    return '#' + s.toLowerCase();
  }

  function hexToRgb(hex) {
    const h = normalizeHex(hex).slice(1);
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const clamp = v => Math.max(0, Math.min(255, Math.round(v || 0)));
    return '#' + [clamp(r), clamp(g), clamp(b)]
      .map(v => v.toString(16).padStart(2, '0'))
      .join('');
  }

  function rgbToHsv(r, g, b) {
    const rn = r / 255, gn = g / 255, bn = b / 255;
    const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
    const d = max - min;
    let h = 0;
    if (d !== 0) {
      if (max === rn) h = ((gn - bn) / d) % 6;
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h = Math.round(h * 60);
      if (h < 0) h += 360;
    }
    const s = max === 0 ? 0 : d / max;
    const v = max;
    return { h, s, v };
  }

  function hsvToRgb(h, s, v) {
    const c = v * s;
    const hh = ((h % 360) + 360) % 360;
    const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
    const m = v - c;
    let r1 = 0, g1 = 0, b1 = 0;
    if (hh < 60)       { r1 = c; g1 = x; b1 = 0; }
    else if (hh < 120) { r1 = x; g1 = c; b1 = 0; }
    else if (hh < 180) { r1 = 0; g1 = c; b1 = x; }
    else if (hh < 240) { r1 = 0; g1 = x; b1 = c; }
    else if (hh < 300) { r1 = x; g1 = 0; b1 = c; }
    else               { r1 = c; g1 = 0; b1 = x; }
    return {
      r: Math.round((r1 + m) * 255),
      g: Math.round((g1 + m) * 255),
      b: Math.round((b1 + m) * 255)
    };
  }

  function initColorSwatch(btn, initialHex, onChange) {
    if (!btn) return;
    const setHex = hex => {
      const clean = normalizeHex(hex);
      btn.setAttribute('data-color', clean);
      btn.style.background = clean;
    };
    if (!Object.getOwnPropertyDescriptor(btn, 'value')) {
      Object.defineProperty(btn, 'value', {
        get() { return normalizeHex(btn.getAttribute('data-color') || '#2ca05a'); },
        set(v) { setHex(v); }
      });
    }
    setHex(initialHex || btn.getAttribute('data-color') || '#2ca05a');
    btn._cpOnChange = onChange || null;

    if (!btn._cpBound) {
      btn._cpBound = true;
      btn.addEventListener('click', e => {
        e.stopPropagation();
        openColorPickerForSwatch(btn);
      });
    }
  }

  function closeColorPicker() {
    const pop = document.getElementById('colorPickerPopover');
    if (pop) pop.classList.add('hidden');
    cpState.activeSwatch = null;
    cpState.onChange = null;
  }

  function syncColorPickerUi(emitChange) {
    const { r, g, b } = hsvToRgb(cpState.h, cpState.s, cpState.v);
    const hex = rgbToHex(r, g, b);
    const pureHueRgb = hsvToRgb(cpState.h, 1, 1);
    const pureHueHex = rgbToHex(pureHueRgb.r, pureHueRgb.g, pureHueRgb.b);

    const satArea = document.getElementById('cpSatArea');
    const satCursor = document.getElementById('cpSatCursor');
    const hueThumb = document.getElementById('cpHueThumb');
    const preview = document.getElementById('cpPreviewCircle');
    const hexInp = document.getElementById('cpHexInput');
    const rInp = document.getElementById('cpRInput');
    const gInp = document.getElementById('cpGInput');
    const bInp = document.getElementById('cpBInput');

    satArea.style.background = pureHueHex;
    satCursor.style.left = (cpState.s * 100) + '%';
    satCursor.style.top = ((1 - cpState.v) * 100) + '%';
    hueThumb.style.left = ((cpState.h / 360) * 100) + '%';
    hueThumb.style.background = pureHueHex;
    preview.style.background = hex;

    if (document.activeElement !== hexInp) hexInp.value = hex.toUpperCase();
    if (document.activeElement !== rInp) rInp.value = r;
    if (document.activeElement !== gInp) gInp.value = g;
    if (document.activeElement !== bInp) bInp.value = b;

    if (cpState.activeSwatch) {
      cpState.activeSwatch.value = hex;
    }
    if (emitChange && typeof cpState.onChange === 'function') {
      cpState.onChange(hex);
    }
  }

  function openColorPickerForSwatch(swatchBtn) {
    const pop = document.getElementById('colorPickerPopover');
    if (cpState.activeSwatch === swatchBtn && !pop.classList.contains('hidden')) {
      closeColorPicker();
      return;
    }
    cpState.activeSwatch = swatchBtn;
    cpState.onChange = swatchBtn._cpOnChange || null;

    const rgb = hexToRgb(swatchBtn.value);
    const hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
    cpState.h = hsv.h;
    cpState.s = hsv.s;
    cpState.v = hsv.v;

    syncColorPickerUi(false);
    pop.classList.remove('hidden');

    const rect = swatchBtn.getBoundingClientRect();
    const pw = 266;
    const ph = pop.offsetHeight || 312;
    let left = rect.left;
    let top = rect.bottom + 8;
    if (left + pw > window.innerWidth - 12) left = window.innerWidth - pw - 12;
    if (left < 10) left = 10;
    if (top + ph > window.innerHeight - 12) top = Math.max(10, rect.top - ph - 8);
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
  }

  function bindColorPickerAndDialogEvents() {
    // Dialog buttons & keyboard
    const dialogModal = document.getElementById('customDialogModal');
    const dialogCancelBtn = document.getElementById('dialogCancelBtn');
    const dialogConfirmBtn = document.getElementById('dialogConfirmBtn');
    const promptInp = document.getElementById('dialogPromptInput');

    dialogCancelBtn.addEventListener('click', () => {
      closeCustomDialog(activeDialogMode === 'prompt' ? null : false);
    });
    dialogConfirmBtn.addEventListener('click', () => {
      if (activeDialogMode === 'prompt') {
        closeCustomDialog(promptInp.value);
      } else {
        closeCustomDialog(true);
      }
    });
    promptInp.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        closeCustomDialog(promptInp.value);
      }
    });
    dialogModal.addEventListener('click', e => {
      if (e.target === dialogModal) {
        closeCustomDialog(activeDialogMode === 'prompt' ? null : false);
      }
    });

    // Presets Grid in Color Picker
    const presetsGrid = document.getElementById('cpPresetsGrid');
    presetsGrid.innerHTML = LSPD_COLOR_PRESETS.map(hex =>
      `<button type="button" class="cp-preset-dot" data-cp-preset="${hex}" style="background:${hex}" title="${hex.toUpperCase()}"></button>`
    ).join('');

    presetsGrid.addEventListener('click', e => {
      const dot = e.target.closest('[data-cp-preset]');
      if (!dot) return;
      const rgb = hexToRgb(dot.getAttribute('data-cp-preset'));
      const hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
      cpState.h = hsv.h;
      cpState.s = hsv.s;
      cpState.v = hsv.v;
      syncColorPickerUi(true);
    });

    // Saturation/Brightness 2D drag
    const satArea = document.getElementById('cpSatArea');
    function updateSatFromPointer(clientX, clientY) {
      const rect = satArea.getBoundingClientRect();
      cpState.s = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      cpState.v = Math.max(0, Math.min(1, 1 - (clientY - rect.top) / rect.height));
      syncColorPickerUi(true);
    }
    satArea.addEventListener('pointerdown', e => {
      e.preventDefault();
      satArea.setPointerCapture(e.pointerId);
      updateSatFromPointer(e.clientX, e.clientY);
      const onMove = ev => updateSatFromPointer(ev.clientX, ev.clientY);
      const onUp = () => {
        satArea.removeEventListener('pointermove', onMove);
        satArea.removeEventListener('pointerup', onUp);
      };
      satArea.addEventListener('pointermove', onMove);
      satArea.addEventListener('pointerup', onUp);
    });

    // Hue 1D drag
    const hueTrack = document.getElementById('cpHueTrack');
    function updateHueFromPointer(clientX) {
      const rect = hueTrack.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      cpState.h = Math.round(ratio * 359);
      syncColorPickerUi(true);
    }
    hueTrack.addEventListener('pointerdown', e => {
      e.preventDefault();
      hueTrack.setPointerCapture(e.pointerId);
      updateHueFromPointer(e.clientX);
      const onMove = ev => updateHueFromPointer(ev.clientX);
      const onUp = () => {
        hueTrack.removeEventListener('pointermove', onMove);
        hueTrack.removeEventListener('pointerup', onUp);
      };
      hueTrack.addEventListener('pointermove', onMove);
      hueTrack.addEventListener('pointerup', onUp);
    });

    // Hex & RGB inputs
    const hexInp = document.getElementById('cpHexInput');
    hexInp.addEventListener('input', () => {
      const raw = hexInp.value.trim().replace(/^#/, '');
      if (/^[0-9a-fA-F]{6}$/.test(raw)) {
        const rgb = hexToRgb('#' + raw);
        const hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
        cpState.h = hsv.h;
        cpState.s = hsv.s;
        cpState.v = hsv.v;
        syncColorPickerUi(true);
      }
    });

    ['cpRInput', 'cpGInput', 'cpBInput'].forEach(id => {
      document.getElementById(id).addEventListener('input', () => {
        const r = Math.max(0, Math.min(255, parseInt(document.getElementById('cpRInput').value, 10) || 0));
        const g = Math.max(0, Math.min(255, parseInt(document.getElementById('cpGInput').value, 10) || 0));
        const b = Math.max(0, Math.min(255, parseInt(document.getElementById('cpBInput').value, 10) || 0));
        const hsv = rgbToHsv(r, g, b);
        cpState.h = hsv.h;
        cpState.s = hsv.s;
        cpState.v = hsv.v;
        syncColorPickerUi(true);
      });
    });

    // Init static add-bar swatches
    ['newBadgeBg', 'newBadgeFg', 'newStatDeptBg', 'newStatDeptFg', 'newCatBg', 'newCatFg'].forEach(id => {
      const el = document.getElementById(id);
      if (el) initColorSwatch(el, el.getAttribute('data-color'));
    });
  }

  /* ------------------------------------------------------------------------
     Helpers: Lookups & Counts
     ------------------------------------------------------------------------ */
  function getBadgeInfo(name) {
    if (!name) return null;
    const found = state.badges.find(b => b.name.toLowerCase() === name.toLowerCase());
    if (found) return found;
    return { name, bg: '#555555', fg: '#ffffff', statGroup: '' };
  }

  function getRankOrder(rankLabel) {
    const found = state.ranks.find(r => r.label === rankLabel);
    if (found) return found.order;
    const m = /^(\d+)/.exec(String(rankLabel || '').trim());
    return m ? parseInt(m[1], 10) : 0;
  }

  function employeeHasStatDept(emp, statDeptId) {
    const statDept = state.statDepts.find(s => s.id === statDeptId);
    for (const slotName of (emp.depts || [])) {
      if (!slotName) continue;
      const b = state.badges.find(x => x.name.toLowerCase() === slotName.toLowerCase());
      if (b && b.statGroup === statDeptId) return true;
      if (statDept && slotName.toLowerCase() === statDept.name.toLowerCase()) return true;
    }
    return false;
  }

  function matchesFilterAndSearch(emp) {
    if (activeFilter) {
      if (activeFilter.type === 'category' && emp.categoryId !== activeFilter.id) {
        return false;
      }
      if (activeFilter.type === 'statDept' && !employeeHasStatDept(emp, activeFilter.id)) {
        return false;
      }
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const hay = [
        emp.passport,
        emp.dn,
        emp.name,
        emp.rank,
        emp.phone,
        ...(emp.depts || [])
      ].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  /* ------------------------------------------------------------------------
     Dienstnummernsystem Helpers & Two-Way Sync
     ------------------------------------------------------------------------ */
  function formatDnNumber(num) {
    const n = parseInt(num, 10);
    if (isNaN(n)) return '';
    return n < 10 ? '0' + n : String(n);
  }

  function formatDnLabel(num) {
    return 'LSPD ' + formatDnNumber(num);
  }

  function parseDnNumber(val) {
    const s = String(val ?? '').trim().toUpperCase();
    if (!s) return null;
    const cleaned = s.replace(/^LSPD\s*[-#]?\s*/, '');
    if (!/^\d+$/.test(cleaned)) return null;
    const n = parseInt(cleaned, 10);
    if (n >= 1 && n <= MAX_DN) return n;
    return null;
  }

  function findEmployeeByPassport(passportVal) {
    const key = String(passportVal ?? '').trim().toLowerCase();
    if (!key) return null;
    return state.employees.find(e => String(e.passport ?? '').trim().toLowerCase() === key) || null;
  }

  function isDnSlotTaken(slot) {
    if (!slot) return false;
    return Boolean((slot.id && String(slot.id).trim()) || (slot.name && String(slot.name).trim()));
  }

  function getTakenDnCount() {
    let count = 0;
    for (let i = 1; i <= MAX_DN; i++) {
      if (isDnSlotTaken(state.dnSlots[i])) count++;
    }
    return count;
  }

  // Sync changes made on an employee in Mitarbeiterverzeichnis -> state.dnSlots
  function syncEmployeeToDnSystem(emp, oldPassport, oldDn) {
    if (!state.dnSlots) state.dnSlots = {};
    const prevNum = parseDnNumber(oldDn);
    let newNum = parseDnNumber(emp.dn);

    // Free old DN slot if employee changed or cleared DN
    if (prevNum && prevNum !== newNum) {
      const oldSlot = state.dnSlots[prevNum];
      if (oldSlot) {
        const oldPassLower = String(oldPassport || emp.passport || '').trim().toLowerCase();
        const slotPassLower = String(oldSlot.id || '').trim().toLowerCase();
        if (!oldSlot.manualName || (oldPassLower && slotPassLower === oldPassLower)) {
          delete state.dnSlots[prevNum];
        }
      }
    }

    // If employee has no DN yet, check if their ID was already pre-entered in a DN slot
    if (!emp.dn && emp.passport) {
      const passLower = emp.passport.trim().toLowerCase();
      for (let i = 1; i <= MAX_DN; i++) {
        const sl = state.dnSlots[i];
        if (sl && String(sl.id || '').trim().toLowerCase() === passLower) {
          newNum = i;
          emp.dn = formatDnNumber(i);
          break;
        }
      }
    }

    if (newNum) {
      emp.dn = formatDnNumber(newNum);
      // Clear any other slot still pointing to this employee's old/new passport (avoid duplicates)
      const passKeys = [oldPassport, emp.passport]
        .map(v => String(v || '').trim().toLowerCase())
        .filter(Boolean);
      if (passKeys.length > 0) {
        for (let i = 1; i <= MAX_DN; i++) {
          if (i === newNum) continue;
          const sl = state.dnSlots[i];
          if (sl && !sl.manualName && passKeys.includes(String(sl.id || '').trim().toLowerCase())) {
            delete state.dnSlots[i];
          }
        }
      }
      const existing = state.dnSlots[newNum];
      const keepManualName = existing && existing.manualName && existing.id === emp.passport && existing.name;
      state.dnSlots[newNum] = {
        id: emp.passport || '',
        name: keepManualName ? existing.name : (emp.name || ''),
        manualName: Boolean(keepManualName),
        editedBy: getCurrentEditorName(),
        editedAt: fullTimestampString()
      };
    } else if (oldPassport || emp.passport) {
      // If employee has no 1..420 DN, still keep name updated on any slot matching their passport, or free if DN was cleared
      const passKeys = [oldPassport, emp.passport]
        .map(v => String(v || '').trim().toLowerCase())
        .filter(Boolean);
      if (oldDn && !emp.dn) {
        for (let i = 1; i <= MAX_DN; i++) {
          const sl = state.dnSlots[i];
          if (sl && passKeys.includes(String(sl.id || '').trim().toLowerCase())) {
            delete state.dnSlots[i];
          }
        }
      }
    }
  }

  function removeEmployeeFromDnSystem(emp) {
    if (!emp || !state.dnSlots) return;
    const num = parseDnNumber(emp.dn);
    const passLower = String(emp.passport || '').trim().toLowerCase();
    for (let i = 1; i <= MAX_DN; i++) {
      const sl = state.dnSlots[i];
      if (!sl) continue;
      const idMatches = passLower && String(sl.id || '').trim().toLowerCase() === passLower;
      if (idMatches || (num === i && !sl.manualName)) {
        delete state.dnSlots[i];
      }
    }
  }

  /* ------------------------------------------------------------------------
     Rendering: Header, Stats, Roster Table & Dienstnummernsystem
     ------------------------------------------------------------------------ */
  function renderAll() {
    applyPermissionsUi();
    renderHeader();
    renderNavBadges();
    renderStats();
    renderFilterBar();
    renderTable();
    renderDnSystem();
    syncDnInputsReadOnly();
    renderArchiveView();
    renderLogsView();
  }

  function applyPermissionsUi() {
    const editable = canEditRoster();
    const structEditable = canEditStructure();
    const admin = isAdminUser();

    document.body.classList.toggle('mode-readonly', !editable);

    const addBtn = document.getElementById('addEmployeeBtn');
    const cfgBtn = document.getElementById('manageConfigBtn');
    const accBtn = document.getElementById('manageAccessBtn');
    const dataWrap = document.getElementById('dataMenuWrap');
    const importBtn = document.getElementById('importJsonBtn');
    const clearBtn = document.getElementById('clearAllEmployeesBtn');
    const demoBtn = document.getElementById('loadDemoBtn');
    const divider = document.getElementById('dataDangerDivider');

    if (addBtn) addBtn.classList.toggle('hidden', !editable);
    if (cfgBtn) cfgBtn.classList.toggle('hidden', !structEditable);
    // Show Zugriff button to Admin OR when testing a local role preview so the owner can jump right back
    if (accBtn) accBtn.classList.toggle('hidden', !(admin || (!currentSession.isCloud && currentSession.isPreview)));
    if (dataWrap) dataWrap.classList.toggle('hidden', !editable);

    if (importBtn) importBtn.classList.toggle('hidden', !structEditable);
    if (clearBtn) clearBtn.classList.toggle('hidden', !admin);
    if (demoBtn) demoBtn.classList.toggle('hidden', !admin);
    if (divider) divider.classList.toggle('hidden', !admin);

    const clearArchBtn = document.getElementById('clearArchiveBtn');
    if (clearArchBtn) clearArchBtn.classList.toggle('hidden', !admin);

    // Strictly hide Logs tab & force exit from Logs view if current user is NOT an Admin
    const tabBtnLogs = document.getElementById('tabBtnLogs');
    if (tabBtnLogs) tabBtnLogs.classList.toggle('hidden', !admin);
    if (!admin && activeView === 'logs') {
      switchMainView('roster');
    }

    // Role Badge & Auth Action Button
    const badge = document.getElementById('roleStatusBadge');
    const authBtn = document.getElementById('authActionBtn');
    if (badge) {
      badge.className = 'role-status-badge ' + (
        currentSession.role === 'admin' ? 'role-admin'
          : (currentSession.role === 'editor' ? 'role-editor' : 'role-viewer')
      );
      const cloudTag = currentSession.isCloud ? ' ☁️' : '';
      const activeName = getCurrentEditorName();
      if (currentSession.role === 'admin') {
        badge.textContent = `👑 ${activeName}${cloudTag} ✎`;
        badge.title = 'Klicken, um deinen Namen festzulegen oder zu ändern (wird bei Änderungen angezeigt)';
      } else if (currentSession.role === 'editor') {
        badge.textContent = `✏️ ${activeName}${cloudTag} ✎`;
        badge.title = 'Klicken, um deinen Namen festzulegen oder zu ändern (wird bei Änderungen angezeigt)';
      } else {
        badge.textContent = `👁 Nur Ansicht${cloudTag}`;
        badge.title = 'Nur-Ansicht-Modus (über „🔒 Login“ anmelden zum Bearbeiten)';
      }
    }

    if (authBtn) {
      if (currentSession.isCloud) {
        authBtn.textContent = currentSession.ident ? 'Abmelden' : '🔒 Login';
      } else {
        authBtn.textContent = currentSession.role === 'viewer' ? '🔒 Login' : 'Abmelden';
      }
    }
  }

  function syncDnInputsReadOnly() {
    const ro = !canEditRoster();
    document.querySelectorAll('#dnBlocksTrack .dn-input-name, #dnBlocksTrack .dn-input-id').forEach(inp => {
      inp.readOnly = ro;
    });
  }

  function renderNavBadges() {
    const rosterCountEl = document.getElementById('navRosterCount');
    const dnCountEl = document.getElementById('navDnCount');
    const archCountEl = document.getElementById('navArchiveCount');
    const logsCountEl = document.getElementById('navLogsCount');
    if (rosterCountEl) rosterCountEl.textContent = String(state.employees.length);
    if (dnCountEl) dnCountEl.textContent = `${getTakenDnCount()} / ${MAX_DN}`;
    if (archCountEl) archCountEl.textContent = String((state.archivedEmployees || []).length);
    if (logsCountEl) logsCountEl.textContent = isAdminUser() ? String(auditLogs.length) : '0';
  }

  function renderLastEditIndicators() {
    const globalBadge = document.getElementById('globalLastEditBadge');
    if (globalBadge) {
      const info = state.lastGlobalEdit;
      if (info && info.by) {
        globalBadge.textContent = `✎ Zuletzt geändert von: ${info.by}${info.at ? ' (' + info.at + ')' : ''}`;
        globalBadge.title = `${info.action || 'Änderung'}${info.target ? ' – ' + info.target : ''} • Geändert von ${info.by}`;
        globalBadge.classList.remove('hidden');
      } else {
        globalBadge.classList.add('hidden');
      }
    }

    const dnPill = document.getElementById('dnLastEditPill');
    if (dnPill) {
      const dnInfo = state.lastDnEdit || state.lastGlobalEdit;
      if (dnInfo && dnInfo.by) {
        dnPill.innerHTML = `✎ Geändert von: <strong>${escapeHtml(dnInfo.by)}</strong>`;
        dnPill.title = `${dnInfo.action || 'Änderung'}${dnInfo.target ? ' (' + dnInfo.target + ')' : ''} am ${dnInfo.at || ''}`;
        dnPill.classList.remove('hidden');
      } else {
        dnPill.classList.add('hidden');
      }
    }
  }

  function renderHeader() {
    document.getElementById('headerTitle').textContent = state.settings.title || 'LSPD';
    document.getElementById('headerSubtitle').textContent = state.settings.subtitle || 'Mitarbeiterliste';
    document.getElementById('mausparkplatzLabel').textContent = state.settings.mausText || 'Mausparkplatz';
    renderLastEditIndicators();

    const svgSeal = document.getElementById('defaultSealSvg');
    const customImg = document.getElementById('customLogoImg');
    if (state.settings.customLogoDataUrl) {
      svgSeal.classList.add('hidden');
      customImg.src = state.settings.customLogoDataUrl;
      customImg.classList.remove('hidden');
    } else {
      customImg.classList.add('hidden');
      svgSeal.classList.remove('hidden');
    }
  }

  function renderStats() {
    const catRow = document.getElementById('categoryStatsRow');
    const deptRow = document.getElementById('deptStatsRow');

    // Row 1: Categories + Gesamt
    let catHtml = '';
    state.categories.forEach((cat, idx) => {
      const count = state.employees.filter(e => e.categoryId === cat.id).length;
      const isActive = activeFilter && activeFilter.type === 'category' && activeFilter.id === cat.id;
      const wClass = cat.widthClass || (idx === 4 ? 'wide-1 gap-left' : 'wide-1');
      catHtml += `
        <div class="stat-card ${wClass} ${isActive ? 'active-filter' : ''}" data-filter-cat="${escapeHtml(cat.id)}" title="Klicken zum Filtern nach ${escapeHtml(cat.name)}">
          <div class="stat-header" style="background:${escapeHtml(cat.bg)};color:${escapeHtml(cat.fg)}">${escapeHtml(cat.name)}</div>
          <div class="stat-value">${count}</div>
        </div>
      `;
    });

    // Gesamt box
    const totalCount = state.employees.length;
    catHtml += `
      <div class="stat-card wide-1 gap-left ${!activeFilter ? '' : ''}" data-filter-reset="true" title="Gesamtanzahl (Klicken um alle Filter aufzuheben)">
        <div class="stat-header" style="background:#bf9000;color:#ffffff">Gesamt</div>
        <div class="stat-value">${totalCount}</div>
      </div>
    `;
    catRow.innerHTML = catHtml;

    // Row 2: Department Counts
    let deptHtml = '';
    state.statDepts.forEach(sd => {
      const count = state.employees.filter(e => employeeHasStatDept(e, sd.id)).length;
      const isActive = activeFilter && activeFilter.type === 'statDept' && activeFilter.id === sd.id;
      const wClass = sd.widthClass || 'wide-1';
      const titleLabel = sd.fullName ? `${sd.name} – ${sd.fullName}` : sd.name;
      deptHtml += `
        <div class="stat-card ${wClass} ${isActive ? 'active-filter' : ''}" data-filter-dept="${escapeHtml(sd.id)}" title="${escapeHtml(titleLabel)} (Klicken zum Filtern)">
          <div class="stat-header" style="background:${escapeHtml(sd.bg)};color:${escapeHtml(sd.fg)}">${escapeHtml(sd.name)}</div>
          <div class="stat-value">${count}</div>
        </div>
      `;
    });
    deptRow.innerHTML = deptHtml;
  }

  function renderFilterBar() {
    const bar = document.getElementById('filterInfoBar');
    const txt = document.getElementById('filterInfoText');
    if (!activeFilter && !searchQuery) {
      bar.classList.add('hidden');
      return;
    }
    bar.classList.remove('hidden');
    const parts = [];
    if (activeFilter) parts.push(`Filter: ${activeFilter.label}`);
    if (searchQuery) parts.push(`Suche: "${searchQuery}"`);
    const visibleCount = state.employees.filter(matchesFilterAndSearch).length;
    txt.textContent = `${parts.join('  •  ')}  (${visibleCount} Treffer)`;
  }

  function renderTable() {
    const colgroup = document.getElementById('rosterColgroup');
    const thead = document.getElementById('rosterThead');
    const tbody = document.getElementById('rosterTbody');
    const editable = canEditRoster();

    let modColsHtml = '';
    let modHeadersHtml = '';
    state.modules.forEach(mod => {
      const isWideMod = mod.short.length >= 5;
      modColsHtml += `<col class="${isWideMod ? 'col-mod-wide' : 'col-mod'}" />`;
      modHeadersHtml += `<th class="${isWideMod ? 'col-mod-wide' : 'col-mod'}" title="${escapeHtml(mod.desc || mod.short)}">${escapeHtml(mod.short)}</th>`;
    });

    colgroup.innerHTML = `
      <col class="col-passport" />
      <col class="col-dn" />
      <col class="col-name" />
      <col class="col-rank" />
      <col class="col-spacer" />
      <col class="col-phone" />
      <col class="col-spacer" />
      <col class="col-urlaub" />
      <col class="col-strikes" />
      <col class="col-spacer" />
      <col class="col-date" />
      <col class="col-date-promo" />
      <col class="col-dept" />
      <col class="col-dept" />
      <col class="col-dept" />
      <col class="col-spacer" />
      ${modColsHtml}
      ${editable ? '<col class="col-actions" />' : ''}
    `;

    thead.innerHTML = `
      <tr class="main-header-row">
        <th class="col-passport">Reisepassnr.</th>
        <th class="col-dn">DN</th>
        <th class="col-name">Name</th>
        <th class="col-rank">Rang</th>
        <th class="col-spacer spacer-col"></th>
        <th class="col-phone">Tel. Nr.</th>
        <th class="col-spacer spacer-col"></th>
        <th class="col-urlaub">Urlaub</th>
        <th class="col-strikes">Strikes</th>
        <th class="col-spacer spacer-col"></th>
        <th class="col-date">Einstellung</th>
        <th class="col-date wrap-header">Letzte<br>Rangänderung</th>
        <th class="col-dept" colspan="3">Abteilungen</th>
        <th class="col-spacer spacer-col"></th>
        ${modHeadersHtml}
        ${editable ? '<th class="col-actions" title="Bearbeiten / Löschen">Aktion</th>' : ''}
      </tr>
    `;

    const LEFT_COLSPAN = 15;
    const TOTAL_COLS = LEFT_COLSPAN + 1 + state.modules.length + (editable ? 1 : 0);

    let bodyHtml = '';
    let isFirstVisibleCat = true;

    state.categories.forEach(cat => {
      // If filtering by a specific category, hide other categories
      if (activeFilter && activeFilter.type === 'category' && activeFilter.id !== cat.id) {
        return;
      }

      const catEmps = state.employees
        .filter(e => e.categoryId === cat.id && matchesFilterAndSearch(e))
        .sort((a, b) => {
          const rDiff = getRankOrder(b.rank) - getRankOrder(a.rank);
          if (rDiff !== 0) return rDiff;
          const dnA = parseInt(a.dn, 10);
          const dnB = parseInt(b.dn, 10);
          if (!isNaN(dnA) && !isNaN(dnB) && dnA !== dnB) return dnA - dnB;
          return String(a.name).localeCompare(String(b.name));
        });

      // If searching or dept-filtering and category has 0 hits, skip empty sections to keep view clean
      if ((searchQuery || (activeFilter && activeFilter.type === 'statDept')) && catEmps.length === 0) {
        return;
      }

      if (!isFirstVisibleCat) {
        bodyHtml += `<tr class="section-gap-row"><td colspan="${TOTAL_COLS}"></td></tr>`;
      }
      isFirstVisibleCat = false;

      // Full-width Category Section Divider (no repeated GA..AKS headers!)
      bodyHtml += `
        <tr class="category-banner-row" data-cat-section="${escapeHtml(cat.id)}">
          <td colspan="${TOTAL_COLS}" class="category-banner-cell" style="--cat-bg:${escapeHtml(cat.bg)};--cat-fg:${escapeHtml(cat.fg)};background:linear-gradient(90deg, ${escapeHtml(cat.bg)} 0%, ${escapeHtml(cat.bg)}e0 60%, ${escapeHtml(cat.bg)}b8 100%);color:${escapeHtml(cat.fg)}">
            <div class="cat-banner-inner">
              <div class="cat-title-wrap">
                <span class="cat-title-text">${escapeHtml(cat.name)}</span>
                <span class="cat-count-pill">${catEmps.length}</span>
              </div>
              <button type="button" class="cat-quick-add-btn" data-quick-add-cat="${escapeHtml(cat.id)}" title="Mitarbeiter direkt zu ${escapeHtml(cat.name)} hinzufügen">＋ Hinzufügen</button>
            </div>
          </td>
        </tr>
      `;

      if (catEmps.length === 0) {
        const emptyHint = editable
          ? `Keine Mitarbeiter in „${escapeHtml(cat.name)}“ – klicke rechts im Balken auf „＋ Hinzufügen“`
          : `Keine Mitarbeiter in „${escapeHtml(cat.name)}“ eingetragen`;
        bodyHtml += `
          <tr class="empty-cat-row">
            <td colspan="${TOTAL_COLS}">${emptyHint}</td>
          </tr>
        `;
      } else {
        catEmps.forEach(emp => {
          const strikeClass = getStrikeWarnClass(emp.strikes);

          // 3 Department slots
          let deptCellsHtml = '';
          for (let slot = 0; slot < 3; slot++) {
            const badgeName = (emp.depts && emp.depts[slot]) ? emp.depts[slot] : '';
            const bInfo = getBadgeInfo(badgeName);
            if (bInfo) {
              deptCellsHtml += `
                <td class="dept-cell dept-filled"
                    data-emp-id="${emp.id}"
                    data-action="pick-dept"
                    data-slot="${slot}"
                    title="Klicken um Abteilung/Rolle (Slot ${slot + 1}) zu ändern">
                  <span class="dept-pill" style="background:${escapeHtml(bInfo.bg)};color:${escapeHtml(bInfo.fg)}">${escapeHtml(bInfo.name)}</span>
                </td>`;
            } else {
              deptCellsHtml += `
                <td class="dept-cell dept-empty"
                    data-emp-id="${emp.id}"
                    data-action="pick-dept"
                    data-slot="${slot}"
                    title="Klicken um Abteilung/Rolle zuzuweisen">
                  <span class="dept-add-slot">＋</span>
                </td>`;
            }
          }

          // Module checkboxes
          let modCellsHtml = '';
          state.modules.forEach(mod => {
            const isChecked = !!(emp.modules && emp.modules[mod.id]);
            modCellsHtml += `
              <td class="mod-cell ${isChecked ? 'checked' : 'unchecked'}"
                  data-emp-id="${emp.id}"
                  data-action="toggle-mod"
                  data-mod-id="${escapeHtml(mod.id)}"
                  title="${escapeHtml(emp.name)} – ${escapeHtml(mod.short)} (${escapeHtml(mod.desc || '')}): Klicken zum Umschalten">
                <span class="sheet-checkbox">${isChecked ? '✓' : ''}</span>
              </td>
            `;
          });

          bodyHtml += `
            <tr class="emp-row" data-emp-id="${emp.id}">
              <td class="editable-cell mono-cell" data-emp-id="${emp.id}" data-edit-field="passport" title="Klicken zum Bearbeiten">${escapeHtml(emp.passport)}</td>
              <td class="editable-cell mono-cell" data-emp-id="${emp.id}" data-edit-field="dn" title="Klicken zum Bearbeiten (oder über Dienstnummernsystem zuweisen)">${emp.dn ? `<span class="dn-badge">${escapeHtml(emp.dn)}</span>` : `<span style="color:#64748b">—</span>`}</td>
              <td class="editable-cell name-cell" data-emp-id="${emp.id}" data-edit-field="name" title="${escapeHtml(buildNameCellTitle(emp))}">${buildNameCellInnerHtml(emp)}</td>
              <td class="editable-cell rank-cell" data-emp-id="${emp.id}" data-action="pick-rank" title="Klicken um Rang zu ändern">${escapeHtml(emp.rank)}</td>
              <td class="col-spacer"></td>
              <td class="editable-cell mono-cell" data-emp-id="${emp.id}" data-edit-field="phone" title="Klicken zum Bearbeiten">${escapeHtml(emp.phone || '—')}</td>
              <td class="col-spacer"></td>
              <td class="editable-cell mono-cell" data-emp-id="${emp.id}" data-action="pick-counter" data-counter-field="vacation" title="Klicken um Urlaub zu ändern"><span class="counter-chip">${escapeHtml(emp.vacation)}</span></td>
              <td class="editable-cell mono-cell ${strikeClass}" data-emp-id="${emp.id}" data-action="pick-counter" data-counter-field="strikes" title="Klicken um Strikes zu ändern"><span class="counter-chip">${escapeHtml(emp.strikes)}</span></td>
              <td class="col-spacer"></td>
              <td class="editable-cell mono-cell date-cell" data-emp-id="${emp.id}" data-edit-field="hireDate" title="Klicken zum Bearbeiten">${escapeHtml(emp.hireDate)}</td>
              <td class="editable-cell mono-cell date-cell" data-emp-id="${emp.id}" data-edit-field="promoDate" title="Klicken zum Bearbeiten">${escapeHtml(emp.promoDate)}</td>
              ${deptCellsHtml}
              <td class="col-spacer"></td>
              ${modCellsHtml}
              ${editable ? `
                <td class="action-cell">
                  <button type="button" class="row-action-btn" data-action="open-edit" data-emp-id="${emp.id}" title="Mitarbeiter im Formular bearbeiten">✎</button>
                  <button type="button" class="row-action-btn del" data-action="delete-emp" data-emp-id="${emp.id}" title="Mitarbeiter entfernen">🗑</button>
                </td>
              ` : ''}
            </tr>
          `;
        });
      }
    });

    tbody.innerHTML = bodyHtml;
  }

  function buildNameCellInnerHtml(emp) {
    const editedHtml = emp.lastEditedBy
      ? `<span class="row-edited-by">✎ ${escapeHtml(emp.lastEditedBy)}</span>`
      : '';
    return `<div class="name-cell-stack"><span class="name-cell-main">${escapeHtml(emp.name)}</span>${editedHtml}</div>`;
  }

  function buildNameCellTitle(emp) {
    if (emp.lastEditedBy) {
      const details = [
        `Zuletzt geändert von: ${emp.lastEditedBy}`,
        emp.lastEditedAt ? `Zeitpunkt: ${emp.lastEditedAt}` : '',
        emp.lastEditAction ? `Aktion: ${emp.lastEditAction}` : ''
      ].filter(Boolean).join(' • ');
      return canEditRoster() ? `${details} (Klicken zum Bearbeiten)` : details;
    }
    return canEditRoster() ? 'Klicken zum Bearbeiten' : (emp.name || '');
  }

  function getStrikeWarnClass(val) {
    const str = String(val || '').trim();
    const m = /^(\d+)/.exec(str);
    if (!m) return '';
    const n = parseInt(m[1], 10);
    if (n >= 3) return 'strike-warn-3';
    if (n === 2) return 'strike-warn-2';
    if (n === 1) return 'strike-warn-1';
    return '';
  }

  /* ------------------------------------------------------------------------
     Dienstnummernsystem Rendering & In-Place Updates
     ------------------------------------------------------------------------ */
  let dnDomInitialized = false;
  let lastRenderedDnSnapshot = {};

  function switchMainView(viewName) {
    let nextView = (viewName === 'dn' || viewName === 'archive' || viewName === 'logs') ? viewName : 'roster';
    // Prevent non-admins from ever switching into Logs view
    if (nextView === 'logs' && !isAdminUser()) {
      nextView = 'roster';
    }
    if (activeView === nextView) return;
    activeView = nextView;

    const views = {
      roster: document.getElementById('rosterViewContainer'),
      dn: document.getElementById('dnViewContainer'),
      archive: document.getElementById('archiveViewContainer'),
      logs: document.getElementById('logsViewContainer')
    };

    document.getElementById('tabBtnRoster')?.classList.toggle('active', activeView === 'roster');
    document.getElementById('tabBtnDn')?.classList.toggle('active', activeView === 'dn');
    document.getElementById('tabBtnArchive')?.classList.toggle('active', activeView === 'archive');
    document.getElementById('tabBtnLogs')?.classList.toggle('active', activeView === 'logs');

    Object.entries(views).forEach(([key, el]) => {
      if (!el) return;
      if (key === activeView) {
        el.classList.remove('view-inactive');
        el.classList.remove('view-panel-animate');
        requestAnimationFrame(() => {
          el.classList.add('view-panel-animate');
        });
      } else {
        el.classList.remove('view-panel-animate');
        el.classList.add('view-inactive');
      }
    });

    if (activeView === 'logs') {
      renderLogsView();
    }

    // Keep top search bar in place so header buttons never jump horizontally
    const topSearchInput = document.getElementById('searchInput');
    if (topSearchInput) {
      if (activeView === 'dn') {
        topSearchInput.placeholder = 'DN, Name oder ID suchen / springen...';
        topSearchInput.value = dnSearchQuery;
      } else if (activeView === 'archive') {
        topSearchInput.placeholder = 'Archiv durchsuchen (Name, ID, DN, Rang)...';
        topSearchInput.value = archiveSearchQuery;
      } else if (activeView === 'logs') {
        topSearchInput.placeholder = 'Logs durchsuchen (Nutzer, Name, Aktion, Details)...';
        topSearchInput.value = logsSearchQuery;
      } else {
        topSearchInput.placeholder = 'Suche (Name, DN, Passnr., Rang, Abt.)...';
        topSearchInput.value = searchQuery;
      }
      document.getElementById('clearSearchBtn')?.classList.toggle('hidden', !topSearchInput.value);
    }

    closePopover();
  }

  /* ------------------------------------------------------------------------
     Admin-Only Audit-Logs Rendering
     ------------------------------------------------------------------------ */
  const LOG_CATEGORY_META = {
    employee:  { cls: 'log-cat-employee',  label: '👤 Mitarbeiter' },
    dn:        { cls: 'log-cat-dn',        label: '🔢 Dienstnummern' },
    training:  { cls: 'log-cat-training',  label: '🎓 Ausbildungen' },
    archive:   { cls: 'log-cat-archive',   label: '🗄️ Archiv' },
    structure: { cls: 'log-cat-structure', label: '⚙ Struktur' },
    access:    { cls: 'log-cat-access',    label: '👥 Zugriff & Login' },
    system:    { cls: 'log-cat-system',    label: '💾 System & Daten' }
  };

  function renderLogsView() {
    const tbody = document.getElementById('logsTbody');
    const cntAllEl = document.getElementById('logCntAll');
    if (!tbody) return;

    // Security guarantee: never leave log entries in the DOM when not Admin
    if (!isAdminUser()) {
      tbody.innerHTML = '';
      if (cntAllEl) cntAllEl.textContent = '0';
      return;
    }

    if (cntAllEl) cntAllEl.textContent = String(auditLogs.length);

    const q = (logsSearchQuery || '').toLowerCase();
    const filtered = auditLogs.filter(item => {
      if (logsCategoryFilter !== 'all' && item.category !== logsCategoryFilter) {
        return false;
      }
      if (!q) return true;
      const hay = [
        item.ts,
        item.actorName,
        item.actorIdent,
        item.action,
        item.target,
        item.details,
        LOG_CATEGORY_META[item.category]?.label || item.category
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (filtered.length === 0) {
      const emptyMsg = auditLogs.length === 0
        ? 'Noch keine protokollierten Aktionen vorhanden. Jede Änderung an Mitarbeitern, Dienstnummern, Ausbildungen, Struktur oder Zugriffen erscheint sofort hier.'
        : 'Keine Log-Einträge für den aktuellen Filter gefunden.';
      tbody.innerHTML = `<tr class="archive-empty-row"><td colspan="6">${emptyMsg}</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map(item => {
      const catMeta = LOG_CATEGORY_META[item.category] || LOG_CATEGORY_META.system;
      const roleCls = item.actorRole === 'admin' ? 'is-admin' : (item.actorRole === 'editor' ? 'is-editor' : '');
      const roleLbl = item.actorRole === 'admin' ? '👑 Admin' : (item.actorRole === 'editor' ? '✏️ Bearbeiter' : 'Nutzer');
      const displayActor = toDisplayIdent(item.actorName || '') || toDisplayIdent(item.actorIdent || '') || 'Unbekannt';
      const cleanIdent = toDisplayIdent(item.actorIdent || '');
      const showSubIdent = cleanIdent && cleanIdent.toLowerCase() !== displayActor.toLowerCase();
      return `
        <tr>
          <td><span class="log-ts">${escapeHtml(item.ts)}</span></td>
          <td>
            <div class="log-actor-wrap">
              <span class="log-actor-name">${escapeHtml(displayActor)}</span>
              ${showSubIdent ? `<span class="log-actor-sub">@${escapeHtml(cleanIdent)}</span>` : ''}
              <span class="log-actor-role ${roleCls}">${roleLbl}</span>
            </div>
          </td>
          <td><span class="log-cat-badge ${catMeta.cls}">${catMeta.label}</span></td>
          <td><span class="log-action-title">${escapeHtml(item.action)}</span></td>
          <td><span class="log-target-chip">${escapeHtml(item.target || '—')}</span></td>
          <td><span class="log-details-text">${escapeHtml(item.details || '—')}</span></td>
        </tr>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Mitarbeiterarchiv Helpers, Snapshot, Rendering & Restore
     ------------------------------------------------------------------------ */
  function nowTimeString() {
    const d = new Date();
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function parseGermanDate(str) {
    const m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(String(str || '').trim());
    if (!m) return null;
    const dt = new Date(parseInt(m[3], 10), parseInt(m[2], 10) - 1, parseInt(m[1], 10));
    return isNaN(dt.getTime()) ? null : dt;
  }

  function calcServiceDurationText(hireStr, exitStr) {
    const start = parseGermanDate(hireStr);
    const end = parseGermanDate(exitStr);
    if (!start || !end) return '';
    const diffMs = end.getTime() - start.getTime();
    const days = Math.max(0, Math.round(diffMs / 86400000));
    if (days === 0) return 'Am selben Tag';
    if (days === 1) return '1 Tag im Dienst';
    return `${days} Tage im Dienst`;
  }

  function detectEmployeeSystemPermission(emp) {
    const nameLower = String(emp.name || '').trim().toLowerCase();
    const passLower = String(emp.passport || '').trim().toLowerCase();
    const pool = supabaseClient ? cloudPermissionsCache : localUsers;
    for (const u of (pool || [])) {
      const ident = String(u.email || u.ident || '').trim().toLowerCase();
      const dName = String(u.display_name || u.displayName || '').trim().toLowerCase();
      if ((nameLower && (dName === nameLower || ident === nameLower)) || (passLower && ident === passLower)) {
        if (u.role === 'admin') return 'admin';
        const canStruct = Boolean(u.can_edit_structure ?? u.canEditStructure);
        return canStruct ? 'editor_struct' : 'editor';
      }
    }
    if (emp.categoryId === 'leaderschaft') return 'admin';
    return 'member';
  }

  function formatPermBadgeHtml(permCode, archId, clickable) {
    const map = {
      admin:         { cls: 'is-admin',  label: '👑 Seiten-Admin' },
      editor_struct: { cls: 'is-editor', label: '✏️ Bearbeiter + Struktur' },
      editor:        { cls: 'is-editor', label: '✏️ Bearbeiter-Zugriff' },
      member:        { cls: '',          label: '👤 Mitglied (Standard)' }
    };
    const info = map[permCode] || map.member;
    const attr = clickable
      ? `data-arch-cycle-perm="${escapeHtml(archId)}" style="cursor:pointer" title="Klicken um dokumentierte System-Berechtigung anzupassen"`
      : '';
    return `<span class="arch-perm-pill ${info.cls}" ${attr}>${info.label}</span>`;
  }

  function createArchiveSnapshot(emp, exitReason) {
    const cat = state.categories.find(c => c.id === emp.categoryId);
    const deptSnapshots = (emp.depts || [])
      .filter(Boolean)
      .map(dName => {
        const b = getBadgeInfo(dName);
        return { name: b.name, bg: b.bg, fg: b.fg };
      });

    const completedModules = state.modules
      .filter(m => emp.modules && emp.modules[m.id])
      .map(m => ({ id: m.id, short: m.short, desc: m.desc || m.short }));

    return {
      archiveId: 'arch_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      originalId: emp.id,
      passport: emp.passport || '',
      formerDn: emp.dn || '',
      name: emp.name || '',
      rank: emp.rank || '',
      categoryId: emp.categoryId || '',
      categoryName: cat ? cat.name : 'Unbekannt',
      categoryBg: cat ? cat.bg : '#334155',
      categoryFg: cat ? cat.fg : '#ffffff',
      phone: emp.phone || '',
      vacation: emp.vacation || '0/3',
      strikes: emp.strikes || '0/3',
      hireDate: emp.hireDate || '',
      promoDate: emp.promoDate || '',
      exitDate: todayString(),
      exitTime: nowTimeString(),
      depts: [...(emp.depts || ['', '', ''])],
      deptSnapshots,
      modules: { ...(emp.modules || {}) },
      completedModules,
      totalModulesAtExit: state.modules.length,
      systemPermission: detectEmployeeSystemPermission(emp),
      reason: String(exitReason || '').trim() || 'Entfernt / Austritt',
      removedBy: getCurrentEditorName()
    };
  }

  async function archiveAndRemoveEmployee(emp, closeEmpModalAfter) {
    if (!emp || !canEditRoster()) return;
    const reason = await showPromptDialog({
      title: '🗄️ Mitarbeiter entfernen & archivieren',
      messageHtml: `<strong>${escapeHtml(emp.name)}</strong>${emp.dn ? ` (DN: <strong>${escapeHtml(emp.dn)}</strong>)` : ''} wird aus der aktiven Liste entfernt, die Dienstnummer freigegeben und alle Daten (Zeitraum, Rang, Rollen, Ausbildungen &amp; Rechte) im <strong>Mitarbeiterarchiv</strong> protokolliert.<br><br>Optionaler Austrittsgrund / Vermerk:`,
      placeholder: 'z.B. Eigene Kündigung, Inaktivität, Versetzung...',
      defaultValue: '',
      confirmText: '🗄️ Archivieren & Entfernen',
      icon: '🗄️'
    });
    if (reason === null) return;

    if (!Array.isArray(state.archivedEmployees)) state.archivedEmployees = [];
    const snap = createArchiveSnapshot(emp, reason);
    state.archivedEmployees.unshift(snap);

    removeEmployeeFromDnSystem(emp);
    state.employees = state.employees.filter(x => x.id !== emp.id);
    logAction(
      'archive',
      'Mitarbeiter entfernt & archiviert',
      `${emp.name} (ID: ${emp.passport || '—'})`,
      `Ehem. DN: ${emp.dn || '—'} • Rang: ${emp.rank || '—'} • Grund: ${snap.reason}`
    );
    saveState();
    if (closeEmpModalAfter) {
      employeeModal.classList.add('hidden');
    }
    renderAll();
    showToast(`${emp.name} wurde ins Mitarbeiterarchiv verschoben.`);
  }

  function renderArchiveView() {
    if (!Array.isArray(state.archivedEmployees)) state.archivedEmployees = [];
    const tbody = document.getElementById('archiveTbody');
    const totalEl = document.getElementById('archiveTotalCount');
    const actionTh = document.getElementById('archiveActionTh');
    if (!tbody) return;

    const editable = canEditRoster();
    const admin = isAdminUser();
    if (totalEl) totalEl.textContent = String(state.archivedEmployees.length);
    if (actionTh) actionTh.classList.toggle('hidden', !editable);

    const q = (archiveSearchQuery || '').toLowerCase();
    const list = state.archivedEmployees.filter(item => {
      if (!q) return true;
      const hay = [
        item.passport,
        item.formerDn,
        item.name,
        item.rank,
        item.categoryName,
        item.phone,
        item.hireDate,
        item.exitDate,
        item.reason,
        item.removedBy,
        ...(item.depts || []),
        ...((item.completedModules || []).map(m => m.short))
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    const colSpan = editable ? 8 : 7;

    if (list.length === 0) {
      const msg = state.archivedEmployees.length === 0
        ? 'Noch keine ehemaligen Mitarbeiter im Archiv. Sobald ein Mitarbeiter aus dem Verzeichnis entfernt wird, erscheint hier automatisch seine vollständige Historie.'
        : `Keine Archiv-Einträge für „${escapeHtml(archiveSearchQuery)}“ gefunden.`;
      tbody.innerHTML = `<tr class="archive-empty-row"><td colspan="${colSpan}">${msg}</td></tr>`;
      return;
    }

    tbody.innerHTML = list.map(item => {
      const durationTxt = calcServiceDurationText(item.hireDate, item.exitDate);
      const rolePills = (item.deptSnapshots && item.deptSnapshots.length > 0)
        ? item.deptSnapshots.map(d =>
            `<span class="arch-role-pill" style="background:${escapeHtml(d.bg)};color:${escapeHtml(d.fg)}">${escapeHtml(d.name)}</span>`
          ).join('')
        : (item.depts || []).filter(Boolean).map(dName => {
            const b = getBadgeInfo(dName);
            return `<span class="arch-role-pill" style="background:${escapeHtml(b.bg)};color:${escapeHtml(b.fg)}">${escapeHtml(b.name)}</span>`;
          }).join('');

      const modChips = (item.completedModules && item.completedModules.length > 0)
        ? item.completedModules.map(m =>
            `<span class="arch-mod-chip" title="${escapeHtml(m.desc || m.short)}">${escapeHtml(m.short)}</span>`
          ).join('')
        : `<span class="arch-sub-meta">Keine Ausbildungen eingetragen</span>`;

      const modCountTxt = item.completedModules
        ? `${item.completedModules.length} / ${item.totalModulesAtExit || state.modules.length}`
        : '';

      return `
        <tr data-arch-id="${escapeHtml(item.archiveId)}">
          <td>
            <div class="arch-id-stack">
              <span class="arch-passport">ID: ${escapeHtml(item.passport || '—')}</span>
              <span class="arch-old-dn">Ehem. DN: ${escapeHtml(item.formerDn || '—')}</span>
            </div>
          </td>
          <td>
            <div class="arch-name-stack">
              <span class="arch-emp-name">${escapeHtml(item.name)}</span>
              <span class="arch-emp-phone">Tel.: ${escapeHtml(item.phone || '—')}</span>
            </div>
          </td>
          <td>
            <div class="arch-time-stack">
              <div class="arch-dates-line">
                <span>${escapeHtml(item.hireDate || '?')}</span>
                <span>→</span>
                <strong>${escapeHtml(item.exitDate || '?')}</strong>
              </div>
              ${durationTxt ? `<span class="arch-duration-pill">${escapeHtml(durationTxt)}</span>` : ''}
              <span class="arch-sub-meta">Uhrzeit: ${escapeHtml(item.exitTime || '—')} • Letzte Bef.: ${escapeHtml(item.promoDate || '—')}</span>
            </div>
          </td>
          <td>
            <div class="arch-rank-stack">
              <span class="arch-cat-chip" style="background:${escapeHtml(item.categoryBg || '#334155')};color:${escapeHtml(item.categoryFg || '#fff')}">${escapeHtml(item.categoryName || 'Bereich')}</span>
              <span class="arch-rank-text">${escapeHtml(item.rank || '—')}</span>
            </div>
          </td>
          <td>
            <div class="arch-rank-stack">
              <div class="arch-badges-wrap">
                ${formatPermBadgeHtml(item.systemPermission, item.archiveId, admin)}
              </div>
              <div class="arch-badges-wrap">
                ${rolePills || '<span class="arch-sub-meta">Keine Abteilungs-Rolle</span>'}
              </div>
            </div>
          </td>
          <td>
            <div class="arch-rank-stack">
              <div class="arch-badges-wrap">${modChips}</div>
              ${modCountTxt ? `<span class="arch-sub-meta">Absolviert: ${escapeHtml(modCountTxt)}</span>` : ''}
            </div>
          </td>
          <td>
            <div class="arch-reason-stack">
              <div class="arch-badges-wrap">
                <span class="counter-chip">Strikes: ${escapeHtml(item.strikes || '0/3')}</span>
                <span class="counter-chip">Urlaub: ${escapeHtml(item.vacation || '0/3')}</span>
              </div>
              <div class="arch-reason-text ${editable ? 'arch-reason-editable' : ''}"
                   ${editable ? `data-arch-edit-reason="${escapeHtml(item.archiveId)}" title="Klicken um Grund / Notiz zu bearbeiten"` : ''}>
                ${escapeHtml(item.reason || '—')}
              </div>
              <span class="arch-sub-meta">Archiviert von: ${escapeHtml(toDisplayIdent(item.removedBy || 'Admin'))}</span>
              ${item.lastEditedBy ? `<span class="arch-sub-meta">Zuletzt geändert von: ${escapeHtml(item.lastEditedBy)}${item.lastEditedAt ? ' (' + escapeHtml(item.lastEditedAt) + ')' : ''}</span>` : ''}
            </div>
          </td>
          ${editable ? `
            <td>
              <div class="arch-actions-wrap">
                <button type="button" class="arch-restore-btn" data-arch-restore="${escapeHtml(item.archiveId)}" title="Mitarbeiter wieder in den aktiven Dienst übernehmen">↩ Aktivieren</button>
                ${admin ? `<button type="button" class="row-action-btn del" data-arch-delete="${escapeHtml(item.archiveId)}" title="Endgültig aus dem Archiv löschen">🗑</button>` : ''}
              </div>
            </td>
          ` : ''}
        </tr>
      `;
    }).join('');
  }

  function renderDnDatalist() {
    const dl = document.getElementById('employeeIdDatalist');
    if (!dl) return;
    dl.innerHTML = state.employees
      .filter(e => e.passport)
      .map(e => `<option value="${escapeHtml(e.passport)}">${escapeHtml(e.name)}${e.dn ? ' (DN ' + escapeHtml(e.dn) + ')' : ''}</option>`)
      .join('');
  }

  function slotMatchesDnSearch(num, slot) {
    if (!dnSearchQuery) return true;
    const q = dnSearchQuery.toLowerCase();
    const code = formatDnNumber(num).toLowerCase();
    const label = formatDnLabel(num).toLowerCase();
    const name = String(slot?.name || '').toLowerCase();
    const id = String(slot?.id || '').toLowerCase();
    return code.includes(q) || label.includes(q) || String(num) === q || name.includes(q) || id.includes(q);
  }

  function renderDnSystem() {
    if (!state.dnSlots) state.dnSlots = {};
    renderDnDatalist();

    const matrixEl = document.getElementById('dnOverviewMatrix');
    const blocksTrack = document.getElementById('dnBlocksTrack');
    if (!matrixEl || !blocksTrack) return;

    // Fast path: once 420-slot DOM is built, only update changed slots in-place (< 0.2ms)
    if (dnDomInitialized) {
      for (let num = 1; num <= MAX_DN; num++) {
        const cur = state.dnSlots[num];
        const curKey = cur ? `${cur.id || ''}|${cur.name || ''}|${cur.editedBy || ''}` : '';
        if (lastRenderedDnSnapshot[num] !== curKey) {
          lastRenderedDnSnapshot[num] = curKey;
          updateSingleDnDomSlot(num);
        }
      }
      refreshDnCounters();
      return;
    }

    // Initial one-time DOM construction (without 420 datalist bindings!)
    let matrixHtml = '';
    for (let num = 1; num <= MAX_DN; num++) {
      const slot = state.dnSlots[num];
      const taken = isDnSlotTaken(slot);
      const matched = slotMatchesDnSearch(num, slot);
      const dimCls = (dnSearchQuery && !matched) ? 'is-dimmed' : '';
      const label = formatDnLabel(num);
      const editorSuffix = (taken && slot?.editedBy)
        ? ` • Geändert von: ${slot.editedBy}${slot.editedAt ? ' (' + slot.editedAt + ')' : ''}`
        : '';
      const tip = taken
        ? `${label} • Belegt: ${slot.name || '(Kein Name)'}${slot.id ? ' | ID: ' + slot.id : ''}${editorSuffix}`
        : `${label} • Frei (Klicken zum Zuweisen)`;
      matrixHtml += `
        <div class="dn-matrix-tile ${taken ? 'is-taken' : 'is-free'} ${dimCls}"
             id="dnTile_${num}"
             data-jump-dn="${num}"
             title="${escapeHtml(tip)}">${escapeHtml(label)}</div>
      `;
      lastRenderedDnSnapshot[num] = slot ? `${slot.id || ''}|${slot.name || ''}|${slot.editedBy || ''}` : '';
    }
    matrixEl.innerHTML = matrixHtml;

    const numBlocks = Math.ceil(MAX_DN / DN_BLOCK_SIZE);
    let blocksHtml = '';

    for (let b = 0; b < numBlocks; b++) {
      const startNum = b * DN_BLOCK_SIZE + 1;
      const endNum = Math.min((b + 1) * DN_BLOCK_SIZE, MAX_DN);
      const headerRange = b === 0 ? `00 - ${endNum}` : `${startNum} - ${endNum}`;

      let blockTakenCount = 0;
      let rowsHtml = '';

      for (let num = startNum; num <= endNum; num++) {
        const slot = state.dnSlots[num];
        const taken = isDnSlotTaken(slot);
        if (taken) blockTakenCount++;
        const label = formatDnLabel(num);
        const sName = slot?.name || '';
        const sId = slot?.id || '';
        const rowTip = (taken && slot?.editedBy)
          ? `Zugewiesen / geändert von: ${slot.editedBy}${slot.editedAt ? ' (' + slot.editedAt + ')' : ''}`
          : '';

        rowsHtml += `
          <div class="dn-slot-row ${taken ? 'is-taken' : 'is-free'}" id="dnRow_${num}" data-dn-num="${num}" title="${escapeHtml(rowTip)}">
            <div class="dn-slot-code">${escapeHtml(label)}</div>
            <div class="dn-name-wrap">
              <input type="text"
                     class="dn-input-name"
                     data-dn-name="${num}"
                     value="${escapeHtml(sName)}"
                     placeholder="Name..."
                     autocomplete="off" />
              <button type="button"
                      class="dn-clear-slot-btn"
                      data-dn-clear="${num}"
                      tabindex="-1"
                      title="${escapeHtml(label)} freigeben">✕</button>
            </div>
            <input type="text"
                   class="dn-input-id"
                   data-dn-id="${num}"
                   value="${escapeHtml(sId)}"
                   placeholder="ID..."
                   autocomplete="off" />
          </div>
        `;
      }

      blocksHtml += `
        <div class="dn-block-col" data-block-idx="${b}">
          <div class="dn-block-card">
            <div class="dn-block-header">
              <div class="dn-block-range">${escapeHtml(headerRange)}</div>
              <div class="dn-block-subheaders">
                <span>DN</span>
                <span>Name</span>
                <span>ID</span>
              </div>
            </div>
            <div class="dn-block-rows">
              ${rowsHtml}
            </div>
          </div>
          <div class="dn-block-footer" id="dnBlockFooter_${b}" title="Vergebene Dienstnummern im Block ${escapeHtml(headerRange)}">${blockTakenCount}</div>
          ${b === 0 ? `
            <div class="dn-total-emp-box" title="Gesamtzahl aller vergebenen Dienstnummern">
              <div class="dn-total-num-card" id="dnBottomTotalCard">0</div>
              <span class="dn-total-label">&lt;- Mitarbeiterzahl</span>
            </div>
          ` : ''}
        </div>
      `;
    }

    blocksTrack.innerHTML = blocksHtml;
    dnDomInitialized = true;
    refreshDnCounters();
  }

  function updateSingleDnDomSlot(num) {
    const slot = state.dnSlots[num];
    lastRenderedDnSnapshot[num] = slot ? `${slot.id || ''}|${slot.name || ''}|${slot.editedBy || ''}` : '';
    const taken = isDnSlotTaken(slot);
    const label = formatDnLabel(num);
    const editorSuffix = (taken && slot?.editedBy)
      ? ` • Geändert von: ${slot.editedBy}${slot.editedAt ? ' (' + slot.editedAt + ')' : ''}`
      : '';

    const row = document.getElementById('dnRow_' + num);
    if (row) {
      row.classList.toggle('is-taken', taken);
      row.classList.toggle('is-free', !taken);
      row.title = (taken && slot?.editedBy)
        ? `Zugewiesen / geändert von: ${slot.editedBy}${slot.editedAt ? ' (' + slot.editedAt + ')' : ''}`
        : '';
      const nameInp = row.querySelector('.dn-input-name');
      const idInp = row.querySelector('.dn-input-id');
      if (nameInp && document.activeElement !== nameInp) {
        nameInp.value = slot?.name || '';
      }
      if (idInp && document.activeElement !== idInp) {
        idInp.value = slot?.id || '';
      }
    }

    const tile = document.getElementById('dnTile_' + num);
    if (tile) {
      tile.classList.toggle('is-taken', taken);
      tile.classList.toggle('is-free', !taken);
      tile.classList.toggle('is-dimmed', Boolean(dnSearchQuery && !slotMatchesDnSearch(num, slot)));
      tile.title = taken
        ? `${label} • Belegt: ${slot.name || '(Kein Name)'}${slot.id ? ' | ID: ' + slot.id : ''}${editorSuffix}`
        : `${label} • Frei (Klicken zum Zuweisen)`;
    }
  }

  function refreshDnCounters() {
    const takenTotal = getTakenDnCount();
    const freeTotal = MAX_DN - takenTotal;

    const freeEl = document.getElementById('dnFreeCount');
    const takenEl = document.getElementById('dnTakenCount');
    const totalEmpEl = document.getElementById('dnTotalEmpCount');
    const bottomCardEl = document.getElementById('dnBottomTotalCard');

    if (freeEl) freeEl.textContent = String(freeTotal);
    if (takenEl) takenEl.textContent = String(takenTotal);
    if (totalEmpEl) totalEmpEl.textContent = String(takenTotal);
    if (bottomCardEl) bottomCardEl.textContent = String(takenTotal);

    const numBlocks = Math.ceil(MAX_DN / DN_BLOCK_SIZE);
    for (let b = 0; b < numBlocks; b++) {
      const startNum = b * DN_BLOCK_SIZE + 1;
      const endNum = Math.min((b + 1) * DN_BLOCK_SIZE, MAX_DN);
      let blockCount = 0;
      for (let n = startNum; n <= endNum; n++) {
        if (isDnSlotTaken(state.dnSlots[n])) blockCount++;
      }
      const footerEl = document.getElementById('dnBlockFooter_' + b);
      if (footerEl) footerEl.textContent = String(blockCount);
    }

    renderNavBadges();
  }

  function refreshDnSearchHighlights() {
    for (let num = 1; num <= MAX_DN; num++) {
      const tile = document.getElementById('dnTile_' + num);
      if (!tile) continue;
      const matched = slotMatchesDnSearch(num, state.dnSlots[num]);
      tile.classList.toggle('is-dimmed', Boolean(dnSearchQuery && !matched));
    }
  }

  function jumpToDnSlot(num) {
    const row = document.getElementById('dnRow_' + num);
    if (!row) return;
    row.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    row.classList.remove('highlight-flash');
    void row.offsetWidth;
    row.classList.add('highlight-flash');
    const idInp = row.querySelector('.dn-input-id');
    if (idInp) {
      setTimeout(() => {
        idInp.focus();
        idInp.select();
      }, 180);
    }
  }

  function commitDnIdChange(num, rawIdValue) {
    const newId = String(rawIdValue ?? '').trim();
    const prevSlot = state.dnSlots[num];
    const touchedNums = new Set([num]);

    // If previous slot had a different employee ID, clear that employee's DN in roster
    if (prevSlot && prevSlot.id && prevSlot.id.toLowerCase() !== newId.toLowerCase()) {
      const prevEmp = findEmployeeByPassport(prevSlot.id);
      if (prevEmp && parseDnNumber(prevEmp.dn) === num) {
        prevEmp.dn = '';
        stampEmployeeEdit(prevEmp, 'Dienstnummer entfernt');
      }
    }

    if (!newId) {
      if (prevSlot && prevSlot.manualName && prevSlot.name) {
        state.dnSlots[num] = {
          id: '',
          name: prevSlot.name,
          manualName: true,
          editedBy: getCurrentEditorName(),
          editedAt: fullTimestampString()
        };
        if (prevSlot.id) {
          logAction('dn', 'Dienstnummer-ID entfernt', formatDnLabel(num), `ID ${prevSlot.id} entfernt (Manueller Name „${prevSlot.name}“ beibehalten)`);
        }
      } else {
        if (isDnSlotTaken(prevSlot)) {
          logAction('dn', 'Dienstnummer freigegeben', formatDnLabel(num), `Vorher: ${prevSlot.name || '—'} (ID: ${prevSlot.id || '—'})`);
        }
        delete state.dnSlots[num];
        const row = document.getElementById('dnRow_' + num);
        const nameInp = row?.querySelector('.dn-input-name');
        if (nameInp) nameInp.value = '';
      }
    } else {
      const emp = findEmployeeByPassport(newId);
      if (emp) {
        for (let i = 1; i <= MAX_DN; i++) {
          if (i === num) continue;
          const sl = state.dnSlots[i];
          if (sl && String(sl.id || '').trim().toLowerCase() === newId.toLowerCase()) {
            delete state.dnSlots[i];
            touchedNums.add(i);
          }
        }
        const alreadySame = prevSlot &&
          String(prevSlot.id || '').trim().toLowerCase() === String(emp.passport || '').trim().toLowerCase() &&
          parseDnNumber(emp.dn) === num;
        emp.dn = formatDnNumber(num);
        stampEmployeeEdit(emp, `${formatDnLabel(num)} zugewiesen`);
        state.dnSlots[num] = {
          id: emp.passport,
          name: emp.name,
          manualName: false,
          editedBy: getCurrentEditorName(),
          editedAt: fullTimestampString()
        };
        const row = document.getElementById('dnRow_' + num);
        const nameInp = row?.querySelector('.dn-input-name');
        if (nameInp) nameInp.value = emp.name;
        if (!alreadySame) {
          logAction('dn', 'Dienstnummer per ID zugewiesen', formatDnLabel(num), `${emp.name} (ID: ${emp.passport})`);
          showToast(`${formatDnLabel(num)} → ${emp.name} (ID: ${emp.passport}) zugewiesen`);
        }
      } else {
        const row = document.getElementById('dnRow_' + num);
        const curTypedName = row?.querySelector('.dn-input-name')?.value.trim() || '';
        const keepName = (prevSlot && prevSlot.manualName) ? prevSlot.name : curTypedName;
        state.dnSlots[num] = {
          id: newId,
          name: keepName,
          manualName: Boolean(keepName),
          editedBy: getCurrentEditorName(),
          editedAt: fullTimestampString()
        };
        if (!prevSlot || prevSlot.id !== newId) {
          logAction('dn', 'Dienstnummer manuell belegt (ID)', formatDnLabel(num), `ID: ${newId}${keepName ? ' • Name: ' + keepName : ''}`);
        }
      }
    }

    saveState();
    touchedNums.forEach(n => updateSingleDnDomSlot(n));
    refreshDnCounters();
    renderDnDatalist();
    renderStats();
    renderTable();
  }

  function commitDnNameChange(num, rawNameValue) {
    const newName = String(rawNameValue ?? '').trim();
    const row = document.getElementById('dnRow_' + num);
    const curId = (row?.querySelector('.dn-input-id')?.value || state.dnSlots[num]?.id || '').trim();

    const prevSlot = state.dnSlots[num];
    if (!newName && !curId) {
      if (isDnSlotTaken(prevSlot)) {
        logAction('dn', 'Dienstnummer freigegeben', formatDnLabel(num), `Vorher: ${prevSlot?.name || '—'} (ID: ${prevSlot?.id || '—'})`);
      }
      if (prevSlot?.id) {
        const prevEmp = findEmployeeByPassport(prevSlot.id);
        if (prevEmp && parseDnNumber(prevEmp.dn) === num) {
          prevEmp.dn = '';
          stampEmployeeEdit(prevEmp, 'Dienstnummer freigegeben');
        }
      }
      delete state.dnSlots[num];
    } else {
      const oldName = prevSlot?.name || '';
      state.dnSlots[num] = {
        id: curId,
        name: newName,
        manualName: Boolean(newName),
        editedBy: getCurrentEditorName(),
        editedAt: fullTimestampString()
      };
      if (curId) {
        const emp = findEmployeeByPassport(curId);
        if (emp) {
          emp.dn = formatDnNumber(num);
          stampEmployeeEdit(emp, `${formatDnLabel(num)} zugewiesen`);
        }
      }
      if (oldName !== newName) {
        logAction('dn', 'Dienstnummer-Name manuell gesetzt', formatDnLabel(num), `${oldName || '—'} → ${newName || '—'}${curId ? ' (ID: ' + curId + ')' : ''}`);
      }
    }

    saveState();
    updateSingleDnDomSlot(num);
    refreshDnCounters();
    renderStats();
    renderTable();
  }

  function clearDnSlot(num) {
    const prevSlot = state.dnSlots[num];
    if (isDnSlotTaken(prevSlot)) {
      logAction('dn', 'Dienstnummer freigegeben (✕)', formatDnLabel(num), `Vorher: ${prevSlot?.name || '—'}${prevSlot?.id ? ' (ID: ' + prevSlot.id + ')' : ''}`);
    }
    if (prevSlot?.id) {
      const emp = findEmployeeByPassport(prevSlot.id);
      if (emp && parseDnNumber(emp.dn) === num) {
        emp.dn = '';
        stampEmployeeEdit(emp, 'Dienstnummer freigegeben');
      }
    }
    delete state.dnSlots[num];
    const row = document.getElementById('dnRow_' + num);
    if (row) {
      const nInp = row.querySelector('.dn-input-name');
      const iInp = row.querySelector('.dn-input-id');
      if (nInp) nInp.value = '';
      if (iInp) iInp.value = '';
    }
    saveState();
    updateSingleDnDomSlot(num);
    refreshDnCounters();
    renderDnDatalist();
    renderStats();
    renderTable();
    showToast(`${formatDnLabel(num)} ist wieder frei`);
  }

  /* ------------------------------------------------------------------------
     Spreadsheet Inline Editing & Floating Popovers
     ------------------------------------------------------------------------ */
  const popover = document.getElementById('inlinePopover');

  function closePopover() {
    popover.classList.add('hidden');
    popover.innerHTML = '';
  }

  function positionPopoverNearCell(cell) {
    const rect = cell.getBoundingClientRect();
    popover.classList.remove('hidden');
    const pw = 264;
    const ph = Math.min(popover.offsetHeight || 320, 360);
    let left = rect.left;
    let top = rect.bottom + 4;
    if (left + pw > window.innerWidth - 10) {
      left = window.innerWidth - pw - 10;
    }
    if (left < 8) left = 8;
    if (top + ph > window.innerHeight - 10) {
      top = Math.max(8, rect.top - ph - 4);
    }
    popover.style.left = left + 'px';
    popover.style.top = top + 'px';
  }

  function startInlineTextEdit(td, emp, field) {
    if (td.querySelector('input')) return;
    closePopover();
    const oldVal = emp[field] || '';
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'inline-cell-input';
    input.value = oldVal;
    td.textContent = '';
    td.appendChild(input);
    input.focus();
    input.select();

    let finished = false;
    function commit(save) {
      if (finished) return;
      finished = true;
      if (save) {
        const nextVal = input.value.trim();
        if (nextVal !== oldVal) {
          const fieldLabels = {
            passport: 'Reisepassnr. (ID)',
            dn: 'Dienstnummer (DN)',
            name: 'Name',
            phone: 'Tel. Nr.',
            hireDate: 'Einstellung',
            promoDate: 'Letzte Rangänderung'
          };
          const prevPassport = emp.passport;
          const prevDn = emp.dn;
          const targetLabel = emp.name || emp.passport || 'Mitarbeiter';
          emp[field] = nextVal;
          stampEmployeeEdit(emp, `${fieldLabels[field] || field} geändert`);
          if (field === 'passport' || field === 'dn' || field === 'name') {
            syncEmployeeToDnSystem(emp, prevPassport, prevDn);
          }
          logAction('employee', `${fieldLabels[field] || field} direkt geändert`, targetLabel, `${oldVal || '—'} → ${emp[field] || '—'}`);
          saveState();
        }
      }
      renderAll();
    }

    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        commit(true);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        commit(false);
      }
    });
    input.addEventListener('blur', () => commit(true));
  }

  function openDeptPickerPopover(td, emp, slot) {
    function renderBadgePopoverList(filterText) {
      const q = (filterText || '').toLowerCase();
      const listEl = popover.querySelector('.popover-list');
      let html = `<div class="popover-option clear-opt" data-pick-badge="">✕ Leer / Entfernen</div>`;
      state.badges
        .filter(b => !q || b.name.toLowerCase().includes(q))
        .forEach(b => {
          html += `
            <div class="popover-option"
                 data-pick-badge="${escapeHtml(b.name)}"
                 style="background:${escapeHtml(b.bg)};color:${escapeHtml(b.fg)}">
              ${escapeHtml(b.name)}
            </div>
          `;
        });
      listEl.innerHTML = html;
    }

    popover.innerHTML = `
      <div class="popover-header">
        <input type="text" id="popBadgeSearch" placeholder="Abteilung / Rolle suchen..." autocomplete="off" />
      </div>
      <div class="popover-list"></div>
      <div class="popover-footer">
        <div class="popover-quick-create">
          <input type="text" id="popNewBadgeName" placeholder="Neu erstellen..." />
          <button type="button" class="color-swatch-btn swatch-sm" id="popNewBadgeColor" data-color="#2ca05a" title="Farbe wählen"></button>
          <button type="button" id="popCreateBadgeBtn" class="btn btn-primary btn-sm">＋</button>
        </div>
      </div>
    `;

    renderBadgePopoverList('');
    positionPopoverNearCell(td);
    initColorSwatch(document.getElementById('popNewBadgeColor'), '#2ca05a');

    const searchInp = document.getElementById('popBadgeSearch');
    searchInp.focus();
    searchInp.addEventListener('input', () => renderBadgePopoverList(searchInp.value));

    popover.querySelector('.popover-list').addEventListener('click', e => {
      const opt = e.target.closest('[data-pick-badge]');
      if (!opt) return;
      const chosen = opt.getAttribute('data-pick-badge');
      if (!Array.isArray(emp.depts)) emp.depts = ['', '', ''];
      const oldBadge = emp.depts[slot] || '';
      if (oldBadge !== chosen) {
        emp.depts[slot] = chosen;
        stampEmployeeEdit(emp, `Abteilung geändert (Slot ${slot + 1})`);
        logAction('employee', `Abteilung / Rolle geändert (Slot ${slot + 1})`, emp.name, `${oldBadge || 'Leer'} → ${chosen || 'Leer'}`);
        saveState();
      }
      closePopover();
      renderAll();
    });

    document.getElementById('popCreateBadgeBtn').addEventListener('click', () => {
      const newName = document.getElementById('popNewBadgeName').value.trim();
      const newBg = document.getElementById('popNewBadgeColor').value;
      if (!newName) return;
      if (!state.badges.some(b => b.name.toLowerCase() === newName.toLowerCase())) {
        state.badges.push({
          name: newName,
          bg: newBg,
          fg: getContrastTextColor(newBg),
          statGroup: guessStatGroup(newName)
        });
        logAction('structure', 'Neues Abteilungs-Badge erstellt', newName, `Farbe: ${newBg.toUpperCase()}`);
      }
      if (!Array.isArray(emp.depts)) emp.depts = ['', '', ''];
      const oldBadge = emp.depts[slot] || '';
      emp.depts[slot] = newName;
      stampEmployeeEdit(emp, `Abteilung ${newName} zugewiesen`);
      logAction('employee', `Abteilung / Rolle zugewiesen (Slot ${slot + 1})`, emp.name, `${oldBadge || 'Leer'} → ${newName}`);
      saveState();
      closePopover();
      renderAll();
      showToast(`Abteilung "${newName}" erstellt & zugewiesen`);
    });
  }

  function openRankPickerPopover(td, emp) {
    function renderRankList(filterText) {
      const q = (filterText || '').toLowerCase();
      const listEl = popover.querySelector('.popover-list');
      let html = '';
      const sortedRanks = [...state.ranks].sort((a, b) => b.order - a.order);
      sortedRanks
        .filter(r => !q || r.label.toLowerCase().includes(q))
        .forEach(r => {
          const cat = state.categories.find(c => c.id === r.categoryId);
          const bg = cat ? cat.bg : '#333842';
          const fg = cat ? cat.fg : '#ffffff';
          html += `
            <div class="popover-option"
                 data-pick-rank="${escapeHtml(r.label)}"
                 data-rank-cat="${escapeHtml(r.categoryId)}"
                 style="background:${escapeHtml(bg)};color:${escapeHtml(fg)};text-align:left;">
              ${escapeHtml(r.label)}
            </div>
          `;
        });
      listEl.innerHTML = html;
    }

    popover.innerHTML = `
      <div class="popover-header">
        <input type="text" id="popRankSearch" placeholder="Rang suchen..." autocomplete="off" />
      </div>
      <div class="popover-list"></div>
    `;
    renderRankList('');
    positionPopoverNearCell(td);

    const searchInp = document.getElementById('popRankSearch');
    searchInp.focus();
    searchInp.addEventListener('input', () => renderRankList(searchInp.value));

    popover.querySelector('.popover-list').addEventListener('click', e => {
      const opt = e.target.closest('[data-pick-rank]');
      if (!opt) return;
      const newRank = opt.getAttribute('data-pick-rank');
      const newCat = opt.getAttribute('data-rank-cat');
      if (emp.rank !== newRank) {
        const oldRank = emp.rank;
        emp.rank = newRank;
        if (newCat) emp.categoryId = newCat;
        emp.promoDate = todayString();
        stampEmployeeEdit(emp, `Rang auf ${newRank} geändert`);
        logAction('employee', 'Rang geändert', emp.name, `${oldRank || '—'} → ${newRank}`);
        saveState();
        showToast(`${emp.name}: Rang geändert auf ${newRank}`);
      }
      closePopover();
      renderAll();
    });
  }

  function openCounterPopover(td, emp, field) {
    const label = field === 'strikes' ? 'Strikes' : 'Urlaub';
    const presets = ['0/3', '1/3', '2/3', '3/3'];
    popover.innerHTML = `
      <div class="popover-header">
        <strong style="font-size:12px;color:#dbe4f0;">${label} für ${escapeHtml(emp.name)}</strong>
      </div>
      <div class="popover-list">
        ${presets.map(p => `<div class="popover-option clear-opt" data-pick-val="${p}">${p}</div>`).join('')}
      </div>
      <div class="popover-footer">
        <div class="popover-quick-create">
          <input type="text" id="popCustomCounter" value="${escapeHtml(emp[field] || '0/3')}" placeholder="Eigener Wert..." />
          <button type="button" id="popSaveCounterBtn" class="btn btn-primary btn-sm">OK</button>
        </div>
      </div>
    `;
    positionPopoverNearCell(td);

    popover.querySelector('.popover-list').addEventListener('click', e => {
      const opt = e.target.closest('[data-pick-val]');
      if (!opt) return;
      const oldVal = emp[field] || '0/3';
      const nextVal = opt.getAttribute('data-pick-val');
      if (oldVal !== nextVal) {
        emp[field] = nextVal;
        stampEmployeeEdit(emp, `${label} auf ${nextVal} geändert`);
        logAction('employee', `${label} geändert`, emp.name, `${oldVal} → ${nextVal}`);
        saveState();
      }
      closePopover();
      renderAll();
    });

    const saveCustom = () => {
      const oldVal = emp[field] || '0/3';
      const nextVal = document.getElementById('popCustomCounter').value.trim() || '0/3';
      if (oldVal !== nextVal) {
        emp[field] = nextVal;
        stampEmployeeEdit(emp, `${label} auf ${nextVal} geändert`);
        logAction('employee', `${label} geändert`, emp.name, `${oldVal} → ${nextVal}`);
        saveState();
      }
      closePopover();
      renderAll();
    };
    document.getElementById('popSaveCounterBtn').addEventListener('click', saveCustom);
    document.getElementById('popCustomCounter').addEventListener('keydown', e => {
      if (e.key === 'Enter') saveCustom();
    });
  }

  function getContrastTextColor(hex) {
    const clean = String(hex || '#000000').replace('#', '');
    if (clean.length !== 6) return '#ffffff';
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 155 ? '#111111' : '#ffffff';
  }

  function guessStatGroup(badgeName) {
    const upper = badgeName.toUpperCase();
    for (const sd of state.statDepts) {
      if (upper.includes(sd.name.toUpperCase()) || upper.includes(sd.id.toUpperCase())) {
        if (!upper.includes('CURATOR')) return sd.id;
      }
    }
    return '';
  }

  /* ------------------------------------------------------------------------
     Employee Add / Edit Modal
     ------------------------------------------------------------------------ */
  const employeeModal = document.getElementById('employeeModal');

  function populateEmployeeFormSelects() {
    // Ranks
    const rankSel = document.getElementById('empRank');
    const sortedRanks = [...state.ranks].sort((a, b) => b.order - a.order);
    rankSel.innerHTML = sortedRanks
      .map(r => `<option value="${escapeHtml(r.label)}" data-cat="${escapeHtml(r.categoryId)}">${escapeHtml(r.label)}</option>`)
      .join('');

    // Categories
    const catSel = document.getElementById('empCategory');
    catSel.innerHTML = state.categories
      .map(c => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`)
      .join('');

    // 3 Dept dropdowns
    const deptOpts = `<option value="">— Leer —</option>` +
      state.badges.map(b => `<option value="${escapeHtml(b.name)}">${escapeHtml(b.name)}</option>`).join('');
    for (let i = 0; i < 3; i++) {
      document.getElementById('empDept' + i).innerHTML = deptOpts;
    }
  }

  function renderEmployeeModalModules(checkedMap) {
    const grid = document.getElementById('empModulesGrid');
    grid.innerHTML = state.modules.map(mod => {
      const isChecked = !!(checkedMap && checkedMap[mod.id]);
      return `
        <label class="module-toggle-pill ${isChecked ? 'is-checked' : 'is-unchecked'}" title="${escapeHtml(mod.desc || mod.short)}">
          <input type="checkbox" data-form-mod="${escapeHtml(mod.id)}" ${isChecked ? 'checked' : ''} />
          <span>${escapeHtml(mod.short)}</span>
        </label>
      `;
    }).join('');

    grid.querySelectorAll('.module-toggle-pill').forEach(pill => {
      pill.addEventListener('click', e => {
        if (e.target.tagName !== 'INPUT') {
          e.preventDefault();
          const cb = pill.querySelector('input');
          cb.checked = !cb.checked;
          pill.classList.toggle('is-checked', cb.checked);
          pill.classList.toggle('is-unchecked', !cb.checked);
        }
      });
    });
  }

  function openAddEmployeeModal(presetCategoryId) {
    closePopover();
    populateEmployeeFormSelects();

    document.getElementById('employeeModalTitle').textContent = 'Mitarbeiter hinzufügen';
    document.getElementById('empId').value = '';
    document.getElementById('empPassport').value = '';
    document.getElementById('empDn').value = '';
    document.getElementById('empName').value = '';
    document.getElementById('empPhone').value = '';
    document.getElementById('empVacation').value = '0/3';
    document.getElementById('empStrikes').value = '0/3';
    document.getElementById('empHireDate').value = todayString();
    document.getElementById('empPromoDate').value = todayString();

    const targetCat = presetCategoryId || (state.categories[state.categories.length - 1]?.id || 'officer');
    document.getElementById('empCategory').value = targetCat;

    // Pick default rank in that category
    const ranksInCat = state.ranks.filter(r => r.categoryId === targetCat).sort((a, b) => b.order - a.order);
    if (ranksInCat.length > 0) {
      document.getElementById('empRank').value = ranksInCat[ranksInCat.length - 1].label;
    }

    for (let i = 0; i < 3; i++) {
      document.getElementById('empDept' + i).value = '';
    }

    renderEmployeeModalModules({});
    document.getElementById('deleteEmpFromModalBtn').classList.add('hidden');
    employeeModal.classList.remove('hidden');
    document.getElementById('empPassport').focus();
  }

  function openEditEmployeeModal(empId) {
    const emp = state.employees.find(e => e.id === empId);
    if (!emp) return;
    closePopover();
    populateEmployeeFormSelects();

    // Ensure current rank & badges exist in select options even if custom
    const rankSel = document.getElementById('empRank');
    if (emp.rank && !Array.from(rankSel.options).some(o => o.value === emp.rank)) {
      rankSel.insertAdjacentHTML('afterbegin', `<option value="${escapeHtml(emp.rank)}">${escapeHtml(emp.rank)}</option>`);
    }

    document.getElementById('employeeModalTitle').textContent = `Mitarbeiter bearbeiten – ${emp.name}`;
    document.getElementById('empId').value = emp.id;
    document.getElementById('empPassport').value = emp.passport || '';
    document.getElementById('empDn').value = emp.dn || '';
    document.getElementById('empName').value = emp.name || '';
    rankSel.value = emp.rank || '';
    document.getElementById('empCategory').value = emp.categoryId || state.categories[0].id;
    document.getElementById('empPhone').value = emp.phone || '';
    document.getElementById('empVacation').value = emp.vacation || '0/3';
    document.getElementById('empStrikes').value = emp.strikes || '0/3';
    document.getElementById('empHireDate').value = emp.hireDate || '';
    document.getElementById('empPromoDate').value = emp.promoDate || '';

    for (let i = 0; i < 3; i++) {
      const val = (emp.depts && emp.depts[i]) ? emp.depts[i] : '';
      const sel = document.getElementById('empDept' + i);
      if (val && !Array.from(sel.options).some(o => o.value === val)) {
        sel.insertAdjacentHTML('beforeend', `<option value="${escapeHtml(val)}">${escapeHtml(val)}</option>`);
      }
      sel.value = val;
    }

    renderEmployeeModalModules(emp.modules || {});
    document.getElementById('deleteEmpFromModalBtn').classList.remove('hidden');
    employeeModal.classList.remove('hidden');
  }

  /* ------------------------------------------------------------------------
     Configuration Modal (Badges, Stat Depts, Ranks, Categories, Modules, Header)
     ------------------------------------------------------------------------ */
  const configModal = document.getElementById('configModal');

  function openConfigModal(initialTab) {
    closePopover();
    renderConfigAll();
    configModal.classList.remove('hidden');
    if (initialTab) switchConfigTab(initialTab);
  }

  function switchConfigTab(tabId) {
    document.querySelectorAll('.config-tab').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });
    document.querySelectorAll('.tab-pane').forEach(pane => {
      const isMatch = pane.id === tabId;
      pane.classList.toggle('active', isMatch);
      pane.classList.toggle('hidden', !isMatch);
    });
  }

  function renderConfigAll() {
    renderConfigBadgesAndStatDepts();
    renderConfigRanksAndCats();
    renderConfigModules();
    renderConfigGeneral();
  }

  function renderConfigBadgesAndStatDepts() {
    const statGroupOpts = `<option value="">(Keine Statistik-Box)</option>` +
      state.statDepts.map(s => `<option value="${escapeHtml(s.id)}">Zählt für: ${escapeHtml(s.name)}</option>`).join('');
    document.getElementById('newBadgeStatGroup').innerHTML = statGroupOpts;

    const badgesList = document.getElementById('badgesConfigList');
    badgesList.innerHTML = state.badges.map((b, idx) => `
      <div class="config-list-item" data-badge-idx="${idx}">
        <span class="badge-preview-chip" style="background:${escapeHtml(b.bg)};color:${escapeHtml(b.fg)}">${escapeHtml(b.name)}</span>
        <input type="text" class="cfg-badge-name" value="${escapeHtml(b.name)}" style="flex:1;min-width:110px" />
        <button type="button" class="color-swatch-btn swatch-sm cfg-badge-bg" data-color="${escapeHtml(b.bg)}" title="Hintergrundfarbe"></button>
        <button type="button" class="color-swatch-btn swatch-sm cfg-badge-fg" data-color="${escapeHtml(b.fg)}" title="Textfarbe"></button>
        <select class="cfg-badge-stat" style="width:135px">
          <option value="">Keine Box</option>
          ${state.statDepts.map(s => `<option value="${escapeHtml(s.id)}" ${b.statGroup === s.id ? 'selected' : ''}>→ ${escapeHtml(s.name)}</option>`).join('')}
        </select>
        <button type="button" class="icon-btn cfg-del-badge" title="Badge löschen">🗑</button>
      </div>
    `).join('');

    // Bind live changes for badges
    badgesList.querySelectorAll('.config-list-item').forEach(row => {
      const idx = parseInt(row.getAttribute('data-badge-idx'), 10);
      const badge = state.badges[idx];
      const chip = row.querySelector('.badge-preview-chip');

      row.querySelector('.cfg-badge-name').addEventListener('change', e => {
        const oldName = badge.name;
        const newName = e.target.value.trim();
        if (!newName || newName === oldName) { e.target.value = oldName; return; }
        badge.name = newName;
        chip.textContent = newName;
        state.employees.forEach(emp => {
          emp.depts = (emp.depts || []).map(d => d === oldName ? newName : d);
        });
        logAction('structure', 'Abteilungs-Badge umbenannt', newName, `${oldName} → ${newName}`);
        saveState();
        renderAll();
      });

      initColorSwatch(row.querySelector('.cfg-badge-bg'), badge.bg, hex => {
        badge.bg = hex;
        chip.style.background = hex;
        logDebouncedColorChange('badge_bg_' + idx, 'structure', 'Badge-Hintergrundfarbe geändert', badge.name, hex);
        saveState();
        renderAll();
      });

      initColorSwatch(row.querySelector('.cfg-badge-fg'), badge.fg, hex => {
        badge.fg = hex;
        chip.style.color = hex;
        logDebouncedColorChange('badge_fg_' + idx, 'structure', 'Badge-Textfarbe geändert', badge.name, hex);
        saveState();
        renderAll();
      });

      row.querySelector('.cfg-badge-stat').addEventListener('change', e => {
        badge.statGroup = e.target.value;
        logAction('structure', 'Badge-Statistikzuordnung geändert', badge.name, `Zählt für: ${badge.statGroup || 'Keine Box'}`);
        saveState();
        renderAll();
      });

      row.querySelector('.cfg-del-badge').addEventListener('click', () => {
        closeColorPicker();
        const delName = badge.name;
        state.badges.splice(idx, 1);
        logAction('structure', 'Abteilungs-Badge gelöscht', delName, 'Aus Struktur entfernt');
        saveState();
        renderConfigBadgesAndStatDepts();
        renderAll();
      });
    });

    // Stat Depts List
    const statList = document.getElementById('statDeptsConfigList');
    statList.innerHTML = state.statDepts.map((sd, idx) => `
      <div class="config-list-item" data-sd-idx="${idx}">
        <span class="badge-preview-chip" style="background:${escapeHtml(sd.bg)};color:${escapeHtml(sd.fg)};min-width:75px">${escapeHtml(sd.name)}</span>
        <input type="text" class="cfg-sd-name" value="${escapeHtml(sd.name)}" style="flex:1" />
        <button type="button" class="color-swatch-btn swatch-sm cfg-sd-bg" data-color="${escapeHtml(sd.bg)}" title="Hintergrund"></button>
        <button type="button" class="color-swatch-btn swatch-sm cfg-sd-fg" data-color="${escapeHtml(sd.fg)}" title="Textfarbe"></button>
        <button type="button" class="icon-btn cfg-del-sd" title="Statistik-Box löschen">🗑</button>
      </div>
    `).join('');

    statList.querySelectorAll('.config-list-item').forEach(row => {
      const idx = parseInt(row.getAttribute('data-sd-idx'), 10);
      const sd = state.statDepts[idx];
      const chip = row.querySelector('.badge-preview-chip');

      row.querySelector('.cfg-sd-name').addEventListener('change', e => {
        const oldName = sd.name;
        const val = e.target.value.trim();
        if (!val || val === oldName) { e.target.value = sd.name; return; }
        sd.name = val;
        chip.textContent = val;
        logAction('structure', 'Statistik-Box umbenannt', val, `${oldName} → ${val}`);
        saveState();
        renderConfigBadgesAndStatDepts();
        renderAll();
      });

      initColorSwatch(row.querySelector('.cfg-sd-bg'), sd.bg, hex => {
        sd.bg = hex;
        chip.style.background = hex;
        logDebouncedColorChange('sd_bg_' + idx, 'structure', 'Statistik-Box Farbe geändert', sd.name, hex);
        saveState();
        renderAll();
      });

      initColorSwatch(row.querySelector('.cfg-sd-fg'), sd.fg, hex => {
        sd.fg = hex;
        chip.style.color = hex;
        logDebouncedColorChange('sd_fg_' + idx, 'structure', 'Statistik-Box Textfarbe geändert', sd.name, hex);
        saveState();
        renderAll();
      });

      row.querySelector('.cfg-del-sd').addEventListener('click', () => {
        closeColorPicker();
        const removedId = sd.id;
        const removedName = sd.name;
        state.statDepts.splice(idx, 1);
        state.badges.forEach(b => { if (b.statGroup === removedId) b.statGroup = ''; });
        logAction('structure', 'Statistik-Box gelöscht', removedName, 'Aus Dashboard entfernt');
        saveState();
        renderConfigBadgesAndStatDepts();
        renderAll();
      });
    });
  }

  function renderConfigRanksAndCats() {
    document.getElementById('newRankCat').innerHTML = state.categories
      .map(c => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`)
      .join('');

    const sortedRanks = [...state.ranks].sort((a, b) => b.order - a.order);
    state.ranks = sortedRanks;

    const ranksList = document.getElementById('ranksConfigList');
    ranksList.innerHTML = state.ranks.map((r, idx) => `
      <div class="config-list-item" data-rank-idx="${idx}">
        <input type="number" class="cfg-rank-order" value="${r.order}" style="width:58px" title="Sortier-Nummer" />
        <input type="text" class="cfg-rank-label" value="${escapeHtml(r.label)}" style="flex:1" />
        <select class="cfg-rank-cat" style="width:140px">
          ${state.categories.map(c => `<option value="${escapeHtml(c.id)}" ${r.categoryId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
        </select>
        <button type="button" class="icon-btn cfg-del-rank" title="Rang löschen">🗑</button>
      </div>
    `).join('');

    ranksList.querySelectorAll('.config-list-item').forEach(row => {
      const idx = parseInt(row.getAttribute('data-rank-idx'), 10);
      const rk = state.ranks[idx];

      row.querySelector('.cfg-rank-order').addEventListener('change', e => {
        const oldOrder = rk.order;
        rk.order = parseInt(e.target.value, 10) || 0;
        logAction('structure', 'Rang-Sortiernummer geändert', rk.label, `${oldOrder} → ${rk.order}`);
        saveState();
        renderConfigRanksAndCats();
        renderAll();
      });

      row.querySelector('.cfg-rank-label').addEventListener('change', e => {
        const oldLabel = rk.label;
        const newLabel = e.target.value.trim();
        if (!newLabel || newLabel === oldLabel) { e.target.value = oldLabel; return; }
        rk.label = newLabel;
        state.employees.forEach(emp => {
          if (emp.rank === oldLabel) emp.rank = newLabel;
        });
        logAction('structure', 'Rang umbenannt', newLabel, `${oldLabel} → ${newLabel}`);
        saveState();
        renderAll();
      });

      row.querySelector('.cfg-rank-cat').addEventListener('change', e => {
        rk.categoryId = e.target.value;
        const catObj = state.categories.find(c => c.id === rk.categoryId);
        state.employees.forEach(emp => {
          if (emp.rank === rk.label) emp.categoryId = rk.categoryId;
        });
        logAction('structure', 'Rang-Hauptgruppe geändert', rk.label, `Neuer Bereich: ${catObj ? catObj.name : rk.categoryId}`);
        saveState();
        renderAll();
      });

      row.querySelector('.cfg-del-rank').addEventListener('click', () => {
        const delLabel = rk.label;
        state.ranks.splice(idx, 1);
        logAction('structure', 'Rang gelöscht', delLabel, 'Aus Rangliste entfernt');
        saveState();
        renderConfigRanksAndCats();
        renderAll();
      });
    });

    // Categories List
    const catsList = document.getElementById('catsConfigList');
    catsList.innerHTML = state.categories.map((c, idx) => `
      <div class="config-list-item" data-cat-idx="${idx}">
        <span class="badge-preview-chip" style="background:${escapeHtml(c.bg)};color:${escapeHtml(c.fg)}">${escapeHtml(c.name)}</span>
        <input type="text" class="cfg-cat-name" value="${escapeHtml(c.name)}" style="flex:1" />
        <button type="button" class="color-swatch-btn swatch-sm cfg-cat-bg" data-color="${escapeHtml(c.bg)}" title="Balkenfarbe"></button>
        <button type="button" class="color-swatch-btn swatch-sm cfg-cat-fg" data-color="${escapeHtml(c.fg)}" title="Textfarbe"></button>
        <button type="button" class="icon-btn cfg-up-cat" title="Nach oben" ${idx === 0 ? 'disabled' : ''}>▲</button>
        <button type="button" class="icon-btn cfg-dn-cat" title="Nach unten" ${idx === state.categories.length - 1 ? 'disabled' : ''}>▼</button>
        <button type="button" class="icon-btn cfg-del-cat" title="Bereich löschen">🗑</button>
      </div>
    `).join('');

    catsList.querySelectorAll('.config-list-item').forEach(row => {
      const idx = parseInt(row.getAttribute('data-cat-idx'), 10);
      const cat = state.categories[idx];
      const chip = row.querySelector('.badge-preview-chip');

      row.querySelector('.cfg-cat-name').addEventListener('change', e => {
        const oldName = cat.name;
        const val = e.target.value.trim();
        if (!val || val === oldName) { e.target.value = cat.name; return; }
        cat.name = val;
        chip.textContent = val;
        logAction('structure', 'Hauptgruppe umbenannt', val, `${oldName} → ${val}`);
        saveState();
        renderConfigRanksAndCats();
        renderAll();
      });

      initColorSwatch(row.querySelector('.cfg-cat-bg'), cat.bg, hex => {
        cat.bg = hex;
        chip.style.background = hex;
        logDebouncedColorChange('cat_bg_' + idx, 'structure', 'Hauptgruppen-Farbe geändert', cat.name, hex);
        saveState();
        renderAll();
      });

      initColorSwatch(row.querySelector('.cfg-cat-fg'), cat.fg, hex => {
        cat.fg = hex;
        chip.style.color = hex;
        logDebouncedColorChange('cat_fg_' + idx, 'structure', 'Hauptgruppen-Textfarbe geändert', cat.name, hex);
        saveState();
        renderAll();
      });

      row.querySelector('.cfg-up-cat').addEventListener('click', () => {
        if (idx > 0) {
          const tmp = state.categories[idx - 1];
          state.categories[idx - 1] = state.categories[idx];
          state.categories[idx] = tmp;
          saveState();
          renderConfigRanksAndCats();
          renderAll();
        }
      });

      row.querySelector('.cfg-dn-cat').addEventListener('click', () => {
        if (idx < state.categories.length - 1) {
          const tmp = state.categories[idx + 1];
          state.categories[idx + 1] = state.categories[idx];
          state.categories[idx] = tmp;
          saveState();
          renderConfigRanksAndCats();
          renderAll();
        }
      });

      row.querySelector('.cfg-del-cat').addEventListener('click', async () => {
        if (state.categories.length <= 1) {
          showToast('Mindestens ein Bereich muss bestehen bleiben.');
          return;
        }
        const countInCat = state.employees.filter(e => e.categoryId === cat.id).length;
        if (countInCat > 0) {
          const ok = await showConfirmDialog({
            title: 'Bereich entfernen',
            messageHtml: `Im Bereich <strong>${escapeHtml(cat.name)}</strong> befinden sich <strong>${countInCat} Mitarbeiter</strong>. Sie werden automatisch in den nächsten Bereich verschoben.`,
            confirmText: 'Bereich entfernen',
            variant: 'warn'
          });
          if (!ok) return;
        }
        closeColorPicker();
        const delCatName = cat.name;
        state.categories.splice(idx, 1);
        const fallbackId = state.categories[0].id;
        state.employees.forEach(e => { if (e.categoryId === cat.id) e.categoryId = fallbackId; });
        state.ranks.forEach(r => { if (r.categoryId === cat.id) r.categoryId = fallbackId; });
        logAction('structure', 'Hauptgruppe gelöscht', delCatName, `Mitarbeiter verschoben (${countInCat})`);
        saveState();
        renderConfigRanksAndCats();
        renderAll();
      });
    });
  }

  function renderConfigModules() {
    const modList = document.getElementById('modulesConfigList');
    modList.innerHTML = state.modules.map((m, idx) => `
      <div class="config-list-item" data-mod-idx="${idx}">
        <span class="badge-preview-chip" style="background:#173054;color:#fff;min-width:68px">${escapeHtml(m.short)}</span>
        <input type="text" class="cfg-mod-short" value="${escapeHtml(m.short)}" style="width:95px" placeholder="Kürzel" />
        <input type="text" class="cfg-mod-desc" value="${escapeHtml(m.desc || '')}" style="flex:1" placeholder="Beschreibung (Tooltip)" />
        <button type="button" class="icon-btn cfg-up-mod" title="Links / Hoch" ${idx === 0 ? 'disabled' : ''}>◀</button>
        <button type="button" class="icon-btn cfg-dn-mod" title="Rechts / Runter" ${idx === state.modules.length - 1 ? 'disabled' : ''}>▶</button>
        <button type="button" class="icon-btn cfg-del-mod" title="Spalte löschen">🗑</button>
      </div>
    `).join('');

    modList.querySelectorAll('.config-list-item').forEach(row => {
      const idx = parseInt(row.getAttribute('data-mod-idx'), 10);
      const mod = state.modules[idx];
      const chip = row.querySelector('.badge-preview-chip');

      row.querySelector('.cfg-mod-short').addEventListener('change', e => {
        const oldShort = mod.short;
        const val = e.target.value.trim();
        if (!val || val === oldShort) { e.target.value = mod.short; return; }
        mod.short = val;
        chip.textContent = val;
        logAction('structure', 'Ausbildungs-Spalte umbenannt', val, `${oldShort} → ${val}`);
        saveState();
        renderAll();
      });

      row.querySelector('.cfg-mod-desc').addEventListener('change', e => {
        mod.desc = e.target.value.trim();
        saveState();
        renderAll();
      });

      row.querySelector('.cfg-up-mod').addEventListener('click', () => {
        if (idx > 0) {
          const tmp = state.modules[idx - 1];
          state.modules[idx - 1] = state.modules[idx];
          state.modules[idx] = tmp;
          saveState();
          renderConfigModules();
          renderAll();
        }
      });

      row.querySelector('.cfg-dn-mod').addEventListener('click', () => {
        if (idx < state.modules.length - 1) {
          const tmp = state.modules[idx + 1];
          state.modules[idx + 1] = state.modules[idx];
          state.modules[idx] = tmp;
          saveState();
          renderConfigModules();
          renderAll();
        }
      });

      row.querySelector('.cfg-del-mod').addEventListener('click', async () => {
        const ok = await showConfirmDialog({
          title: 'Ausbildungs-Spalte entfernen',
          messageHtml: `Möchtest du die Spalte <strong>${escapeHtml(mod.short)}</strong> wirklich aus der Tabelle entfernen?`,
          confirmText: 'Spalte entfernen',
          variant: 'danger'
        });
        if (!ok) return;
        const delShort = mod.short;
        state.modules.splice(idx, 1);
        logAction('structure', 'Ausbildungs-Spalte entfernt', delShort, 'Spalte aus Tabelle gelöscht');
        saveState();
        renderConfigModules();
        renderAll();
      });
    });
  }

  function renderConfigGeneral() {
    document.getElementById('cfgTitle').value = state.settings.title || 'LSPD';
    document.getElementById('cfgSubtitle').value = state.settings.subtitle || 'Mitarbeiterliste';
    document.getElementById('cfgMausText').value = state.settings.mausText || 'Mausparkplatz';
  }

  /* ------------------------------------------------------------------------
     Access Control, Login & Supabase Cloud Sync (GitHub Pages Live Storage)
     ------------------------------------------------------------------------ */
  const authModal = document.getElementById('authModal');
  const accessModal = document.getElementById('accessModal');

  function getActiveCloudCredentials() {
    const ext = window.LSPD_CLOUD_CONFIG || {};
    if (ext.supabaseUrl && ext.supabaseAnonKey) {
      return { url: String(ext.supabaseUrl).trim(), key: String(ext.supabaseAnonKey).trim(), fromFile: true };
    }
    try {
      const saved = JSON.parse(localStorage.getItem(CLOUD_CFG_STORAGE_KEY) || 'null');
      if (saved && saved.url && saved.key) {
        return { url: String(saved.url).trim(), key: String(saved.key).trim(), fromFile: false };
      }
    } catch (e) {}
    return null;
  }

  async function initCloudAndAuth() {
    const creds = getActiveCloudCredentials();
    document.getElementById('sqlSetupPreview').textContent = SUPABASE_SETUP_SQL;

    if (creds && window.supabase && typeof window.supabase.createClient === 'function') {
      await connectToSupabase(creds.url, creds.key, false);
    } else {
      // Local Mode: restore saved local session or default to Admin so local owner can work right away
      try {
        const savedSess = JSON.parse(localStorage.getItem(LOCAL_SESSION_KEY) || 'null');
        if (savedSess && savedSess.role) {
          currentSession = { ...savedSess, isCloud: false };
        }
      } catch (e) {}
      renderAll();
    }
  }

  async function connectToSupabase(url, key, showSuccessToast) {
    try {
      if (!window.supabase || typeof window.supabase.createClient !== 'function') {
        throw new Error('Supabase SDK konnte nicht geladen werden (Internetverbindung prüfen).');
      }
      if (supabaseChannel && supabaseClient) {
        supabaseClient.removeChannel(supabaseChannel);
        supabaseChannel = null;
      }
      if (supabaseLogsChannel && supabaseClient) {
        supabaseClient.removeChannel(supabaseLogsChannel);
        supabaseLogsChannel = null;
      }

      supabaseClient = window.supabase.createClient(url, key);

      // Default to Read-Only Viewer until authenticated & verified in lspd_permissions
      currentSession = {
        role: 'viewer',
        ident: '',
        displayName: 'Besucher',
        canEditStructure: false,
        isCloud: true,
        isPreview: false
      };

      // 1. Load live shared state from public.lspd_state
      const { data: stateRow, error: stateErr } = await supabaseClient
        .from('lspd_state')
        .select('payload, updated_at')
        .eq('id', 'main')
        .maybeSingle();

      if (stateErr) {
        throw new Error(stateErr.message + ' (Hast du den SQL-Setup-Code im Supabase SQL Editor ausgeführt?)');
      }

      if (stateRow && stateRow.payload && Array.isArray(stateRow.payload.categories)) {
        state = stateRow.payload;
        if (!state.dnSlots) state.dnSlots = {};
        if (!Array.isArray(state.archivedEmployees)) state.archivedEmployees = [];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }

      // 2. Subscribe to live Realtime updates for all visitors
      supabaseChannel = supabaseClient
        .channel('lspd_live_sync')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'lspd_state', filter: 'id=eq.main' }, payload => {
          const nextRow = payload.new;
          if (!nextRow || !nextRow.payload) return;
          if (nextRow.updated_at && nextRow.updated_at === ignoreNextRealtimeTs) return;
          if (Array.isArray(nextRow.payload.categories)) {
            state = nextRow.payload;
            if (!state.dnSlots) state.dnSlots = {};
            if (!Array.isArray(state.archivedEmployees)) state.archivedEmployees = [];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            renderAll();
          }
        })
        .subscribe();

      // 3. Check current auth session & role
      const { data: sessionData } = await supabaseClient.auth.getSession();
      await applyCloudUserSession(sessionData?.session?.user || null);

      supabaseClient.auth.onAuthStateChange(async (_event, session) => {
        await applyCloudUserSession(session?.user || null);
      });

      if (showSuccessToast) {
        showToast('☁️ Mit Supabase Cloud-Datenbank verbunden!');
      }
      renderAccessModalContent();
      return true;
    } catch (err) {
      console.warn('Supabase connection failed:', err);
      supabaseClient = null;
      currentSession.isCloud = false;
      renderAll();
      showAlertDialog({
        title: 'Cloud-Verbindung fehlgeschlagen',
        messageHtml: escapeHtml(err.message || String(err)),
        variant: 'danger'
      });
      return false;
    }
  }

  async function applyCloudUserSession(user) {
    if (!supabaseClient) return;
    if (!user || !user.email) {
      currentSession = {
        role: 'viewer',
        ident: '',
        displayName: 'Besucher',
        canEditStructure: false,
        isCloud: true,
        isPreview: false
      };
      renderAll();
      return;
    }

    const email = user.email.toLowerCase();
    const fallbackIdent = toDisplayIdent(email);
    const typedName = String(pendingAuthDisplayName || '').trim();
    pendingAuthDisplayName = '';

    if (typedName) {
      try {
        await supabaseClient.auth.updateUser({ data: { display_name: typedName } });
      } catch (e) {}
    }

    const metaName = typedName || String(user.user_metadata?.display_name || '').trim();

    // Check permission entry
    let { data: permRow } = await supabaseClient
      .from('lspd_permissions')
      .select('*')
      .ilike('email', email)
      .maybeSingle();

    // If not found yet, attempt automatic First-Admin claim (succeeds ONLY if 0 admins exist in DB)
    if (!permRow) {
      const { data: claimed } = await supabaseClient.rpc('claim_initial_admin', {
        p_display_name: metaName || fallbackIdent
      });
      if (claimed) {
        const res = await supabaseClient
          .from('lspd_permissions')
          .select('*')
          .ilike('email', email)
          .maybeSingle();
        permRow = res.data;
        // Also upload current local state as initial cloud state if cloud was empty
        scheduleCloudSave();
        showToast('👑 Du wurdest als erster Haupt-Admin dieser Seite registriert!');
      }
    }

    if (permRow && (permRow.role === 'admin' || permRow.role === 'editor')) {
      if (typedName && permRow.display_name !== typedName) {
        if (permRow.role === 'admin') {
          await supabaseClient.from('lspd_permissions').update({ display_name: typedName }).eq('id', permRow.id);
        } else {
          try {
            await supabaseClient.rpc('set_my_display_name', { p_name: typedName });
          } catch (e) {}
        }
        permRow.display_name = typedName;
      }

      const permName = toDisplayIdent(permRow.display_name || '');
      const hasCustomPermName = permName && permName.toLowerCase() !== fallbackIdent.toLowerCase() && permName !== 'Seiten-Admin';
      const resolvedDisplayName = typedName || (hasCustomPermName ? permName : (metaName || permName || fallbackIdent));

      currentSession = {
        role: permRow.role,
        ident: email,
        displayName: resolvedDisplayName,
        canEditStructure: permRow.role === 'admin' || Boolean(permRow.can_edit_structure),
        isCloud: true,
        isPreview: false
      };

      // If Admin in Cloud Mode: load protected Audit-Logs from public.lspd_logs & subscribe live
      if (permRow.role === 'admin') {
        await syncAdminCloudLogs();
      } else {
        if (supabaseLogsChannel) {
          supabaseClient.removeChannel(supabaseLogsChannel);
          supabaseLogsChannel = null;
        }
      }
    } else {
      currentSession = {
        role: 'viewer',
        ident: email,
        displayName: metaName || fallbackIdent,
        canEditStructure: false,
        isCloud: true,
        isPreview: false
      };
      showToast('Angemeldet, aber dein Benutzername ist noch nicht vom Admin freigeschaltet (Nur Ansicht).');
    }

    renderAll();
    if (!accessModal.classList.contains('hidden')) {
      renderAccessModalContent();
    }
  }

  async function syncAdminCloudLogs() {
    if (!supabaseClient || !isAdminUser()) return;
    try {
      const { data, error } = await supabaseClient
        .from('lspd_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(MAX_AUDIT_LOGS);
      if (!error && Array.isArray(data)) {
        auditLogs = data.map(row => ({
          id: row.id,
          ts: row.ts,
          actorName: row.actor_name,
          actorIdent: row.actor_ident,
          actorRole: row.actor_role,
          category: row.category,
          action: row.action,
          target: row.target,
          details: row.details
        }));
        renderNavBadges();
        renderLogsView();
      }

      if (!supabaseLogsChannel) {
        supabaseLogsChannel = supabaseClient
          .channel('lspd_admin_logs_live')
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'lspd_logs' }, payload => {
            if (!isAdminUser() || !payload.new) return;
            const r = payload.new;
            if (auditLogs.some(x => x.id === r.id || (x.ts === r.ts && x.action === r.action && x.target === r.target))) {
              return;
            }
            auditLogs.unshift({
              id: r.id,
              ts: r.ts,
              actorName: r.actor_name,
              actorIdent: r.actor_ident,
              actorRole: r.actor_role,
              category: r.category,
              action: r.action,
              target: r.target,
              details: r.details
            });
            renderNavBadges();
            if (activeView === 'logs') renderLogsView();
          })
          .subscribe();
      }
    } catch (e) {
      console.warn('Could not fetch cloud logs:', e);
    }
  }

  /* --- Benutzername <-> Dummy-E-Mail für Supabase Auth --- */
  function toAuthEmail(input) {
    const raw = String(input || '').trim().toLowerCase();
    if (!raw) return '';
    if (raw.includes('@')) return raw;
    const clean = raw.replace(/[^a-z0-9._-]/g, '');
    return clean ? `${clean}@lspdmv.local` : '';
  }

  function toDisplayIdent(email) {
    const raw = String(email || '').trim();
    return raw.toLowerCase().endsWith('@lspdmv.local')
      ? raw.slice(0, -'@lspdmv.local'.length)
      : raw;
  }

  async function promptOwnDisplayName() {
    if (!canEditRoster()) return;
    const curName = getCurrentEditorName();
    const isGeneric = curName === 'Seiten-Admin' || curName.toLowerCase() === 'admin' || curName === 'Bearbeiter-Vorschau';
    const nextNameRaw = await showPromptDialog({
      title: '👤 Deinen Namen festlegen',
      messageHtml: 'Gib deinen <strong>Namen</strong> ein (z.B. <em>Scott Sanchez</em>). Dieser Name wird bei allen deinen Änderungen im Verzeichnis, bei Dienstnummern, im Archiv und in den Logs angezeigt:',
      placeholder: 'z.B. Scott Sanchez',
      defaultValue: isGeneric ? '' : curName,
      confirmText: '💾 Namen speichern',
      icon: '👤'
    });
    if (nextNameRaw === null) return;
    const nextName = nextNameRaw.trim();
    if (!nextName) {
      showToast('Bitte einen gültigen Namen eingeben.');
      return;
    }

    const oldName = curName;
    currentSession.displayName = nextName;

    if (supabaseClient && currentSession.isCloud) {
      try {
        await supabaseClient.auth.updateUser({ data: { display_name: nextName } });
      } catch (e) {}
      if (isAdminUser()) {
        await supabaseClient
          .from('lspd_permissions')
          .update({ display_name: nextName })
          .ilike('email', currentSession.ident);
      } else {
        try {
          await supabaseClient.rpc('set_my_display_name', { p_name: nextName });
        } catch (e) {}
      }
    } else {
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(currentSession));
      const match = localUsers.find(u => u.ident.toLowerCase() === String(currentSession.ident || '').toLowerCase());
      if (match) {
        match.displayName = nextName;
        saveLocalUsers(localUsers);
      }
    }

    if (oldName !== nextName) {
      logAction('access', 'Anzeigename geändert', nextName, `${oldName} → ${nextName}`);
    }
    renderAll();
    if (!accessModal.classList.contains('hidden')) {
      renderAccessModalContent();
    }
    showToast(`Dein angezeigter Name ist jetzt: ${nextName}`);
  }

  function openAuthModal() {
    closePopover();
    closeColorPicker();
    const errBox = document.getElementById('authErrorBox');
    errBox.classList.add('hidden');
    errBox.textContent = '';

    const isCloud = Boolean(supabaseClient);
    document.getElementById('cloudAuthModeSwitch').classList.toggle('hidden', !isCloud);
    document.getElementById('authIdentLabel').textContent = 'Benutzername';
    document.getElementById('authIdentifier').placeholder = 'z.B. admin';
    document.getElementById('authIdentifier').value = '';
    const nameInp = document.getElementById('authDisplayName');
    if (nameInp) nameInp.value = '';
    document.getElementById('authPassword').value = '';

    if (isCloud) {
      setAuthModalTab('signin');
    } else {
      document.getElementById('authModalHint').innerHTML =
        'Lokaler Modus: Melde dich mit einem unter <strong>👥 Zugriff</strong> hinterlegten Konto an (Standard-Admin: Benutzer <code>admin</code> / Code <code>admin123</code>).';
      document.getElementById('authSubmitBtn').textContent = '🔓 Anmelden';
    }

    authModal.classList.remove('hidden');
    setTimeout(() => document.getElementById('authIdentifier').focus(), 20);
  }

  function setAuthModalTab(mode) {
    authModalMode = mode === 'signup' ? 'signup' : 'signin';
    document.querySelectorAll('[data-auth-mode]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-auth-mode') === authModalMode);
    });
    const hint = document.getElementById('authModalHint');
    const submitBtn = document.getElementById('authSubmitBtn');
    if (authModalMode === 'signup') {
      hint.innerHTML = 'Hat der Admin deinen Benutzernamen freigeschaltet (oder bist du der erste Admin)? Wähle hier einmalig dein Passwort zur Aktivierung.';
      submitBtn.textContent = '✨ Konto aktivieren';
    } else {
      hint.innerHTML = 'Melde dich mit deinem freigegebenen Benutzernamen und deinem Passwort an. Ohne Anmeldung ist die Seite im <strong>Nur-Ansicht-Modus</strong>.';
      submitBtn.textContent = '🔓 Anmelden';
    }
  }

  function switchAccessTab(tabId) {
    document.querySelectorAll('[data-access-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-access-tab') === tabId);
    });
    document.querySelectorAll('.access-pane').forEach(pane => {
      const match = pane.id === tabId;
      pane.classList.toggle('active', match);
      pane.classList.toggle('hidden', !match);
    });
  }

  function openAccessModal(initialTab) {
    closePopover();
    closeColorPicker();
    renderAccessModalContent();
    accessModal.classList.remove('hidden');
    switchAccessTab(initialTab || 'accTabUsers');
  }

  async function renderAccessModalContent() {
    const isCloud = Boolean(supabaseClient);
    const titleEl = document.getElementById('accessCurrentModeTitle');
    const descEl = document.getElementById('accessCurrentModeDesc');
    const previewBar = document.getElementById('localPreviewSwitcher');
    const passInput = document.getElementById('newAccPass');
    const identInput = document.getElementById('newAccIdent');
    const connBox = document.getElementById('cloudConnStatusBox');

    const creds = getActiveCloudCredentials();
    document.getElementById('cfgSupabaseUrl').value = creds?.url || '';
    document.getElementById('cfgSupabaseKey').value = creds?.key || '';

    if (isCloud) {
      titleEl.textContent = `☁️ Cloud-Modus aktiv (${toDisplayIdent(currentSession.ident) || 'Nicht angemeldet'})`;
      descEl.innerHTML = 'Alle Änderungen werden live in deiner <strong>Supabase-Datenbank</strong> gespeichert. Jeder Besucher deines GitHub-Pages-Links sieht sofort den aktuellen Stand im <strong>Nur-Ansicht-Modus</strong>.';
      previewBar.classList.add('hidden');
      passInput.classList.add('hidden');
      identInput.placeholder = 'Benutzername (z.B. max.mustermann)';
      connBox.textContent = `☁️ Verbunden mit ${creds?.url || 'Supabase'}${creds?.fromFile ? ' (aus cloud-config.js)' : ' (lokal gespeichert – für GitHub Pages cloud-config.js herunterladen!)'}`;
      connBox.classList.add('is-connected');

      // Load permissions list from Supabase
      const { data, error } = await supabaseClient
        .from('lspd_permissions')
        .select('*')
        .order('created_at', { ascending: true });

      cloudPermissionsCache = (!error && Array.isArray(data)) ? data : [];
      renderAccessUsersList(true);
    } else {
      titleEl.textContent = '💻 Lokaler Modus (Vorschau & Lokale Konten)';
      descEl.innerHTML = 'Aktuell werden Daten lokal in diesem Browser gespeichert. Teste rechts die <strong>3 Rollen-Ansichten</strong> oder verbinde im Tab <strong>„☁️ GitHub Pages &amp; Cloud-Datenbank“</strong> Supabase, damit jeder mit deinem Link live denselben Stand sieht.';
      previewBar.classList.remove('hidden');
      passInput.classList.remove('hidden');
      identInput.placeholder = 'Benutzername (z.B. scott)';
      connBox.textContent = 'Status: Lokaler Modus (noch keine Supabase-Datenbank verbunden)';
      connBox.classList.remove('is-connected');

      document.querySelectorAll('[data-preview-role]').forEach(btn => {
        btn.classList.toggle('is-active-preview', btn.getAttribute('data-preview-role') === currentSession.role);
      });

      renderAccessUsersList(false);
    }
  }

  function renderAccessUsersList(isCloud) {
    const listEl = document.getElementById('accessUsersList');
    const items = isCloud ? cloudPermissionsCache : localUsers;

    if (!items || items.length === 0) {
      listEl.innerHTML = `<div class="hint-text" style="padding:10px;">Noch keine Benutzer eingetragen.</div>`;
      return;
    }

    listEl.innerHTML = items.map((u, idx) => {
      const ident = isCloud ? toDisplayIdent(u.email) : u.ident;
      const dName = isCloud ? (u.display_name || '') : (u.displayName || '');
      const role = u.role || 'editor';
      const canStruct = role === 'admin' || Boolean(u.can_edit_structure ?? u.canEditStructure);
      const isSelf = String(isCloud ? u.email : u.ident).toLowerCase() === String(currentSession.ident || '').toLowerCase();

      return `
        <div class="config-list-item" data-acc-idx="${idx}">
          <div class="access-user-meta">
            <span class="access-user-ident">${escapeHtml(dName ? `${dName} (@${ident})` : ident)}${isSelf ? ' • Du' : ''}</span>
            <span class="access-user-sub">${isCloud ? `Benutzername: ${escapeHtml(ident)}` : `Login: ${escapeHtml(ident)} | Code: ${escapeHtml(u.pass || '')}`}</span>
          </div>
          <input type="text" class="acc-name-inp" value="${escapeHtml(dName)}" placeholder="Name (z.B. Scott Sanchez)" style="width:170px" title="Name der Person (wird bei Änderungen angezeigt)" />
          <select class="acc-role-sel" style="width:128px">
            <option value="editor" ${role === 'editor' ? 'selected' : ''}>✏️ Bearbeiter</option>
            <option value="admin" ${role === 'admin' ? 'selected' : ''}>👑 Admin</option>
          </select>
          <label class="struct-check-label" title="Darf diese Person auch Ränge, Abteilungen & Spalten bearbeiten?">
            <input type="checkbox" class="acc-struct-cb" ${canStruct ? 'checked' : ''} ${role === 'admin' ? 'disabled' : ''} />
            <span>Struktur</span>
          </label>
          <button type="button" class="icon-btn acc-del-btn" title="Zugriff entziehen">🗑</button>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('.config-list-item').forEach(row => {
      const idx = parseInt(row.getAttribute('data-acc-idx'), 10);
      const u = items[idx];

      row.querySelector('.acc-name-inp').addEventListener('change', async e => {
        const nextName = e.target.value.trim();
        const userIdent = isCloud ? toDisplayIdent(u.email) : u.ident;
        const isSelf = String(isCloud ? u.email : u.ident).toLowerCase() === String(currentSession.ident || '').toLowerCase();
        if (isCloud) {
          const { error } = await supabaseClient
            .from('lspd_permissions')
            .update({ display_name: nextName || userIdent })
            .eq('id', u.id);
          if (error) { showToast('Fehler: ' + error.message); return; }
          if (isSelf) {
            currentSession.displayName = nextName || userIdent;
            try { await supabaseClient.auth.updateUser({ data: { display_name: currentSession.displayName } }); } catch (err) {}
          }
        } else {
          u.displayName = nextName || userIdent;
          saveLocalUsers(localUsers);
          if (isSelf) {
            currentSession.displayName = u.displayName;
            localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(currentSession));
          }
        }
        logAction('access', 'Name einer Person aktualisiert', nextName || userIdent, `Benutzer: ${userIdent}`);
        renderAll();
        renderAccessModalContent();
        showToast(`Name gespeichert: ${nextName || userIdent}`);
      });

      row.querySelector('.acc-role-sel').addEventListener('change', async e => {
        const nextRole = e.target.value;
        if (isCloud) {
          const { error } = await supabaseClient
            .from('lspd_permissions')
            .update({ role: nextRole, can_edit_structure: nextRole === 'admin' ? true : Boolean(u.can_edit_structure) })
            .eq('id', u.id);
          if (error) { showToast('Fehler: ' + error.message); return; }
        } else {
          const adminCount = localUsers.filter(x => x.role === 'admin').length;
          if (u.role === 'admin' && nextRole !== 'admin' && adminCount <= 1) {
            showToast('Mindestens ein Admin muss bestehen bleiben.');
            e.target.value = 'admin';
            return;
          }
          u.role = nextRole;
          if (nextRole === 'admin') u.canEditStructure = true;
          saveLocalUsers(localUsers);
        }
        renderAccessModalContent();
        logAction('access', 'Benutzer-Rolle geändert', isCloud ? u.email : u.ident, `Neue Rolle: ${nextRole === 'admin' ? 'Admin' : 'Bearbeiter'}`);
        showToast('Rolle aktualisiert');
      });

      row.querySelector('.acc-struct-cb').addEventListener('change', async e => {
        const allowed = e.target.checked;
        if (isCloud) {
          const { error } = await supabaseClient
            .from('lspd_permissions')
            .update({ can_edit_structure: allowed })
            .eq('id', u.id);
          if (error) { showToast('Fehler: ' + error.message); return; }
        } else {
          u.canEditStructure = allowed;
          saveLocalUsers(localUsers);
        }
        logAction('access', 'Struktur-Berechtigung geändert', isCloud ? u.email : u.ident, allowed ? 'Struktur-Bearbeitung erlaubt' : 'Struktur-Bearbeitung entzogen');
        showToast('Struktur-Berechtigung aktualisiert');
      });

      row.querySelector('.acc-del-btn').addEventListener('click', async () => {
        const ident = isCloud ? u.email : u.ident;
        const adminCount = items.filter(x => x.role === 'admin').length;
        if (u.role === 'admin' && adminCount <= 1) {
          showToast('Der letzte Admin kann nicht entfernt werden.');
          return;
        }
        const ok = await showConfirmDialog({
          title: 'Bearbeitungszugriff entziehen',
          messageHtml: `Soll <strong>${escapeHtml(ident)}</strong> wirklich entfernt werden? Die Person hat danach nur noch <strong>Lesezugriff</strong>.`,
          confirmText: 'Zugriff entziehen',
          variant: 'danger'
        });
        if (!ok) return;

        if (isCloud) {
          const { error } = await supabaseClient.from('lspd_permissions').delete().eq('id', u.id);
          if (error) { showToast('Fehler: ' + error.message); return; }
        } else {
          localUsers.splice(idx, 1);
          saveLocalUsers(localUsers);
        }
        renderAccessModalContent();
        logAction('access', 'Bearbeitungszugriff entzogen', ident, 'Benutzer auf Nur-Ansicht gesetzt');
        showToast(`Zugriff für ${ident} entzogen`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Event Listeners Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Top buttons (guarded by role permissions)
    document.getElementById('addEmployeeBtn').addEventListener('click', () => {
      if (!canEditRoster()) return;
      openAddEmployeeModal();
    });
    document.getElementById('manageConfigBtn').addEventListener('click', () => {
      if (!canEditStructure()) return;
      openConfigModal('tabBadges');
    });
    document.getElementById('manageAccessBtn').addEventListener('click', () => {
      if (!isAdminUser() && (currentSession.isCloud || !currentSession.isPreview)) return;
      openAccessModal('accTabUsers');
    });
    document.getElementById('roleStatusBadge').addEventListener('click', () => {
      if (!canEditRoster()) {
        openAuthModal();
        return;
      }
      promptOwnDisplayName();
    });
    document.getElementById('sealWrapper').addEventListener('click', () => {
      if (!canEditStructure()) return;
      openConfigModal('tabGeneral');
    });

    // Search (works smoothly in whichever view is active without hiding/jumping header)
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    searchInput.addEventListener('input', () => {
      const val = searchInput.value.trim();
      clearSearchBtn.classList.toggle('hidden', !val);
      if (activeView === 'dn') {
        dnSearchQuery = val;
        const dnInp = document.getElementById('dnSearchInput');
        if (dnInp) dnInp.value = val;
        document.getElementById('dnClearSearchBtn')?.classList.toggle('hidden', !val);
        refreshDnSearchHighlights();
      } else if (activeView === 'archive') {
        archiveSearchQuery = val;
        const archInp = document.getElementById('archiveSearchInput');
        if (archInp) archInp.value = val;
        document.getElementById('archiveClearSearchBtn')?.classList.toggle('hidden', !val);
        renderArchiveView();
      } else if (activeView === 'logs') {
        logsSearchQuery = val;
        const lInp = document.getElementById('logsSearchInput');
        if (lInp) lInp.value = val;
        document.getElementById('logsClearSearchBtn')?.classList.toggle('hidden', !val);
        renderLogsView();
      } else {
        searchQuery = val;
        renderFilterBar();
        renderTable();
      }
    });
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter' && activeView === 'dn' && dnSearchQuery) {
        e.preventDefault();
        const directNum = parseDnNumber(dnSearchQuery);
        if (directNum) {
          jumpToDnSlot(directNum);
          return;
        }
        for (let i = 1; i <= MAX_DN; i++) {
          if (slotMatchesDnSearch(i, state.dnSlots[i])) {
            jumpToDnSlot(i);
            break;
          }
        }
      }
    });
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearSearchBtn.classList.add('hidden');
      if (activeView === 'dn') {
        dnSearchQuery = '';
        const dnInp = document.getElementById('dnSearchInput');
        if (dnInp) dnInp.value = '';
        document.getElementById('dnClearSearchBtn')?.classList.add('hidden');
        refreshDnSearchHighlights();
      } else if (activeView === 'archive') {
        archiveSearchQuery = '';
        const archInp = document.getElementById('archiveSearchInput');
        if (archInp) archInp.value = '';
        document.getElementById('archiveClearSearchBtn')?.classList.add('hidden');
        renderArchiveView();
      } else if (activeView === 'logs') {
        logsSearchQuery = '';
        const lInp = document.getElementById('logsSearchInput');
        if (lInp) lInp.value = '';
        document.getElementById('logsClearSearchBtn')?.classList.add('hidden');
        renderLogsView();
      } else {
        searchQuery = '';
        renderFilterBar();
        renderTable();
      }
    });

    // Data Dropdown
    const dataMenuBtn = document.getElementById('dataMenuBtn');
    const dataDropdown = document.getElementById('dataDropdown');
    dataMenuBtn.addEventListener('click', e => {
      e.stopPropagation();
      dataDropdown.classList.toggle('hidden');
    });

    // Close dropdown, inline popover & color picker on outside click
    document.addEventListener('click', e => {
      if (!e.target.closest('.dropdown-wrap')) {
        dataDropdown.classList.add('hidden');
      }
      if (!e.target.closest('#colorPickerPopover') && !e.target.closest('.color-swatch-btn')) {
        closeColorPicker();
      }
      if (!popover.classList.contains('hidden')) {
        if (!e.target.closest('#inlinePopover') && !e.target.closest('#colorPickerPopover') && !e.target.closest('[data-action="pick-dept"]') && !e.target.closest('[data-action="pick-rank"]') && !e.target.closest('[data-action="pick-counter"]')) {
          closePopover();
        }
      }
    });

    // Stats click -> toggle filter
    document.querySelector('.stats-container').addEventListener('click', e => {
      const catCard = e.target.closest('[data-filter-cat]');
      if (catCard) {
        const catId = catCard.getAttribute('data-filter-cat');
        const cat = state.categories.find(c => c.id === catId);
        if (activeFilter && activeFilter.type === 'category' && activeFilter.id === catId) {
          activeFilter = null;
        } else {
          activeFilter = { type: 'category', id: catId, label: cat ? cat.name : catId };
        }
        renderAll();
        return;
      }

      const deptCard = e.target.closest('[data-filter-dept]');
      if (deptCard) {
        const deptId = deptCard.getAttribute('data-filter-dept');
        const sd = state.statDepts.find(s => s.id === deptId);
        if (activeFilter && activeFilter.type === 'statDept' && activeFilter.id === deptId) {
          activeFilter = null;
        } else {
          activeFilter = { type: 'statDept', id: deptId, label: `Abteilung ${sd ? sd.name : deptId}` };
        }
        renderAll();
        return;
      }

      if (e.target.closest('[data-filter-reset]')) {
        activeFilter = null;
        searchQuery = '';
        searchInput.value = '';
        clearSearchBtn.classList.add('hidden');
        renderAll();
      }
    });

    document.getElementById('resetFilterBtn').addEventListener('click', () => {
      activeFilter = null;
      searchQuery = '';
      searchInput.value = '';
      clearSearchBtn.classList.add('hidden');
      renderAll();
    });

    // Table Interactions Delegation
    const tbody = document.getElementById('rosterTbody');
    tbody.addEventListener('click', e => {
      if (!canEditRoster()) return;
      // Quick add inside category banner
      const quickAddBtn = e.target.closest('[data-quick-add-cat]');
      if (quickAddBtn) {
        openAddEmployeeModal(quickAddBtn.getAttribute('data-quick-add-cat'));
        return;
      }

      // Toggle module checkbox
      const modCell = e.target.closest('[data-action="toggle-mod"]');
      if (modCell) {
        closePopover();
        const empId = modCell.getAttribute('data-emp-id');
        const modId = modCell.getAttribute('data-mod-id');
        const emp = state.employees.find(x => x.id === empId);
        if (emp) {
          if (!emp.modules) emp.modules = {};
          emp.modules[modId] = !emp.modules[modId];
          const isChecked = !!emp.modules[modId];
          const modObj = state.modules.find(m => m.id === modId);
          const modLabel = modObj ? modObj.short : modId;
          stampEmployeeEdit(emp, `Ausbildung ${modLabel} ${isChecked ? '✓' : '☐'}`);
          logAction('training', `Ausbildung ${isChecked ? 'abgehakt (✓)' : 'entfernt (☐)'}`, emp.name, `Modul: ${modLabel}${modObj?.desc ? ' (' + modObj.desc + ')' : ''}`);
          saveState();
          // Instant DOM update without scroll jump
          modCell.classList.toggle('checked', isChecked);
          modCell.classList.toggle('unchecked', !isChecked);
          modCell.querySelector('.sheet-checkbox').textContent = isChecked ? '✓' : '';
          const rowEl = modCell.closest('tr');
          const nameTd = rowEl?.querySelector('.name-cell');
          if (nameTd) {
            nameTd.innerHTML = buildNameCellInnerHtml(emp);
            nameTd.title = buildNameCellTitle(emp);
          }
        }
        return;
      }

      // Pick Dept Badge
      const deptCell = e.target.closest('[data-action="pick-dept"]');
      if (deptCell) {
        const emp = state.employees.find(x => x.id === deptCell.getAttribute('data-emp-id'));
        const slot = parseInt(deptCell.getAttribute('data-slot'), 10);
        if (emp) openDeptPickerPopover(deptCell, emp, slot);
        return;
      }

      // Pick Rank
      const rankCell = e.target.closest('[data-action="pick-rank"]');
      if (rankCell) {
        const emp = state.employees.find(x => x.id === rankCell.getAttribute('data-emp-id'));
        if (emp) openRankPickerPopover(rankCell, emp);
        return;
      }

      // Pick Urlaub / Strikes
      const counterCell = e.target.closest('[data-action="pick-counter"]');
      if (counterCell) {
        const emp = state.employees.find(x => x.id === counterCell.getAttribute('data-emp-id'));
        const field = counterCell.getAttribute('data-counter-field');
        if (emp) openCounterPopover(counterCell, emp, field);
        return;
      }

      // Inline text edit cell
      const editCell = e.target.closest('[data-edit-field]');
      if (editCell) {
        const emp = state.employees.find(x => x.id === editCell.getAttribute('data-emp-id'));
        const field = editCell.getAttribute('data-edit-field');
        if (emp) startInlineTextEdit(editCell, emp, field);
        return;
      }

      // Open Edit Modal button
      const editBtn = e.target.closest('[data-action="open-edit"]');
      if (editBtn) {
        openEditEmployeeModal(editBtn.getAttribute('data-emp-id'));
        return;
      }

      // Delete / Archive Employee button
      const delBtn = e.target.closest('[data-action="delete-emp"]');
      if (delBtn) {
        const empId = delBtn.getAttribute('data-emp-id');
        const emp = state.employees.find(x => x.id === empId);
        if (emp) {
          archiveAndRemoveEmployee(emp, false);
        }
      }
    });

    // Modal close buttons & Escape key
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => {
        closeColorPicker();
        const id = btn.getAttribute('data-close-modal');
        document.getElementById(id).classList.add('hidden');
      });
    });

    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        const dialogModal = document.getElementById('customDialogModal');
        if (dialogModal && !dialogModal.classList.contains('hidden')) {
          closeCustomDialog(activeDialogMode === 'prompt' ? null : false);
          return;
        }
        const cpPop = document.getElementById('colorPickerPopover');
        if (cpPop && !cpPop.classList.contains('hidden')) {
          closeColorPicker();
          return;
        }
        if (!popover.classList.contains('hidden')) {
          closePopover();
          return;
        }
        employeeModal.classList.add('hidden');
        configModal.classList.add('hidden');
        authModal.classList.add('hidden');
        accessModal.classList.add('hidden');
      }
    });

    // Employee Form Rank -> Auto sync Category
    document.getElementById('empRank').addEventListener('change', e => {
      const rk = state.ranks.find(r => r.label === e.target.value);
      if (rk) {
        document.getElementById('empCategory').value = rk.categoryId;
      }
    });

    // Today quick date buttons
    document.querySelectorAll('[data-today-target]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-today-target');
        document.getElementById(targetId).value = todayString();
      });
    });

    // Check / Uncheck all modules in Employee Modal
    document.getElementById('checkAllModulesBtn').addEventListener('click', () => {
      const allTrue = {};
      state.modules.forEach(m => { allTrue[m.id] = true; });
      renderEmployeeModalModules(allTrue);
    });
    document.getElementById('uncheckAllModulesBtn').addEventListener('click', () => {
      renderEmployeeModalModules({});
    });

    // Quick add Rank / Badge from inside Employee Modal
    document.getElementById('quickAddRankBtn').addEventListener('click', async () => {
      const label = await showPromptDialog({
        title: 'Neuen Rang anlegen',
        messageHtml: 'Gib die Bezeichnung des neuen Rangs ein (inkl. Rangnummer):',
        placeholder: 'z.B. 28. Deputy Chief of Police',
        confirmText: '＋ Rang anlegen'
      });
      if (!label || !label.trim()) return;
      const trimmed = label.trim();
      const m = /^(\d+)/.exec(trimmed);
      const order = m ? parseInt(m[1], 10) : 10;
      const catId = document.getElementById('empCategory').value || state.categories[0].id;
      state.ranks.push({ order, label: trimmed, categoryId: catId });
      logAction('structure', 'Neuer Rang erstellt', trimmed, `Sortierung: ${order}`);
      saveState();
      populateEmployeeFormSelects();
      document.getElementById('empRank').value = trimmed;
      document.getElementById('empCategory').value = catId;
      showToast(`Rang "${trimmed}" hinzugefügt`);
    });

    document.getElementById('quickAddBadgeBtn').addEventListener('click', async () => {
      const name = await showPromptDialog({
        title: 'Neue Abteilung / Rolle erstellen',
        messageHtml: 'Gib den Namen der neuen Abteilung oder Rolle ein (Farbe jederzeit unter <strong>Struktur &amp; Optionen</strong> anpassbar):',
        placeholder: 'z.B. Air-Support oder SWAT-Ausbilder',
        confirmText: '＋ Erstellen'
      });
      if (!name || !name.trim()) return;
      const trimmed = name.trim();
      if (!state.badges.some(b => b.name.toLowerCase() === trimmed.toLowerCase())) {
        state.badges.push({
          name: trimmed,
          bg: '#2b6cb0',
          fg: '#ffffff',
          statGroup: guessStatGroup(trimmed)
        });
        logAction('structure', 'Neues Abteilungs-Badge erstellt', trimmed, 'Über Mitarbeiterformular angelegt');
        saveState();
      }
      const prevVals = [0, 1, 2].map(i => document.getElementById('empDept' + i).value);
      populateEmployeeFormSelects();
      let placed = false;
      for (let i = 0; i < 3; i++) {
        if (!prevVals[i] && !placed) {
          document.getElementById('empDept' + i).value = trimmed;
          placed = true;
        } else {
          document.getElementById('empDept' + i).value = prevVals[i];
        }
      }
      if (!placed) document.getElementById('empDept0').value = trimmed;
      showToast(`Abteilung "${trimmed}" erstellt`);
    });

    // Save Employee Form
    document.getElementById('employeeForm').addEventListener('submit', e => {
      e.preventDefault();
      const id = document.getElementById('empId').value;
      const modMap = {};
      document.querySelectorAll('[data-form-mod]').forEach(cb => {
        modMap[cb.getAttribute('data-form-mod')] = cb.checked;
      });

      const payload = {
        id: id || ('emp_' + Date.now() + '_' + Math.floor(Math.random() * 1000)),
        passport: document.getElementById('empPassport').value.trim(),
        dn: document.getElementById('empDn').value.trim(),
        name: document.getElementById('empName').value.trim(),
        rank: document.getElementById('empRank').value,
        categoryId: document.getElementById('empCategory').value,
        phone: document.getElementById('empPhone').value.trim(),
        vacation: document.getElementById('empVacation').value.trim() || '0/3',
        strikes: document.getElementById('empStrikes').value.trim() || '0/3',
        hireDate: document.getElementById('empHireDate').value.trim(),
        promoDate: document.getElementById('empPromoDate').value.trim(),
        depts: [
          document.getElementById('empDept0').value,
          document.getElementById('empDept1').value,
          document.getElementById('empDept2').value
        ],
        modules: modMap
      };

      if (id) {
        const idx = state.employees.findIndex(x => x.id === id);
        const oldEmp = idx !== -1 ? state.employees[idx] : null;
        const prevPassport = oldEmp ? oldEmp.passport : '';
        const prevDn = oldEmp ? oldEmp.dn : '';
        stampEmployeeEdit(payload, 'Im Formular bearbeitet');
        if (idx !== -1) state.employees[idx] = payload;
        syncEmployeeToDnSystem(payload, prevPassport, prevDn);

        // Build clean human-readable diff for Audit-Log
        const changes = [];
        if (oldEmp) {
          if (oldEmp.name !== payload.name) changes.push(`Name: ${oldEmp.name} → ${payload.name}`);
          if (oldEmp.passport !== payload.passport) changes.push(`ID: ${oldEmp.passport || '—'} → ${payload.passport || '—'}`);
          if ((oldEmp.dn || '') !== (payload.dn || '')) changes.push(`DN: ${oldEmp.dn || '—'} → ${payload.dn || '—'}`);
          if (oldEmp.rank !== payload.rank) changes.push(`Rang: ${oldEmp.rank} → ${payload.rank}`);
          if ((oldEmp.phone || '') !== (payload.phone || '')) changes.push(`Tel.: ${oldEmp.phone || '—'} → ${payload.phone || '—'}`);
          if (oldEmp.vacation !== payload.vacation) changes.push(`Urlaub: ${oldEmp.vacation} → ${payload.vacation}`);
          if (oldEmp.strikes !== payload.strikes) changes.push(`Strikes: ${oldEmp.strikes} → ${payload.strikes}`);
          if (oldEmp.hireDate !== payload.hireDate) changes.push(`Einstellung: ${oldEmp.hireDate} → ${payload.hireDate}`);
          if (oldEmp.promoDate !== payload.promoDate) changes.push(`Beförderung: ${oldEmp.promoDate} → ${payload.promoDate}`);
          const oldDepts = (oldEmp.depts || []).filter(Boolean).join(', ') || 'Keine';
          const newDepts = (payload.depts || []).filter(Boolean).join(', ') || 'Keine';
          if (oldDepts !== newDepts) changes.push(`Abt.: ${oldDepts} → ${newDepts}`);
          const addedMods = [];
          const removedMods = [];
          state.modules.forEach(m => {
            const was = !!(oldEmp.modules && oldEmp.modules[m.id]);
            const now = !!(payload.modules && payload.modules[m.id]);
            if (!was && now) addedMods.push('+' + m.short);
            if (was && !now) removedMods.push('-' + m.short);
          });
          if (addedMods.length || removedMods.length) {
            changes.push(`Module: ${[...addedMods, ...removedMods].join(' ')}`);
          }
        }
        logAction(
          'employee',
          'Mitarbeiter bearbeitet',
          `${payload.name} (ID: ${payload.passport || '—'})`,
          changes.length > 0 ? changes.join(' • ') : 'Formular gespeichert (keine Feldänderung)'
        );
        showToast(`Mitarbeiter "${payload.name}" aktualisiert`);
      } else {
        stampEmployeeEdit(payload, 'Neu hinzugefügt');
        state.employees.push(payload);
        syncEmployeeToDnSystem(payload, '', '');
        const deptsTxt = (payload.depts || []).filter(Boolean).join(', ') || 'Keine';
        logAction(
          'employee',
          'Mitarbeiter hinzugefügt',
          `${payload.name} (ID: ${payload.passport || '—'})`,
          `DN: ${payload.dn || '—'} • Rang: ${payload.rank} • Abt.: ${deptsTxt}`
        );
        showToast(`Mitarbeiter "${payload.name}" hinzugefügt`);
      }

      saveState();
      employeeModal.classList.add('hidden');
      renderAll();
    });

    // Delete / Archive from Employee Modal
    document.getElementById('deleteEmpFromModalBtn').addEventListener('click', () => {
      const id = document.getElementById('empId').value;
      const emp = state.employees.find(x => x.id === id);
      if (emp) {
        archiveAndRemoveEmployee(emp, true);
      }
    });

    // Config Modal Tabs
    document.querySelectorAll('.config-tab').forEach(btn => {
      btn.addEventListener('click', () => switchConfigTab(btn.getAttribute('data-tab')));
    });

    // Config: Add Badge
    document.getElementById('addBadgeBtn').addEventListener('click', () => {
      const nameInp = document.getElementById('newBadgeName');
      const name = nameInp.value.trim();
      if (!name) return;
      const bg = document.getElementById('newBadgeBg').value;
      const fg = document.getElementById('newBadgeFg').value;
      const statGroup = document.getElementById('newBadgeStatGroup').value;
      state.badges.unshift({ name, bg, fg, statGroup });
      nameInp.value = '';
      logAction('structure', 'Abteilungs-Badge hinzugefügt', name, `Farbe: ${bg.toUpperCase()}${statGroup ? ' • Box: ' + statGroup : ''}`);
      saveState();
      renderConfigBadgesAndStatDepts();
      renderAll();
      showToast(`Badge "${name}" hinzugefügt`);
    });

    // Config: Add Stat Dept Box
    document.getElementById('addStatDeptBtn').addEventListener('click', () => {
      const nameInp = document.getElementById('newStatDeptName');
      const name = nameInp.value.trim();
      if (!name) return;
      const id = 'SD_' + Date.now();
      const bg = document.getElementById('newStatDeptBg').value;
      const fg = document.getElementById('newStatDeptFg').value;
      state.statDepts.push({ id, name, bg, fg, widthClass: 'wide-1' });
      nameInp.value = '';
      logAction('structure', 'Statistik-Box hinzugefügt', name, `Farbe: ${bg.toUpperCase()}`);
      saveState();
      renderConfigBadgesAndStatDepts();
      renderAll();
      showToast(`Statistik-Box "${name}" hinzugefügt`);
    });

    // Config: Add Rank
    document.getElementById('addRankBtn').addEventListener('click', () => {
      const orderInp = document.getElementById('newRankOrder');
      const labelInp = document.getElementById('newRankLabel');
      const label = labelInp.value.trim();
      if (!label) return;
      const order = parseInt(orderInp.value, 10) || 1;
      const categoryId = document.getElementById('newRankCat').value;
      state.ranks.push({ order, label, categoryId });
      orderInp.value = '';
      labelInp.value = '';
      logAction('structure', 'Rang hinzugefügt', label, `Rang-Nr.: ${order}`);
      saveState();
      renderConfigRanksAndCats();
      renderAll();
      showToast(`Rang "${label}" hinzugefügt`);
    });

    // Config: Add Category
    document.getElementById('addCatBtn').addEventListener('click', () => {
      const nameInp = document.getElementById('newCatName');
      const name = nameInp.value.trim();
      if (!name) return;
      const id = 'cat_' + Date.now();
      const bg = document.getElementById('newCatBg').value;
      const fg = document.getElementById('newCatFg').value;
      state.categories.push({ id, name, bg, fg, widthClass: 'wide-1' });
      nameInp.value = '';
      logAction('structure', 'Hauptgruppe hinzugefügt', name, `Farbe: ${bg.toUpperCase()}`);
      saveState();
      renderConfigRanksAndCats();
      renderAll();
      showToast(`Bereich "${name}" hinzugefügt`);
    });

    // Config: Add Module Column
    document.getElementById('addModuleBtn').addEventListener('click', () => {
      const shortInp = document.getElementById('newModShort');
      const descInp = document.getElementById('newModDesc');
      const short = shortInp.value.trim();
      if (!short) return;
      const id = 'MOD_' + Date.now();
      const desc = descInp.value.trim() || short;
      state.modules.push({ id, short, desc });
      shortInp.value = '';
      descInp.value = '';
      logAction('structure', 'Ausbildungs-Spalte hinzugefügt', short, `Beschreibung: ${desc}`);
      saveState();
      renderConfigModules();
      renderAll();
      showToast(`Spalte "${short}" hinzugefügt`);
    });

    // Config: General Settings & Logo Upload
    document.getElementById('cfgLogoUpload').addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.settings.customLogoDataUrl = reader.result;
        logAction('structure', 'Eigenes Wappen / Logo hochgeladen', file.name, 'Header-Logo aktualisiert');
        saveState();
        renderHeader();
        showToast('Eigenes Logo geladen');
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('resetLogoBtn').addEventListener('click', () => {
      state.settings.customLogoDataUrl = '';
      document.getElementById('cfgLogoUpload').value = '';
      logAction('structure', 'Standard-LSPD-Wappen aktiviert', 'Logo', 'Auf offizielles LSPD-Wappen zurückgesetzt');
      saveState();
      renderHeader();
      showToast('Standard-LSPD-Wappen wiederhergestellt');
    });

    document.getElementById('saveGeneralCfgBtn').addEventListener('click', () => {
      state.settings.title = document.getElementById('cfgTitle').value.trim() || 'LSPD';
      state.settings.subtitle = document.getElementById('cfgSubtitle').value.trim() || 'Mitarbeiterliste';
      state.settings.mausText = document.getElementById('cfgMausText').value.trim() || 'Mausparkplatz';
      logAction('structure', 'Allgemeine Einstellungen gespeichert', state.settings.title, `Untertitel: ${state.settings.subtitle} • Mausparkplatz: ${state.settings.mausText}`);
      saveState();
      renderHeader();
      showToast('Allgemeine Einstellungen gespeichert');
    });

    // Data Export / Import / Reset
    document.getElementById('exportJsonBtn').addEventListener('click', () => {
      dataDropdown.classList.add('hidden');
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `LSPD_Mitarbeiterliste_${todayString().replace(/\./g, '-')}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      logAction('system', 'JSON-Backup exportiert', 'Backup (.json)', `${state.employees.length} aktive Mitarbeiter, ${(state.archivedEmployees || []).length} im Archiv`);
      showToast('JSON-Backup heruntergeladen');
    });

    const importInput = document.getElementById('importJsonInput');
    document.getElementById('importJsonBtn').addEventListener('click', () => {
      dataDropdown.classList.add('hidden');
      importInput.click();
    });

    importInput.addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || !Array.isArray(parsed.categories) || !Array.isArray(parsed.employees)) {
            throw new Error('Ungültiges Format');
          }
          state = parsed;
          if (!state.dnSlots) state.dnSlots = {};
          if (!Array.isArray(state.archivedEmployees)) state.archivedEmployees = [];
          logAction('system', 'JSON-Backup geladen', file.name, `${state.employees.length} aktive Mitarbeiter geladen`);
          saveState();
          renderAll();
          showToast('Backup erfolgreich geladen!');
        } catch (err) {
          showAlertDialog({
            title: 'Backup konnte nicht geladen werden',
            messageHtml: `Fehler beim Lesen der JSON-Datei: <strong>${escapeHtml(err.message)}</strong>`,
            variant: 'danger'
          });
        }
      };
      reader.readAsText(file);
      importInput.value = '';
    });

    document.getElementById('exportCsvBtn').addEventListener('click', () => {
      dataDropdown.classList.add('hidden');
      const headers = [
        'Bereich', 'Reisepassnr.', 'DN', 'Name', 'Rang', 'Tel. Nr.',
        'Urlaub', 'Strikes', 'Einstellung', 'Letzte Rangänderung',
        'Abteilung 1', 'Abteilung 2', 'Abteilung 3',
        ...state.modules.map(m => m.short)
      ];
      const rows = [headers];
      state.categories.forEach(cat => {
        const emps = state.employees
          .filter(e => e.categoryId === cat.id)
          .sort((a, b) => getRankOrder(b.rank) - getRankOrder(a.rank));
        emps.forEach(emp => {
          rows.push([
            cat.name,
            emp.passport,
            emp.dn,
            emp.name,
            emp.rank,
            emp.phone,
            emp.vacation,
            emp.strikes,
            emp.hireDate,
            emp.promoDate,
            emp.depts?.[0] || '',
            emp.depts?.[1] || '',
            emp.depts?.[2] || '',
            ...state.modules.map(m => (emp.modules && emp.modules[m.id]) ? 'JA' : 'NEIN')
          ]);
        });
      });

      const csvContent = '\uFEFF' + rows
        .map(r => r.map(cell => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(';'))
        .join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `LSPD_Mitarbeiterliste_${todayString().replace(/\./g, '-')}.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
      logAction('system', 'Mitarbeiterverzeichnis als CSV exportiert', 'CSV-Export', `${state.employees.length} Einträge exportiert`);
      showToast('CSV-Datei (Excel-kompatibel) exportiert');
    });

    document.getElementById('loadDemoBtn').addEventListener('click', async () => {
      dataDropdown.classList.add('hidden');
      const ok = await showConfirmDialog({
        title: 'Auf LSPD-Standard zurücksetzen',
        messageHtml: 'Möchtest du alles komplett auf die offizielle <strong>LSPD-Standardstruktur</strong> (30 Ränge, 5 Hauptgruppen, 8 Abteilungen, leere Liste) zurücksetzen?',
        confirmText: '🔄 Zurücksetzen',
        variant: 'danger',
        icon: '🔄'
      });
      if (ok) {
        state = createDefaultState();
        activeFilter = null;
        searchQuery = '';
        searchInput.value = '';
        logAction('system', 'Auf LSPD-Standardstruktur zurückgesetzt', 'Gesamtes System', 'Alle Listen geleert & Standard-Ränge/Abteilungen geladen');
        saveState();
        renderAll();
        showToast('Auf leere LSPD-Standardstruktur zurückgesetzt');
      }
    });

    document.getElementById('clearAllEmployeesBtn').addEventListener('click', async () => {
      dataDropdown.classList.add('hidden');
      const ok = await showConfirmDialog({
        title: 'Alle Einträge leeren',
        messageHtml: 'Möchtest du wirklich <strong>alle Mitarbeiter und Dienstnummern-Zuweisungen</strong> löschen? <em>(Ränge, Abteilungen &amp; Spalten bleiben erhalten.)</em>',
        confirmText: '🗑 Alles leeren',
        variant: 'danger'
      });
      if (ok) {
        const prevCount = state.employees.length;
        state.employees = [];
        state.dnSlots = {};
        logAction('system', 'Alle aktiven Mitarbeiter & Dienstnummern geleert', 'Mitarbeiterverzeichnis', `${prevCount} Einträge geleert`);
        saveState();
        renderAll();
        showToast('Alle Mitarbeiter & Dienstnummern geleert – bereit für neue Einträge');
      }
    });

    // Main View Tabs (Mitarbeiterverzeichnis <-> Dienstnummern)
    document.querySelectorAll('[data-switch-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        switchMainView(btn.getAttribute('data-switch-view'));
      });
    });

    // Dienstnummern Overview Matrix Click -> Jump to DN Row
    document.getElementById('dnOverviewMatrix').addEventListener('click', e => {
      const tile = e.target.closest('[data-jump-dn]');
      if (!tile) return;
      const num = parseInt(tile.getAttribute('data-jump-dn'), 10);
      if (num) jumpToDnSlot(num);
    });

    // Dienstnummern Blocks: Lazy datalist attachment on focus + ID/Name input + Clear button
    const dnTrack = document.getElementById('dnBlocksTrack');

    dnTrack.addEventListener('focusin', e => {
      if (!canEditRoster()) return;
      const idInp = e.target.closest('[data-dn-id]');
      if (idInp) {
        idInp.setAttribute('list', 'employeeIdDatalist');
      }
    });

    dnTrack.addEventListener('focusout', e => {
      const idInp = e.target.closest('[data-dn-id]');
      if (idInp) {
        idInp.removeAttribute('list');
      }
    });

    // Live preview when typing an existing Employee ID into the right field
    dnTrack.addEventListener('input', e => {
      if (!canEditRoster()) return;
      const idInp = e.target.closest('[data-dn-id]');
      if (idInp) {
        const num = parseInt(idInp.getAttribute('data-dn-id'), 10);
        const val = idInp.value.trim();
        const row = document.getElementById('dnRow_' + num);
        const nameInp = row?.querySelector('.dn-input-name');
        const emp = findEmployeeByPassport(val);
        if (emp && nameInp) {
          nameInp.value = emp.name;
          row.classList.add('is-taken');
          row.classList.remove('is-free');
        }
      }
    });

    dnTrack.addEventListener('change', e => {
      if (!canEditRoster()) return;
      const idInp = e.target.closest('[data-dn-id]');
      if (idInp) {
        const num = parseInt(idInp.getAttribute('data-dn-id'), 10);
        commitDnIdChange(num, idInp.value);
        return;
      }
      const nameInp = e.target.closest('[data-dn-name]');
      if (nameInp) {
        const num = parseInt(nameInp.getAttribute('data-dn-name'), 10);
        commitDnNameChange(num, nameInp.value);
      }
    });

    dnTrack.addEventListener('keydown', e => {
      if (!canEditRoster()) return;
      if (e.key === 'Enter') {
        const idInp = e.target.closest('[data-dn-id]');
        if (idInp) {
          e.preventDefault();
          idInp.blur();
          return;
        }
        const nameInp = e.target.closest('[data-dn-name]');
        if (nameInp) {
          e.preventDefault();
          nameInp.blur();
        }
      }
    });

    dnTrack.addEventListener('click', e => {
      if (!canEditRoster()) return;
      const clrBtn = e.target.closest('[data-dn-clear]');
      if (clrBtn) {
        const num = parseInt(clrBtn.getAttribute('data-dn-clear'), 10);
        clearDnSlot(num);
      }
    });

    // Dienstnummern Search / Jump Bar
    const dnSearchInp = document.getElementById('dnSearchInput');
    const dnClearSearchBtn = document.getElementById('dnClearSearchBtn');
    dnSearchInp.addEventListener('input', () => {
      dnSearchQuery = dnSearchInp.value.trim();
      dnClearSearchBtn.classList.toggle('hidden', !dnSearchQuery);
      refreshDnSearchHighlights();
    });
    dnSearchInp.addEventListener('keydown', e => {
      if (e.key === 'Enter' && dnSearchQuery) {
        e.preventDefault();
        const directNum = parseDnNumber(dnSearchQuery);
        if (directNum) {
          jumpToDnSlot(directNum);
          return;
        }
        for (let i = 1; i <= MAX_DN; i++) {
          if (slotMatchesDnSearch(i, state.dnSlots[i])) {
            jumpToDnSlot(i);
            break;
          }
        }
      }
    });
    dnClearSearchBtn.addEventListener('click', () => {
      dnSearchInp.value = '';
      dnSearchQuery = '';
      dnClearSearchBtn.classList.add('hidden');
      refreshDnSearchHighlights();
    });

    // Dienstnummern Layout & Matrix Toggles
    const dnWorkspace = document.getElementById('dnWorkspace');
    const toggleDnLayoutBtn = document.getElementById('toggleDnLayoutBtn');
    toggleDnLayoutBtn.addEventListener('click', () => {
      dnLayoutMode = dnLayoutMode === 'side' ? 'grid' : 'side';
      dnWorkspace.classList.toggle('layout-side', dnLayoutMode === 'side');
      dnWorkspace.classList.toggle('layout-grid', dnLayoutMode === 'grid');
      toggleDnLayoutBtn.textContent = dnLayoutMode === 'side' ? '⇄ Ansicht: Nebeneinander' : '⇄ Ansicht: Raster';
    });

    const dnMatrixCard = document.getElementById('dnMatrixCard');
    document.getElementById('toggleDnMatrixBtn').addEventListener('click', () => {
      dnMatrixVisible = !dnMatrixVisible;
      dnMatrixCard.classList.toggle('hidden', !dnMatrixVisible);
      dnWorkspace.classList.toggle('matrix-hidden', !dnMatrixVisible);
    });

    // --- Auth & Access Management Events ---
    document.getElementById('authActionBtn').addEventListener('click', async () => {
      if (supabaseClient) {
        if (currentSession.ident) {
          logAction('access', 'Benutzer abgemeldet', currentSession.displayName || currentSession.ident, 'Cloud-Sitzung beendet');
          await supabaseClient.auth.signOut();
          showToast('Abgemeldet – Seite ist jetzt im Nur-Ansicht-Modus');
        } else {
          openAuthModal();
        }
      } else {
        if (currentSession.role === 'viewer') {
          openAuthModal();
        } else {
          logAction('access', 'Benutzer abgemeldet', currentSession.displayName || currentSession.ident, 'In Nur-Ansicht-Modus gewechselt');
          currentSession = {
            role: 'viewer',
            ident: '',
            displayName: 'Besucher',
            canEditStructure: false,
            isCloud: false,
            isPreview: false
          };
          localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(currentSession));
          renderAll();
          showToast('Abgemeldet – Nur-Ansicht-Modus aktiv (über „🔒 Login“ wieder anmelden)');
        }
      }
    });

    document.querySelectorAll('[data-auth-mode]').forEach(btn => {
      btn.addEventListener('click', () => setAuthModalTab(btn.getAttribute('data-auth-mode')));
    });

    document.getElementById('authForm').addEventListener('submit', async e => {
      e.preventDefault();
      const ident = document.getElementById('authIdentifier').value.trim();
      const typedDisplayName = (document.getElementById('authDisplayName')?.value || '').trim();
      const pass = document.getElementById('authPassword').value;
      const errBox = document.getElementById('authErrorBox');
      errBox.classList.add('hidden');

      if (supabaseClient) {
        const submitBtn = document.getElementById('authSubmitBtn');
        const authEmail = toAuthEmail(ident);
        if (!authEmail) {
          errBox.textContent = 'Bitte einen gültigen Benutzernamen eingeben.';
          errBox.classList.remove('hidden');
          return;
        }
        pendingAuthDisplayName = typedDisplayName;
        submitBtn.disabled = true;
        try {
          let result;
          if (authModalMode === 'signup') {
            result = await supabaseClient.auth.signUp({
              email: authEmail,
              password: pass,
              options: typedDisplayName ? { data: { display_name: typedDisplayName } } : undefined
            });
          } else {
            result = await supabaseClient.auth.signInWithPassword({ email: authEmail, password: pass });
          }
          if (result.error) throw result.error;
          if (authModalMode === 'signup' && !result.data?.session) {
            errBox.textContent = 'Konto erstellt! (Deaktiviere in Supabase unter Auth → Email „Confirm email“ für sofortigen Login.)';
            errBox.classList.remove('hidden');
          } else {
            authModal.classList.add('hidden');
            logAction('access', 'Benutzer angemeldet (Cloud)', typedDisplayName || toDisplayIdent(authEmail), `Benutzername: ${toDisplayIdent(authEmail)}`);
            showToast('Erfolgreich angemeldet');
          }
        } catch (err) {
          pendingAuthDisplayName = '';
          errBox.textContent = err.message || 'Anmeldung fehlgeschlagen.';
          errBox.classList.remove('hidden');
        } finally {
          submitBtn.disabled = false;
        }
      } else {
        const match = localUsers.find(u => u.ident.toLowerCase() === ident.toLowerCase() && u.pass === pass);
        if (!match) {
          errBox.textContent = 'Ungültiger Benutzername oder Zugangscode.';
          errBox.classList.remove('hidden');
          return;
        }
        if (typedDisplayName) {
          match.displayName = typedDisplayName;
          saveLocalUsers(localUsers);
        }
        currentSession = {
          role: match.role,
          ident: match.ident,
          displayName: match.displayName || match.ident,
          canEditStructure: match.role === 'admin' || Boolean(match.canEditStructure),
          isCloud: false,
          isPreview: false
        };
        localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(currentSession));
        authModal.classList.add('hidden');
        logAction('access', 'Benutzer angemeldet', currentSession.displayName, `Rolle: ${currentSession.role === 'admin' ? 'Admin' : 'Bearbeiter'}`);
        renderAll();
        showToast(`Angemeldet als ${currentSession.displayName} (${currentSession.role === 'admin' ? 'Admin' : 'Bearbeiter'})`);
      }
    });

    // Access Modal Tabs
    document.querySelectorAll('[data-access-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchAccessTab(btn.getAttribute('data-access-tab')));
    });

    // Local Role Preview Switcher (1-click test of Admin / Editor / Read-Only Viewer)
    document.querySelectorAll('[data-preview-role]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (supabaseClient) return;
        const r = btn.getAttribute('data-preview-role');
        currentSession = {
          role: r,
          ident: r === 'viewer' ? '' : r,
          displayName: r === 'admin' ? 'Seiten-Admin' : (r === 'editor' ? 'Bearbeiter-Vorschau' : 'Besucher'),
          canEditStructure: r === 'admin',
          isCloud: false,
          isPreview: true
        };
        localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(currentSession));
        renderAll();
        renderAccessModalContent();
        showToast(`Vorschau aktiv: ${r === 'admin' ? '👑 Admin' : (r === 'editor' ? '✏️ Bearbeiter' : '👁 Besucher (Nur Lesen)')}`);
      });
    });

    // Add Authorized User (Bearbeiter or Admin)
    document.getElementById('addAccessUserBtn').addEventListener('click', async () => {
      const identInp = document.getElementById('newAccIdent');
      const nameInp = document.getElementById('newAccName');
      const passInp = document.getElementById('newAccPass');
      const roleSel = document.getElementById('newAccRole');

      const ident = identInp.value.trim();
      const dName = nameInp.value.trim();
      const pass = passInp.value.trim();
      const role = roleSel.value;

      if (!ident) {
        showToast('Bitte E-Mail bzw. Benutzernamen eingeben.');
        return;
      }

      if (supabaseClient) {
        const authEmail = toAuthEmail(ident);
        if (!authEmail) {
          showToast('Bitte einen gültigen Benutzernamen eingeben.');
          return;
        }
        const { error } = await supabaseClient
          .from('lspd_permissions')
          .upsert({
            email: authEmail,
            display_name: dName || toDisplayIdent(authEmail),
            role,
            can_edit_structure: role === 'admin'
          }, { onConflict: 'email' });
        if (error) {
          showAlertDialog({ title: 'Freischaltung fehlgeschlagen', messageHtml: escapeHtml(error.message), variant: 'danger' });
          return;
        }
        logAction('access', 'Benutzer freigeschaltet (Cloud)', toDisplayIdent(authEmail), `Anzeigename: ${dName || toDisplayIdent(authEmail)} • Rolle: ${role === 'admin' ? 'Admin' : 'Bearbeiter'}`);
        showToast(`${toDisplayIdent(authEmail)} als ${role === 'admin' ? 'Admin' : 'Bearbeiter'} freigeschaltet`);
      } else {
        if (!pass) {
          showToast('Bitte einen lokalen Zugangscode vergeben.');
          return;
        }
        const existingIdx = localUsers.findIndex(u => u.ident.toLowerCase() === ident.toLowerCase());
        const entry = {
          id: 'loc_' + Date.now(),
          ident,
          displayName: dName || ident,
          pass,
          role,
          canEditStructure: role === 'admin'
        };
        if (existingIdx !== -1) localUsers[existingIdx] = entry;
        else localUsers.push(entry);
        saveLocalUsers(localUsers);
        logAction('access', 'Benutzer angelegt / freigeschaltet', ident, `Anzeigename: ${dName || ident} • Rolle: ${role === 'admin' ? 'Admin' : 'Bearbeiter'}`);
        showToast(`Benutzer „${ident}“ gespeichert`);
      }

      identInp.value = '';
      nameInp.value = '';
      passInp.value = '';
      renderAccessModalContent();
    });

    // Cloud SQL Copy & Toggle
    document.getElementById('copySqlSetupBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(SUPABASE_SETUP_SQL);
        showToast('📋 SQL-Setup-Code in die Zwischenablage kopiert!');
      } catch (e) {
        document.getElementById('sqlSetupPreview').classList.remove('hidden');
        showToast('Bitte SQL-Code unten markieren und kopieren.');
      }
    });

    document.getElementById('toggleSqlPreviewBtn').addEventListener('click', () => {
      document.getElementById('sqlSetupPreview').classList.toggle('hidden');
    });

    // Connect / Test Supabase Cloud
    document.getElementById('connectCloudBtn').addEventListener('click', async () => {
      const url = document.getElementById('cfgSupabaseUrl').value.trim();
      const key = document.getElementById('cfgSupabaseKey').value.trim();
      if (!url || !key) {
        showToast('Bitte Supabase Project URL und Anon Key eingeben.');
        return;
      }
      localStorage.setItem(CLOUD_CFG_STORAGE_KEY, JSON.stringify({ url, key }));
      await connectToSupabase(url, key, true);
    });

    // Download ready-to-upload cloud-config.js for GitHub Pages
    document.getElementById('downloadCloudConfigBtn').addEventListener('click', () => {
      const url = document.getElementById('cfgSupabaseUrl').value.trim();
      const key = document.getElementById('cfgSupabaseKey').value.trim();
      if (!url || !key) {
        showToast('Bitte zuerst Supabase Project URL und Anon Key eintragen.');
        return;
      }
      const jsContent = `/* LSPD Mitarbeiterliste - GitHub Pages Cloud-Konfiguration */\nwindow.LSPD_CLOUD_CONFIG = {\n  supabaseUrl: ${JSON.stringify(url)},\n  supabaseAnonKey: ${JSON.stringify(key)}\n};\n`;
      const blob = new Blob([jsContent], { type: 'application/javascript;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'cloud-config.js';
      a.click();
      URL.revokeObjectURL(a.href);
      showToast('📥 Fertige cloud-config.js heruntergeladen!');
    });

    document.getElementById('disconnectCloudBtn').addEventListener('click', () => {
      localStorage.removeItem(CLOUD_CFG_STORAGE_KEY);
      if (supabaseChannel && supabaseClient) {
        supabaseClient.removeChannel(supabaseChannel);
      }
      supabaseClient = null;
      supabaseChannel = null;
      currentSession = {
        role: 'admin',
        ident: 'admin',
        displayName: 'Seiten-Admin',
        canEditStructure: true,
        isCloud: false,
        isPreview: false
      };
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(currentSession));
      renderAll();
      renderAccessModalContent();
      showToast('Cloud getrennt – Lokaler Modus aktiv');
    });

    // --- Mitarbeiterarchiv Events ---
    const archSearchInp = document.getElementById('archiveSearchInput');
    const archClearBtn = document.getElementById('archiveClearSearchBtn');
    archSearchInp.addEventListener('input', () => {
      archiveSearchQuery = archSearchInp.value.trim();
      archClearBtn.classList.toggle('hidden', !archiveSearchQuery);
      if (activeView === 'archive') {
        searchInput.value = archiveSearchQuery;
        clearSearchBtn.classList.toggle('hidden', !archiveSearchQuery);
      }
      renderArchiveView();
    });
    archClearBtn.addEventListener('click', () => {
      archSearchInp.value = '';
      archiveSearchQuery = '';
      archClearBtn.classList.add('hidden');
      if (activeView === 'archive') {
        searchInput.value = '';
        clearSearchBtn.classList.add('hidden');
      }
      renderArchiveView();
    });

    document.getElementById('archiveTbody').addEventListener('click', async e => {
      if (!canEditRoster()) return;

      // Edit exit reason / note
      const reasonEl = e.target.closest('[data-arch-edit-reason]');
      if (reasonEl) {
        const archId = reasonEl.getAttribute('data-arch-edit-reason');
        const entry = (state.archivedEmployees || []).find(x => x.archiveId === archId);
        if (!entry) return;
        const nextReason = await showPromptDialog({
          title: 'Austrittsgrund / Notiz bearbeiten',
          messageHtml: `Vermerk für <strong>${escapeHtml(entry.name)}</strong> anpassen:`,
          placeholder: 'Austrittsgrund / Bemerkung...',
          defaultValue: entry.reason || '',
          confirmText: '💾 Speichern',
          icon: '✎'
        });
        if (nextReason !== null) {
          const oldReason = entry.reason || '—';
          entry.reason = nextReason.trim() || '—';
          entry.lastEditedBy = getCurrentEditorName();
          entry.lastEditedAt = fullTimestampString();
          logAction('archive', 'Archiv-Vermerk bearbeitet', entry.name, `${oldReason} → ${entry.reason}`);
          saveState();
          renderArchiveView();
          showToast('Archiv-Vermerk aktualisiert');
        }
        return;
      }

      // Cycle documented system permission (Admin only)
      const permEl = e.target.closest('[data-arch-cycle-perm]');
      if (permEl && isAdminUser()) {
        const archId = permEl.getAttribute('data-arch-cycle-perm');
        const entry = (state.archivedEmployees || []).find(x => x.archiveId === archId);
        if (!entry) return;
        const order = ['member', 'editor', 'editor_struct', 'admin'];
        const curIdx = order.indexOf(entry.systemPermission || 'member');
        entry.systemPermission = order[(curIdx + 1) % order.length];
        entry.lastEditedBy = getCurrentEditorName();
        entry.lastEditedAt = fullTimestampString();
        logAction('archive', 'Dokumentierte Archiv-Berechtigung geändert', entry.name, `Neuer Status: ${entry.systemPermission}`);
        saveState();
        renderArchiveView();
        showToast('Dokumentierte Berechtigungsstufe aktualisiert');
        return;
      }

      // Restore employee back to active Mitarbeiterverzeichnis
      const restoreBtn = e.target.closest('[data-arch-restore]');
      if (restoreBtn) {
        const archId = restoreBtn.getAttribute('data-arch-restore');
        const entry = (state.archivedEmployees || []).find(x => x.archiveId === archId);
        if (!entry) return;
        const ok = await showConfirmDialog({
          title: 'Mitarbeiter wiedereinstellen',
          messageHtml: `Soll <strong>${escapeHtml(entry.name)}</strong> (ID: <strong>${escapeHtml(entry.passport || '—')}</strong>) wieder in das aktive Mitarbeiterverzeichnis übernommen werden?`,
          confirmText: '↩ Wiedereinstellen',
          variant: 'info',
          icon: '↩'
        });
        if (!ok) return;

        // Check if former DN is still free
        let restoredDn = '';
        const oldNum = parseDnNumber(entry.formerDn);
        let dnWasTaken = false;
        if (oldNum) {
          if (!isDnSlotTaken(state.dnSlots[oldNum])) {
            restoredDn = formatDnNumber(oldNum);
          } else {
            dnWasTaken = true;
          }
        } else if (entry.formerDn) {
          restoredDn = entry.formerDn;
        }

        const targetCatExists = state.categories.some(c => c.id === entry.categoryId);
        const restoredEmp = {
          id: 'emp_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
          passport: entry.passport || '',
          dn: restoredDn,
          name: entry.name || '',
          rank: entry.rank || (state.ranks[state.ranks.length - 1]?.label || ''),
          categoryId: targetCatExists ? entry.categoryId : (state.categories[state.categories.length - 1]?.id || 'officer_plus'),
          phone: entry.phone || '',
          vacation: entry.vacation || '0/3',
          strikes: entry.strikes || '0/3',
          hireDate: entry.hireDate || todayString(),
          promoDate: entry.promoDate || todayString(),
          depts: Array.isArray(entry.depts) ? [entry.depts[0] || '', entry.depts[1] || '', entry.depts[2] || ''] : ['', '', ''],
          modules: { ...(entry.modules || {}) }
        };

        stampEmployeeEdit(restoredEmp, 'Aus Archiv wiedereingestellt');
        state.employees.push(restoredEmp);
        syncEmployeeToDnSystem(restoredEmp, '', '');
        state.archivedEmployees = state.archivedEmployees.filter(x => x.archiveId !== archId);
        logAction('archive', 'Mitarbeiter aus Archiv wiedereingestellt', `${restoredEmp.name} (ID: ${restoredEmp.passport || '—'})`, `DN: ${restoredEmp.dn || 'Keine (besetzt)'} • Rang: ${restoredEmp.rank}`);
        saveState();
        renderAll();
        showToast(
          dnWasTaken
            ? `${restoredEmp.name} wiedereingestellt (ehem. DN ${entry.formerDn} war bereits vergeben → bitte neue DN zuweisen)`
            : `${restoredEmp.name} erfolgreich wiedereingestellt`
        );
        return;
      }

      // Permanently delete single archive entry (Admin only)
      const delArchBtn = e.target.closest('[data-arch-delete]');
      if (delArchBtn && isAdminUser()) {
        const archId = delArchBtn.getAttribute('data-arch-delete');
        const entry = (state.archivedEmployees || []).find(x => x.archiveId === archId);
        if (!entry) return;
        const ok = await showConfirmDialog({
          title: 'Archiv-Eintrag endgültig löschen',
          messageHtml: `Soll der historische Eintrag von <strong>${escapeHtml(entry.name)}</strong> wirklich unwiderruflich aus dem Archiv gelöscht werden?`,
          confirmText: '🗑 Endgültig löschen',
          variant: 'danger'
        });
        if (!ok) return;
        state.archivedEmployees = state.archivedEmployees.filter(x => x.archiveId !== archId);
        logAction('archive', 'Archiv-Eintrag endgültig gelöscht', `${entry.name} (ID: ${entry.passport || '—'})`, 'Unwiderruflich aus Mitarbeiterarchiv entfernt');
        saveState();
        renderAll();
        showToast('Archiv-Eintrag gelöscht');
      }
    });

    // Export Archive CSV
    document.getElementById('exportArchiveCsvBtn').addEventListener('click', () => {
      const list = state.archivedEmployees || [];
      const headers = [
        'Reisepassnr. (ID)', 'Ehem. DN', 'Name', 'Letzter Rang', 'Hauptgruppe',
        'Tel. Nr.', 'Einstellung', 'Letzte Rangänderung', 'Austrittsdatum', 'Austrittsuhrzeit',
        'System-Rechte', 'Abteilungen / Rollen', 'Ausbildungen', 'Urlaub', 'Strikes',
        'Austrittsgrund', 'Archiviert von'
      ];
      const permLabels = {
        admin: 'Seiten-Admin',
        editor_struct: 'Bearbeiter + Struktur',
        editor: 'Bearbeiter',
        member: 'Mitglied'
      };
      const rows = [headers];
      list.forEach(item => {
        rows.push([
          item.passport || '',
          item.formerDn || '',
          item.name || '',
          item.rank || '',
          item.categoryName || '',
          item.phone || '',
          item.hireDate || '',
          item.promoDate || '',
          item.exitDate || '',
          item.exitTime || '',
          permLabels[item.systemPermission] || 'Mitglied',
          (item.depts || []).filter(Boolean).join(', '),
          (item.completedModules || []).map(m => m.short).join(', '),
          item.vacation || '',
          item.strikes || '',
          item.reason || '',
          item.removedBy || ''
        ]);
      });

      const csvContent = '\uFEFF' + rows
        .map(r => r.map(cell => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(';'))
        .join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `LSPD_Mitarbeiterarchiv_${todayString().replace(/\./g, '-')}.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
      logAction('archive', 'Mitarbeiterarchiv als CSV exportiert', 'Archiv-CSV', `${list.length} historische Einträge exportiert`);
      showToast('📊 Mitarbeiterarchiv als CSV exportiert');
    });

    // Clear entire archive (Admin only)
    document.getElementById('clearArchiveBtn').addEventListener('click', async () => {
      if (!isAdminUser()) return;
      if (!state.archivedEmployees || state.archivedEmployees.length === 0) {
        showToast('Das Archiv ist bereits leer.');
        return;
      }
      const prevLen = state.archivedEmployees.length;
      const ok = await showConfirmDialog({
        title: 'Gesamtes Mitarbeiterarchiv leeren',
        messageHtml: `Möchtest du wirklich alle <strong>${prevLen} archivierten Einträge</strong> unwiderruflich löschen?`,
        confirmText: '🗑 Archiv leeren',
        variant: 'danger'
      });
      if (!ok) return;
      state.archivedEmployees = [];
      logAction('archive', 'Gesamtes Mitarbeiterarchiv geleert', 'Mitarbeiterarchiv', `${prevLen} Einträge gelöscht`);
      saveState();
      renderAll();
      showToast('Mitarbeiterarchiv geleert');
    });

    // --- Admin-Only Audit-Logs Events ---
    const logsSearchInp = document.getElementById('logsSearchInput');
    const logsClearSearchBtn = document.getElementById('logsClearSearchBtn');
    logsSearchInp.addEventListener('input', () => {
      if (!isAdminUser()) return;
      logsSearchQuery = logsSearchInp.value.trim();
      logsClearSearchBtn.classList.toggle('hidden', !logsSearchQuery);
      if (activeView === 'logs') {
        searchInput.value = logsSearchQuery;
        clearSearchBtn.classList.toggle('hidden', !logsSearchQuery);
      }
      renderLogsView();
    });
    logsClearSearchBtn.addEventListener('click', () => {
      logsSearchInp.value = '';
      logsSearchQuery = '';
      logsClearSearchBtn.classList.add('hidden');
      if (activeView === 'logs') {
        searchInput.value = '';
        clearSearchBtn.classList.add('hidden');
      }
      renderLogsView();
    });

    document.getElementById('logsCategoryPills').addEventListener('click', e => {
      if (!isAdminUser()) return;
      const pill = e.target.closest('[data-log-cat]');
      if (!pill) return;
      logsCategoryFilter = pill.getAttribute('data-log-cat') || 'all';
      document.querySelectorAll('[data-log-cat]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-log-cat') === logsCategoryFilter);
      });
      renderLogsView();
    });

    document.getElementById('exportLogsCsvBtn').addEventListener('click', () => {
      if (!isAdminUser()) return;
      const headers = ['Zeitpunkt', 'Ausgeführt von', 'Rolle', 'Kategorie', 'Aktion', 'Betroffenes Ziel', 'Details'];
      const rows = [headers];
      auditLogs.forEach(item => {
        rows.push([
          item.ts || '',
          item.actorName || '',
          item.actorRole || '',
          LOG_CATEGORY_META[item.category]?.label || item.category || '',
          item.action || '',
          item.target || '',
          item.details || ''
        ]);
      });
      const csvContent = '\uFEFF' + rows
        .map(r => r.map(cell => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(';'))
        .join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `LSPD_Audit_Logs_${todayString().replace(/\./g, '-')}.csv`;
      a.click();
      URL.revokeObjectURL(a.href);
      showToast('📊 Audit-Logs als CSV exportiert');
    });

    document.getElementById('clearLogsBtn').addEventListener('click', async () => {
      if (!isAdminUser()) return;
      if (auditLogs.length === 0) {
        showToast('Keine Logs zum Leeren vorhanden.');
        return;
      }
      const ok = await showConfirmDialog({
        title: 'Audit-Protokoll leeren',
        messageHtml: `Möchtest du wirklich alle <strong>${auditLogs.length} protokollierten Einträge</strong> unwiderruflich löschen?`,
        confirmText: '🗑 Logs leeren',
        variant: 'danger'
      });
      if (!ok) return;

      if (supabaseClient && currentSession.isCloud) {
        const { error } = await supabaseClient.from('lspd_logs').delete().neq('ts', '');
        if (error) {
          showAlertDialog({ title: 'Fehler beim Löschen', messageHtml: escapeHtml(error.message), variant: 'danger' });
          return;
        }
      }
      auditLogs = [];
      saveLocalAuditLogs();
      renderNavBadges();
      renderLogsView();
      showToast('Audit-Protokoll geleert');
    });
  }

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  bindColorPickerAndDialogEvents();
  bindEvents();
  renderAll();
  initCloudAndAuth();
})();
