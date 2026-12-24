import React from 'react';
import { calculateUChannel } from '../../utils/bendMath';
import { assetUrl } from '../../utils/assetUrl';
import {
  CustomKWarningBanner,
  DiagramBox,
  InputRow,
  OutputRow,
} from '../ParameterRow';

export interface UChannelParams {
  t: number;
  r: number;
  a1: number;
  a2: number;
  leg1: number;
  leg2: number;
  leg3: number;
}

interface UChannelScreenProps {
  params: UChannelParams;
  kFactor: number;
  onChange: (next: UChannelParams) => void;
  onResetKFactor: () => void;
}

export const UChannelScreen: React.FC<UChannelScreenProps> = ({
  params,
  kFactor,
  onChange,
  onResetKFactor,
}) => {
  const { fp, b1, b2 } = calculateUChannel(
    params.t,
    params.r,
    params.a1,
    params.a2,
    params.leg1,
    params.leg2,
    params.leg3,
    kFactor
  );

  return (
    <div className="bg-[#e2e2e2]">
      <CustomKWarningBanner
        kFactor={kFactor}
        onResetToDefault={onResetKFactor}
      />
      <DiagramBox>
        <div className="w-full flex flex-col items-center gap-6">
          <img
            src={assetUrl('assets/aistudio/u_channel_638efd8c.jpg')}
            alt="U channel profile diagram showing thickness t, bend radius r, angles a1 and a2, and legs 1, 2, and 3"
            className="w-full max-w-[540px] h-auto object-contain block"
          />
          <img
            src={assetUrl('assets/aistudio/zee_c931bcfb.jpg')}
            alt="Zee section profile diagram showing thickness t, bend radius r, angles a1 and a2, and legs 1, 2, and 3"
            className="w-[77.92%] max-w-[421px] h-auto object-contain block"
          />
        </div>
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
          label="Bend angle 1 (a1)"
          value={params.a1}
          decimals={1}
          min={1}
          max={179}
          step={0.5}
          onChange={(a1) => onChange({ ...params, a1 })}
        />
        <InputRow
          label="Bend angle 2 (a2)"
          value={params.a2}
          decimals={1}
          min={1}
          max={179}
          step={0.5}
          onChange={(a2) => onChange({ ...params, a2 })}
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
        <InputRow
          label="Leg 3"
          value={params.leg3}
          decimals={3}
          min={0}
          max={500}
          step={0.005}
          onChange={(leg3) => onChange({ ...params, leg3 })}
        />
        <OutputRow label="Flat pattern width (fp)" value={fp} decimals={3} />
        <OutputRow label="Bend line 1 (b1)" value={b1} decimals={3} />
        <OutputRow label="Bend line 2 (b2)" value={b2} decimals={3} />
      </div>

      <DiagramBox>
        <img
          src={assetUrl('assets/aistudio/u_channel_flat_pattern_2_98f37e45.jpg')}
          alt="U channel flat pattern diagram showing bend line 2 b2, bend line 1 b1, and flat pattern width fp"
          className="w-full max-w-[540px] h-auto object-contain block"
        />
      </DiagramBox>
    </div>
  );
};
