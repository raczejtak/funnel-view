
export interface FunnelStage {
  label: string;
  value: string;
  subValue?: string;
}

export interface KPIPillData {
  label: string;
  value: string;
}

export interface CalloutData {
  label: string;
  value: string;
  type?: 'default' | 'alert' | 'metric';
}
