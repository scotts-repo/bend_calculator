import React from 'react';
import { calculateHolesDistance } from '../../utils/bendMath';
import { assetUrl } from '../../utils/assetUrl';
import {
  DiagramBox,
  FormulaRow,
  InputRow,
  OutputRow,
  SectionBand,
} from '../ParameterRow';

export interface HolesParams {
  r: number;
  h: number;
}

interface HolesOnCircleScreenProps {
  params: HolesParams;
  onChange: (next: HolesParams) => void;
}

export const HolesOnCircleScreen: React.FC<HolesOnCircleScreenProps> = ({
  params,
  onChange,
}) => {
  const distance = calculateHolesDistance(params.r, params.h);

  return (
    <div className="bg-[#e2e2e2]">
      <DiagramBox>
        <img
          src={assetUrl('assets/aistudio/holes_3114e980.jpg')}
          alt="Holes on a circle diagram showing bolt circle radius r and chord distance between holes d"
          className="w-full max-w-[400px] h-auto object-contain block"
        />
      </DiagramBox>

      <div>
        <InputRow
          label="Radius (r)"
          value={params.r}
          decimals={3}
          min={0.001}
          max={1000}
          step={0.005}
          onChange={(r) => onChange({ ...params, r })}
        />
        <InputRow
          label="Number of holes (h)"
          value={params.h}
          decimals={0}
          min={2}
          max={360}
          step={1}
          onChange={(h) => onChange({ ...params, h })}
        />
        <OutputRow
          label="Distance between holes (d)"
          value={distance}
          decimals={3}
        />
      </div>

      <SectionBand title="Formula" />

      <div>
        <FormulaRow
          name="Distance between holes"
          expression="2r•sin(180/h)"
        />
      </div>
    </div>
  );
};
