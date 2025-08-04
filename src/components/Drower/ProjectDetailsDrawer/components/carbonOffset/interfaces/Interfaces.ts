export interface COSProjectDetailsProps {
    haveEmissionSource: string;
    setHaveEmissionSource: (value: React.SetStateAction<string>) => void;
    onDesiredBenefitsChange: (selectedValues: any) => void;
    goalIsOther: boolean;
}