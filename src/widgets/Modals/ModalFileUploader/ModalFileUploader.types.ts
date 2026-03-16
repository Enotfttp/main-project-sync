export interface IModalFileUploaderConfig {
    component: React.ComponentType<{ params: IModalFileUploaderParams }>;
    title: string;
    customWidth?: string;
  }
  
  export interface IModalFileUploaderParams {
    title?: string;
  }
  