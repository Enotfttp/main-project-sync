export interface IModalRequestDeleteConfig {
  component: React.ComponentType<{ params: IModalRequestDeleteParams }>;
  title: string;
  customWidth?: string;
}

export interface IModalRequestDeleteParams {
  id?: string;
}
