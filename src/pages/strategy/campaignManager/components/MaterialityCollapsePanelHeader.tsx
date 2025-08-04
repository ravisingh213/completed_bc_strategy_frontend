import React from 'react';


interface MPanelHeaderProps {
    stakeholderGroup: any
}

const MaterialityCollapsePanelHeader: React.FC<MPanelHeaderProps> = ({stakeholderGroup}) => {
    interface Result {
        highCount: number;
        mediumCount: number;
        lowCount: number;
    };
    const getHighMediumLowCount =
        (stakeholderGroup: { pillars: Array<{ kpiRec: Array<{ score: string }> }> }): Result => {
            let highCount = 0;
            let mediumCount = 0;
            let lowCount = 0;

            stakeholderGroup?.pillars?.forEach((pillar) => {
                pillar.kpiRec.forEach((kpi) => {
                    const importance = parseFloat(kpi.score);

                    if (importance >= 4) {
                        highCount++;
                    } else if (importance >= 2 && importance <= 3.9) {
                        mediumCount++;
                    } else if (importance < 1.9) {
                        lowCount++;
                    }
                });
            });

            return {
                highCount,
                mediumCount,
                lowCount
            };
        };

    const result = getHighMediumLowCount(stakeholderGroup || []);

    return (
        <div className="header-compaign-matrix">
            <span className="headm">{stakeholderGroup?.name}</span>{' '}
            <div className="mprog_bars barone">{result?.highCount}</div>{' '}
            <div className="mprog_bars bartwo">{result?.mediumCount}</div>{' '}
            <div className="mprog_bars barthree">{result?.lowCount}</div>
        </div>
    );
};

export default MaterialityCollapsePanelHeader;