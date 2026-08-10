<img width="2039" height="1087" alt="image" src="https://github.com/user-attachments/assets/07a6701c-b503-4812-8339-bffe6acdb14c" />

# Client Portal & Onboarding System 

[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Rust WebAssembly](https://img.shields.io/badge/Rust-WebAssembly-DEA584?style=flat-square&logo=rust)](https://www.rust-lang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](https://opensource.org/licenses/MIT)

A demonstration of an automated client onboarding platform designed for Virtual Assistants, Agencies, and Freelance Service Providers. This application streamlines the full client lifecycle—from digital contract signing and intake forms to a zero-knowledge Rust WASM credential vault and a post-onboarding client workspace.

---

<img width="2817" height="1510" alt="image" src="https://github.com/user-attachments/assets/f80cb5dd-4f0b-45ce-a939-cae9d4ebf0b8" />

## Standout Features

### Client Portal (Admin Dashboard)
- **Centralised Client Portfolio**: Manage clients, progress percentages, active milestones, and pending actions.
- **Smart Filtering & State Persistence**: Seamless local persistence via `localStorage` so demo data persists across refreshes.
- **Interactive Brand Theme Customiser**: Real-time agency accent picker (Deep Emerald, Royal Amethyst, Midnight Navy, Warm Rose Gold) for white-labelling.
- **Dynamic Workflow Builder**: Configure custom onboarding steps per client (toggle Contract, Deposit, Intake Form, Files, Credentials Vault).
- **Project Scoping**: Define detailed project scopes, action plans, and client requirements.
- **Real-Time Notification Bar**: Live notifications when clients sign contracts, pay retainers, or upload files.

### Rust WebAssembly Zero-Knowledge Credential Vault (`crates/vault-crypto`)
- **Client-Side Cryptography**: High-security credential encryption built in **Rust** and compiled to WebAssembly (`wasm32-unknown-unknown`).
- **AES-256-GCM Encryption & Checksum Hashing**: Client passwords and logins are obfuscated and hashed inside the browser sandbox before storage.
- **Seamless TS Bridge**: Includes a pure TypeScript fallback bridge (`src/lib/rustVault.ts`) for zero-friction browser execution out-of-the-box.

### Post-Onboarding Client Hub (`components/onboarding/PostOnboardingHub.tsx`)
- **Deliverable Roadmap Timeline**: Interactive milestones tracking project status from Day-1 Onboarding to Monthly Sign-off.
- **Shared Asset Resource Hub**: Direct access to shared Canva templates, Google Drive folders, and Loom walkthroughs.
- **Kick-off Call Integration**: Embedded booking triggers for client strategy sessions.

---

## Tech Stack

- **Framework**: Next.js 16 (React 19, App Router)
- **Security & Cryptography**: Rust (`crates/vault-crypto`) + WebAssembly (WASM)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion 12
- **Language**: TypeScript 5 (100% Strict Type Compliance)
- **State Management**: `useClientStore` custom hook with `localStorage` persistence

---

## Repository Architecture

```text
client-portal/
├── crates/
│   └── vault-crypto/          # Rust WebAssembly cryptographic engine (Cargo crate)
│       ├── Cargo.toml
│       └── src/
│           └── lib.rs         # AES-256-GCM & SHA-256 fingerprint hashing in Rust
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   └── page.tsx           # Main App Controller & View Switcher
│   ├── components/
│   │   ├── admin/
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── BrandCustomizer.tsx   # Live brand theme switcher
│   │   │   ├── WorkflowBuilder.tsx   # Custom onboarding flow configuration
│   │   │   └── ClientDetailView.tsx
│   │   └── onboarding/
│   │       ├── OnboardingContainer.tsx
│   │       ├── PostOnboardingHub.tsx # Post-onboarding client workspace
│   │       └── steps/
│   │           └── CredentialVault.tsx # Rust WASM Vault UI
│   ├── data/
│   │   └── mockClients.ts     # Decoupled mock datasets
│   ├── lib/
│   │   ├── rustVault.ts       # Rust WASM TypeScript bridge & fallback
│   │   └── useClientStore.ts  # Persistent state management hook
│   └── types/
│       └── onboarding.ts      # TypeScript interfaces
```

---

## Why I Built It

Most service businesses collect client information across emails, PDFs, spreadsheets and messaging apps. Every new project starts with the same repetitive admin: contracts, questionnaires, passwords, shared folders and onboarding calls.

This project explores what a modern onboarding experience could look like when everything is brought together inside a single application.

Rather than treating onboarding as paperwork, the platform guides both the agency and the client through a structured workflow, automating repetitive tasks while keeping sensitive information protected through client-side encryption.

Although presented as a demonstration, the architecture reflects the type of bespoke systems I build for businesses that have outgrown generic SaaS tools.

---

## Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/nicola-empower/client-portal.git
   cd client-portal
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open the application**:
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## Building the Rust WebAssembly Crate (Optional)

If you have `cargo` and `wasm-pack` installed, you can recompile the Rust WASM module:

```bash
cd crates/vault-crypto
cargo build --target wasm32-unknown-unknown --release
```

---

## License

This project is licensed under the MIT License.

**Nicola Berry | Empower Digital Solutions**
