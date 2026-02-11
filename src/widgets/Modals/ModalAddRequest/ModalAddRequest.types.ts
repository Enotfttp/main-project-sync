export interface IModalAddRequestConfig {
  component: React.ComponentType<{ params: IModalAddRequestParams }>;
  title: string;
  customWidth?: string;
}

export interface IModalAddRequestParams {
  id: string | "new";
}

export type TActionTypes = "message" | "fill" | "fill-comsMessages";
