import {SortedStakeholder} from '../enums/Enums';
export const ReorderStakeholders = (stakeholdersGroups: any): any[] => {
  const predefinedOrder = Object.values(SortedStakeholder).map(item => item.value);
  
    return stakeholdersGroups?.sort(
      (a: any, b: any) => 
        predefinedOrder.indexOf(a.stakeHolderGroupId || a.stakeholderId) 
      - predefinedOrder.indexOf(b.stakeHolderGroupId || b.stakeholderId)
    );
  };