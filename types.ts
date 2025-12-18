export enum StageId {
  PURIFICATION = 'purification',
  INGOT_GROWTH = 'ingot_growth',
  WAFER_PROCESSING = 'wafer_processing',
  DEPOSITION = 'deposition',
  PHOTOLITHOGRAPHY = 'photolithography',
  ETCHING = 'etching',
  ION_IMPLANTATION = 'ion_implantation',
  METALLIZATION = 'metallization',
  DICING_TEST = 'dicing_test',
  PACKAGING = 'packaging'
}

export interface ChipStage {
  id: StageId;
  title: string;
  shortDesc: string;
  longDesc: string;
  iconName: string;
  color: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}