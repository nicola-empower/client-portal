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
    | 'event-planning';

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

export interface ClientData {
    contractSigned: boolean;
    signature?: string;
    paymentStatus: 'pending' | 'paid';
    formData: Record<string, any>;
    files: string[];
    credentials: Record<string, string>;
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
}
