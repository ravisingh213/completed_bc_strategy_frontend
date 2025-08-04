import React, {useEffect, useState} from 'react';

interface HeatMapBarProps {
  details: any;
  index: number;
}

const HeatMapBar: React.FC<HeatMapBarProps> = ({details}) => {
  const [pointerPosition, setPointerPosition] = useState<number>(0);

  useEffect(() => {
    const barLimit = details?.benchmark * 2;
    if (details?.value > barLimit) {
      setPointerPosition(100);
    } else {
      const position = (details?.value / barLimit) * 100;
      setPointerPosition(position);
    }
  }, []);

  return (
    <div className="mapBar">
      <div className="analyticCoHeader">
        <div className="headname">{details?.label}</div>
        <div className="prioritycoll-head">
          <span
            className="circle-pointer"
            style={{
              left:
                details?.value > details?.benchmark * 2
                  ? `calc(${pointerPosition}% - 15px)`
                  : `${pointerPosition}%`,
              transition: 'left 0.3s ease'
            }}
          ></span>
          <div className="pointci pointone"></div>
          <div className="pointci pointtwo"></div>
          <div className="pointci pointthree"></div>
        </div>
      </div>
    </div>
  );
};

export default HeatMapBar;
