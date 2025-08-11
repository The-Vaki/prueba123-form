// New form data structure - customize these fields based on your requirements
export interface NewFormData {
  // Example fields - replace with your actual requirements
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
  startDate: string;
  endDate: string;
  budget: number;
  assignedTo: string;
  status: 'draft' | 'active' | 'completed';
  notes: string;
  attachments: File[];
  isPublic: boolean;
  termsAccepted: boolean;
}

export interface NewFormStep {
  id: number;
  title: string;
  subtitle: string;
  fields: string[];
}

export interface NewFormValidationErrors {
  [key: string]: string;
}