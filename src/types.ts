export interface CategoryIdea {
  id: string;
  name: string;
  subjek: string;
  topik: string;
  aktiviti: string;
}

export interface SubjectCategory {
  id: string;
  label: string;
  icon: string;
  ideas: CategoryIdea[];
}

export interface RefinementPrompt {
  id: string;
  title: string;
  icon: string;
  prompt: string;
  description: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  type?: 'success' | 'info';
}
