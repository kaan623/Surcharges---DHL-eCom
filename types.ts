
export interface FeeDetail {
  id: string;
  category: string;
  name: string;
  description: string;
  charge: string;
  url?: string;
  notes?: string;
}

export interface ApplicabilityMatrixRow {
  feeName: string;
  category: string;
  domestic: {
    parcelExpeditedMax: boolean;
    parcelExpedited: boolean;
    parcelGround: boolean;
    parcelPlusExpedited: boolean;
    parcelPlusGround: boolean;
    bpmExpedited: boolean;
    bpmGround: boolean;
    parcelReturn: boolean;
  };
  international: boolean;
}

export type TabType = 'list' | 'applicability';
