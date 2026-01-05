export interface DocumentSection {
  id: string;
  title: string;
  type: 'list_items' | 'text' | 'table';
  content: string;
  order: number;
}

export interface SolicitationProject {
  id: string;
  title: string;
  status: 'draft' | 'open' | 'closed';
  template: string;
  department: string;
  projectId: string | null;
  sections: DocumentSection[];
}

