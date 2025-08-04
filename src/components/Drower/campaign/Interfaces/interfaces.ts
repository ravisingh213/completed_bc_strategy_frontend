import dayjs from 'dayjs';

import {
  FrameworkType,
  StakeholderGroupsType
} from '../../../../types/interfaces';

export interface CampaignDrawerProps {
  onClose: () => void;
  open: boolean;
  onFormSubmit: (values: any) => void;
  stakeholderGroupsTemplates: StakeholderGroupsType[];
  campaignFormData: any;
  checkedState: boolean[];
  handleCheckboxChange: (
    index: number,
    checked: boolean,
    value: string
  ) => void;
  form: any;
  current: number;
  setCurrent: (current: number) => void;
  confirmBtnDisable: boolean;
  setConfirmBtnDisable: (confirmBtnDisable: boolean) => void;
  userCount: number;
  setUserCount: (userCount: number) => void;
  setCheckedState: React.Dispatch<React.SetStateAction<boolean[]>>;
}

export interface CampaignSendingProps {
  form: any;
}

export interface CampaignPreviewProps {
  form: any;
  checkedState: boolean[];
  stakeholders: StakeholderGroupsType[];
  userCount: number;
  setUserCount: any;
}

export interface CampaignSelectionProps {
  stakeholderGroupsTemplates: StakeholderGroupsType[];
  frameworkDropdownList: FrameworkType[];
  checkedState: boolean[];
  handleCheckboxChange: (
    index: number,
    checked: boolean,
    value: string
  ) => void;
  form: any;
  open: boolean;
  onClose: () => void;
  frameWorkDrop: string[] | null;
  setFrameworkDrop: React.Dispatch<React.SetStateAction<string[] | null>>;
  setCheckedState: React.Dispatch<React.SetStateAction<boolean[]>>;
  campaignFormData: any;
  listError: string;
}
