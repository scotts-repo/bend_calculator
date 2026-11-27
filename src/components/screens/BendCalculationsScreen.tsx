import React from 'react';
import {
  calculateBend,
  DEFAULT_K_FACTOR,
  formatDim,
} from '../../utils/bendMath';
import { assetUrl } from '../../utils/assetUrl';
import {
  DiagramBox,
  FormulaRow,
  InputRow,
  OutputRow,
  SectionBand,
} from '../ParameterRow';

export interface BendParams {
  t: number;
  r: number;
  a: number;
  k: number;
}

interface BendCalculationsScreenProps {
  params: BendParams;
  sharedKFactor: number;
  onChange: (next: BendParams) => void;
  onApplySharedKFactor: (k: number) => void;
  onResetSharedKFactor: () => void;
}

export const BendCalculationsScreen: React.FC<BendCalculationsScreenProps> = ({
  params,
  sharedKFactor,
  onChange,
  onApplySharedKFactor,
  onResetSharedKFactor,
}) => {
  const { sb, ba, bd, halfBd } = calculateBend(
    params.t,
    params.r,
    params.a,
    params.k
  );
  const isCustomK = Math.abs(params.k - DEFAULT_K_FACTOR) > 1e-6;
  const isAppliedToOtherTabs =
    isCustomK && Math.abs(sharedKFactor - params.k) <= 1e-6;

  return (
    <div className="bg-[#e2e2e2]">
      <DiagramBox>
        <img
          src={assetUrl('assets/aistudio/bend_6c392ecd.jpg')}
          alt="Sheet metal bend diagram showing thickness t, bend radius r, bend angle a, set back sb, and bend allowance ba"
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
          label="K factor (k)"
          value={params.k}
          decimals={3}
          min={0}
          max={1}
          step={0.001}
          onChange={(k) => onChange({ ...params, k })}
        />
        {isCustomK && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-[#eaf2fb] border-b border-[#d4d4d4]">
            <span className="text-[12px] text-[#0a4d8c] tabular-nums">
              {isAppliedToOtherTabs
                ? `Using custom k factor (${formatDim(params.k, 3)}) on other tabs`
                : `Custom k factor (${formatDim(params.k, 3)}) entered`}
            </span>
            {isAppliedToOtherTabs ? (
              <button
                type="button"
                onClick={onResetSharedKFactor}
                className="px-3 py-1.5 text-[12px] font-medium bg-[#475569] hover:bg-[#334155] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset other tabs to .445
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onApplySharedKFactor(params.k)}
                className="px-3 py-1.5 text-[12px] font-medium bg-[#0a74d4] hover:bg-[#0863b8] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Use custom k factor in other tabs
              </button>
            )}
          </div>
        )}
        <OutputRow label="Set back (sb)" value={sb} decimals={3} />
        <OutputRow label="Bend allowance (ba)" value={ba} decimals={3} />
        <OutputRow label="Bend deduction" value={bd} decimals={3} />
        <OutputRow label="1/2 bend deduction" value={halfBd} decimals={3} />
      </div>

      <SectionBand title="Formulas" />

      <div>
        <FormulaRow
          name="Set back"
          expression={
            <span className="inline-flex items-center justify-center">
              <span>(r+t)•tan(</span>
              <span className="inline-flex flex-col items-center leading-tight mx-0.5">
                <span className="border-b border-[#222222] px-1 pb-0.5">a</span>
                <span className="pt-0.5">2</span>
              </span>
              <span>)</span>
            </span>
          }
        />
        <FormulaRow
          name="Bend allowance"
          expression={
            <>
              <span className="inline-flex items-center justify-center gap-1.5">
                <span className="inline-flex flex-col items-center leading-tight">
                  <span className="border-b border-[#222222] px-1 pb-0.5">
                    π•a
                  </span>
                  <span className="pt-0.5">180</span>
                </span>
                <span>•(r+k•t)</span>
              </span>
              <span className="block text-[13px] text-[#555555] mt-1.5">
                Default k factor is .445
              </span>
            </>
          }
        />
        <FormulaRow name="Bend deduction" expression="2sb-ba" />
      </div>
    </div>
  );
};
