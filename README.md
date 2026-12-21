# LSPD Mitarbeiterliste & Dienstnummernsystem

Moderne Personalverwaltungs-Webanwendung für das **Los Santos Police Department (LSPD)** im Dark-Glassmorphism-Design.

## Funktionen

- **📋 Mitarbeiterverzeichnis**:
  - Alle 5 Hauptgruppen (`Leaderschaft`, `Department Lead`, `High Command`, `Command`, `Officer und weitere`) und alle **30 Ränge** (`30. Chief of Police` bis `01. Visitor`).
  - Alle **8 Abteilungen** (`SWAT`, `PR`, `TOW`, `TF`, `PA`, `APU`, `HR`, `IAD`) mit automatischen Live-Statistikzählern und bis zu 3 Abteilungs-/Rollen-Slots pro Mitarbeiter.
  - **14 Ausbildungs-/Modul-Spalten** (`GA` bis `AKS`) direkt per Klick umschaltbar, sowie Direktbearbeitung in der Tabelle (Inline-Editing).
  - Beliebig erweiterbar über **`⚙ Struktur`** (eigene Ränge, Badges, Farben per modernem Dark-Farbwähler, eigene Spalten & eigenes Logo).
- **🔢 Dienstnummernsystem (`LSPD 01 – LSPD 420`)**:
  - 14×30-Übersichtsmatrix (Grün = frei, Rot = belegt) + vierzehn 30er-Blöcke (`00 - 30` bis `391 - 420`).
  - Rechts die **ID (Reisepassnr.)** eintragen → links wird automatisch der **Name** aus dem Mitarbeiterverzeichnis eingetragen, die Dienstnummer **rot hinterlegt** und automatisch beim Mitarbeiter im Verzeichnis gespeichert (auch manuell bearbeitbar).
- **🗄️ Mitarbeiterarchiv**:
  - Entfernte Mitarbeiter werden automatisch mit **Eintritts- & Austrittsdatum**, berechneter Dienstzeit, ehemaliger Dienstnummer, letztem Rang, Abteilungen/Rollen, absolvierten Ausbildungen, System-Rechten und Austrittsgrund archiviert (inkl. 1-Klick-Wiedereinstellung & CSV-Export).
- **👥 Rollen- & Zugriffsverwaltung + Live-Cloud-Speicherung für GitHub Pages**:
  - **👑 Admin**: Voller Zugriff inkl. Zugriffsverwaltung & Struktur.
  - **✏️ Bearbeiter**: Darf Mitarbeiter & Dienstnummern bearbeiten (optional auch Struktur).
  - **👁 Besucher (Nur Ansicht)**: Jeder mit dem Link ohne Freigabe sieht live den aktuellen Stand, kann aber nichts verändern.

## Live-Speicherung für alle Besucher auf GitHub Pages einrichten (Supabase)

Da GitHub Pages statische Dateien hostet, sorgt eine kostenlose **Supabase-Datenbank** dafür, dass **alle Besucher deines Links immer denselben aktuellen Live-Stand** sehen:

1. Kostenloses Projekt auf [supabase.com](https://supabase.com) erstellen.
2. Auf der Website oben auf **`👥 Zugriff` → `☁️ GitHub Pages & Cloud-Datenbank`** klicken, den **SQL-Setup-Code kopieren** und im Supabase **SQL Editor** einmal ausführen (`Run`).
3. Deine Supabase **Project URL** und den öffentlichen **anon / public Key** in [`cloud-config.js`](./cloud-config.js) eintragen (oder direkt im Dialog die fertige `cloud-config.js` herunterladen) und ins Repository committen.
4. Über **`🔒 Login` → `Konto aktivieren (Neu)`** einmalig anmelden – der erste Account wird automatisch als **Haupt-Admin** registriert und kann danach unter **`👥 Zugriff`** weitere Bearbeiter per E-Mail freischalten.
