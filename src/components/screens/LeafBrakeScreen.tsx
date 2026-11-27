import React from 'react';
import { calculateLeafBrake } from '../../utils/bendMath';
import { assetUrl } from '../../utils/assetUrl';
import {
  CustomKWarningBanner,
  DiagramBox,
  InputRow,
  OutputRow,
  SectionBand,
} from '../ParameterRow';

export interface LeafBrakeParams {
  t: number;
  r: number;
  a: number;
  leg1: number;
  leg2: number;
}

interface LeafBrakeScreenProps {
  params: LeafBrakeParams;
  kFactor: number;
  onChange: (next: LeafBrakeParams) => void;
  onResetKFactor: () => void;
}

export const LeafBrakeScreen: React.FC<LeafBrakeScreenProps> = ({
  params,
  kFactor,
  onChange,
  onResetKFactor,
}) => {
  const { fp, slOut, slIn } = calculateLeafBrake(
    params.t,
    params.r,
    params.a,
    params.leg1,
    params.leg2,
    kFactor
  );

  return (
    <div className="bg-[#e2e2e2]">
      <CustomKWarningBanner
        kFactor={kFactor}
        onResetToDefault={onResetKFactor}
      />
      <DiagramBox>
        <img
          src={assetUrl('assets/aistudio/angle_6dc78f5d.jpg')}
          alt="Angle profile diagram showing metal thickness t, bend radius r, bend angle a, leg 1, and leg 2"
          className="w-full max-w-[520px] h-auto object-contain block"
        />
      </DiagramBox>

      <div>
        <InputRow
          label="Metal thickness (t)"
          value={params.t}
          decimals={3}
          min={0.001}
          max={5}
          step={0.001}
          onChange={(t) => onChange({ ...params, t })}
        />
        <InputRow
          label="Bend radius (r)"
          value={params.r}
          decimals={3}
          min={0}
          max={20}
          step={0.001}
          onChange={(r) => onChange({ ...params, r })}
        />
        <InputRow
          label="Bend angle (a)"
          value={params.a}
          decimals={1}
          min={1}
          max={179}
          step={0.5}
          onChange={(a) => onChange({ ...params, a })}
        />
        <InputRow
          label="Leg 1"
          value={params.leg1}
          decimals={3}
          min={0}
          max={500}
          step={0.005}
          onChange={(leg1) => onChange({ ...params, leg1 })}
        />
        <InputRow
          label="Leg 2"
          value={params.leg2}
          decimals={3}
          min={0}
          max={500}
          step={0.005}
          onChange={(leg2) => onChange({ ...params, leg2 })}
        />
        <OutputRow label="Flat pattern width (fp)" value={fp} decimals={3} />
      </div>

      <SectionBand title="Sight line for Leg 1 (sl)" />

      <div>
        <OutputRow label="Leg 1 out" value={slOut} decimals={3} />
        <DiagramBox>
          <img
            src={assetUrl('assets/aistudio/leaf_brake_flange_out_2b9ada57.jpg')}
            alt="Leaf brake Leg 1 out diagram showing sight line distance sl from left edge to leaf brake nose"
            className="w-full max-w-[400px] h-auto object-contain block"
          />
        </DiagramBox>

        <OutputRow label="Leg 1 in" value={slIn} decimals={3} />
        <DiagramBox>
          <img
            src={assetUrl('assets/aistudio/leaf_brake_flange_in_2_ea083121.jpg')}
            alt="Leaf brake Leg 1 in diagram showing sight line distance sl under clamping bar"
            className="w-full max-w-[400px] h-auto object-contain block"
          />
        </DiagramBox>
      </div>
    </div>
  );
};
