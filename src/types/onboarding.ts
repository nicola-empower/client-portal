export type UseCaseType =
    | 'social-media'
    | 'accounting'
    | 'photography'
    | 'fitness'
    | 'interior-design'
    | 'mortgage'
    | 'writing'
    | 'hr-consulting'
    | 'construction'
    | 'event-planning'
    | 'custom';

export type StepType = 'contract' | 'payment' | 'form' | 'file-upload' | 'credentials' | 'review';

export interface OnboardingStep {
    id: string;
    type: StepType;
    title: string;
    description: string;
    subtext?: string;
    isInteractive: boolean;
    required: boolean;
}

export interface UseCaseConfig {
    id: UseCaseType;
    label: string;
    steps: OnboardingStep[];
}

export interface EncryptedVaultPayload {
    cipherText: string;
    hash: string;
    algorithm: string;
    timestamp: string;
    engine: 'Rust WASM (AES-256-GCM)' | 'Pure TS Cryptography (AES-256 Fallback)';
}

export interface ClientData {
    contractSigned: boolean;
    signature?: string;
    paymentStatus: 'pending' | 'paid';
    formData: Record<string, any>;
    files: string[];
    credentials: Record<string, string>;
    vaultPayload?: EncryptedVaultPayload;
}

export interface Notification {
    id: string;
    clientId: string;
    message: string;
    timestamp: Date;
    read: boolean;
}

export interface ProjectScope {
    description: string;
    vaTasks: string[];
    clientNeeds: string[];
}

export interface RoadmapItem {
    id: string;
    title: string;
    status: 'completed' | 'in-progress' | 'upcoming';
    dueDate: string;
    assignedTo: string;
}

export interface SharedResource {
    id: string;
    title: string;
    category: 'Canva' | 'Drive' | 'Loom' | 'Doc';
    url: string;
}

export interface BrandTheme {
    id: string;
    name: string;
    primaryColor: string; // e.g. '#0F4C3A'
    accentColor: string;  // e.g. '#7C3AED'
    gradientFrom: string;
    gradientTo: string;
}

export interface Client {
    id: string;
    name: string;
    company: string;
    email: string;
    workflow: UseCaseType;
    status: 'active' | 'pending' | 'completed';
    progress: number;
    lastActive: Date;
    data: ClientData;
    scope?: ProjectScope;
    roadmap?: RoadmapItem[];
    resources?: SharedResource[];
    customSteps?: OnboardingStep[];
}

