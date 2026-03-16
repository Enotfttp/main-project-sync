export interface IModalDocumentConfig {
  component: React.ComponentType<{ params: IModalDocumentParams }>;
  title: string;
  customWidth?: string;
}

export interface IModalDocumentParams {
  id: string;
}
