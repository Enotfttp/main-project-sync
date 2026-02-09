export interface IModalAddRequestConfig {
  component: React.ComponentType<{ params: IParams }>;
  title: string;
  customWidth?: string;
}

export interface IParams {
  id: string | "new";
}

export interface IInitial {
  login: string;
  password: string;
}
