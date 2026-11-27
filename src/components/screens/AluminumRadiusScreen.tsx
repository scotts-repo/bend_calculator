import React, { useState } from 'react';
import {
  ALUMINUM_BEND_RADII,
  SHEET_THICKNESSES,
} from '../../data/aluminumBendData';

interface AluminumRadiusScreenProps {
  onApplyToCalculators?: (thickness: number, radius: number) => void;
}

const formatAlloyHeaderLines = (alloy: string): [string, string | null] => {
  const spaceIdx = alloy.indexOf(' ');
  if (spaceIdx === -1) return [alloy, null];
  return [alloy.slice(0, spaceIdx), alloy.slice(spaceIdx + 1)];
};

export const AluminumRadiusScreen: React.FC<AluminumRadiusScreenProps> = ({
  onApplyToCalculators,
}) => {
  // selectedThicknessIdx = row index (0..13), selectedAlloyIdx = col index (0..15)
  const [selectedThicknessIdx, setSelectedThicknessIdx] = useState<
    number | null
  >(null);
  const [selectedAlloyIdx, setSelectedAlloyIdx] = useState<number | null>(null);
  const [appliedNotice, setAppliedNotice] = useState(false);

  const activeThickness =
    selectedThicknessIdx !== null
      ? SHEET_THICKNESSES[selectedThicknessIdx]
      : null;
  const activeAlloy =
    selectedAlloyIdx !== null ? ALUMINUM_BEND_RADII[selectedAlloyIdx] : null;
  const activeRadius =
    activeAlloy && selectedThicknessIdx !== null
      ? activeAlloy.radii[selectedThicknessIdx]
      : null;

  const handleApply = () => {
    if (!activeThickness || !activeRadius || !onApplyToCalculators) return;
    onApplyToCalculators(Number(activeThickness), Number(activeRadius));
    setAppliedNotice(true);
    window.setTimeout(() => setAppliedNotice(false), 1800);
  };

  return (
    <div className="bg-[#e2e2e2] p-2.5 sm:p-3">
      <div className="bg-white border border-[#3f3f3f]">
        {/* SS5200 Specification Title Header */}
        <div className="px-3 pt-3.5 pb-2.5 border-b border-[#3f3f3f] bg-white text-center">
          <h2 className="text-[14px] sm:text-[17px] font-medium tracking-[0.04em] text-[#111111] uppercase">
            MINIMUM COLD BEND RADII FOR ALUMINUM ALLOY (SS5200)
          </h2>
        </div>

        {/* Interactive Selection & Apply Bar */}
        <div className="px-3 py-2 border-b border-[#3f3f3f] bg-[#f7f7f7] flex flex-wrap items-center justify-between gap-2 min-h-[42px]">
          {activeAlloy && activeThickness && activeRadius ? (
            <>
              <div className="text-[13px] text-[#1a1a1a] tabular-nums">
                <span className="font-semibold">{activeAlloy.alloy}</span>
                <span className="mx-1.5 text-[#666666]">·</span>
                <span>Thickness {activeThickness} in</span>
                <span className="mx-1.5 text-[#666666]">→</span>
                <span>
                  Bend radius{' '}
                  <strong className="font-semibold text-[#0a74d4]">
                    {activeRadius} in
                  </strong>
                </span>
              </div>
              {onApplyToCalculators && (
                <button
                  type="button"
                  onClick={handleApply}
                  className="px-3 py-1.5 text-[12px] font-medium bg-[#0a74d4] hover:bg-[#0863b8] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {appliedNotice
                    ? 'Applied to Calculators'
                    : 'Use thickness and bend radius in Calculators'}
                </button>
              )}
            </>
          ) : (
            <span className="text-[12px] text-[#555555]">
              Select any table cell to highlight thickness &amp; bend radius
            </span>
          )}
        </div>

        {/* SS5200 Table: Sheet Thickness rows (left) × Aluminum Alloy columns (top) */}
        <div className="overflow-x-auto bg-white">
          <table className="w-full border-collapse text-[12px] sm:text-[13px] tabular-nums text-[#1a1a1a]">
            <thead>
              <tr className="bg-white">
                <th
                  scope="col"
                  className="sticky left-0 z-20 bg-white border-b border-r border-[#3f3f3f] px-2 py-2 text-center align-middle text-[10px] sm:text-[11px] leading-[1.2] font-semibold tracking-[0.03em] text-[#111111] min-w-[68px]"
                >
                  <div>THICKNESS</div>
                  <div>OF SHEET</div>
                </th>
                {ALUMINUM_BEND_RADII.map((alloyObj, colIdx) => {
                  const isColSelected = selectedAlloyIdx === colIdx;
                  const [line1, line2] = formatAlloyHeaderLines(alloyObj.alloy);
                  return (
                    <th
                      key={alloyObj.alloy}
                      scope="col"
                      onClick={() =>
                        setSelectedAlloyIdx(isColSelected ? null : colIdx)
                      }
                      className={`border-b border-r last:border-r-0 border-[#3f3f3f] px-1.5 py-2 text-center align-middle font-medium text-[11px] sm:text-[12px] leading-[1.2] cursor-pointer select-none transition-colors min-w-[66px] ${
                        isColSelected
                          ? 'bg-[#0a74d4] text-white'
                          : 'bg-white text-[#111111] hover:bg-[#edf5fc]'
                      }`}
                    >
                      <div className="whitespace-nowrap">{line1}</div>
                      {line2 && (
                        <div className="whitespace-nowrap text-[10px] sm:text-[11px]">
                          {line2}
                        </div>
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="[&>tr:last-child>*]:border-b-0">
              {SHEET_THICKNESSES.map((thickness, rowIdx) => {
                const isRowSelected = selectedThicknessIdx === rowIdx;
                return (
                  <tr
                    key={thickness}
                    className={isRowSelected ? 'bg-[#edf5fc]' : 'bg-white'}
                  >
                    <th
                      scope="row"
                      onClick={() =>
                        setSelectedThicknessIdx(isRowSelected ? null : rowIdx)
                      }
                      className={`sticky left-0 z-10 border-b border-r border-[#3f3f3f] px-2 py-1.5 text-center font-medium cursor-pointer select-none whitespace-nowrap transition-colors ${
                        isRowSelected
                          ? 'bg-[#0a74d4] text-white'
                          : 'bg-white text-[#111111] hover:bg-[#edf5fc]'
                      }`}
                    >
                      {thickness}
                    </th>
                    {ALUMINUM_BEND_RADII.map((alloyObj, colIdx) => {
                      const radius = alloyObj.radii[rowIdx];
                      const isCellSelected =
                        selectedThicknessIdx === rowIdx &&
                        selectedAlloyIdx === colIdx;
                      const isCrosshair =
                        selectedThicknessIdx === rowIdx ||
                        selectedAlloyIdx === colIdx;

                      return (
                        <td
                          key={alloyObj.alloy}
                          onClick={() => {
                            setSelectedThicknessIdx(rowIdx);
                            setSelectedAlloyIdx(colIdx);
                          }}
                          className={`border-b border-r last:border-r-0 border-[#3f3f3f] px-1.5 py-1.5 text-center cursor-pointer select-none transition-colors ${
                            isCellSelected
                              ? 'bg-[#0a74d4] text-white font-semibold'
                              : isCrosshair
                                ? 'bg-[#e6f0fa] text-[#111111]'
                                : 'text-[#1a1a1a] hover:bg-[#f2f6fa]'
                          }`}
                        >
                          {radius}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Spec Sheet Footer Note */}
        <div className="px-3 py-2 border-t border-[#3f3f3f] bg-white text-[11px] text-[#4a4a4a] flex flex-wrap items-center justify-between gap-2">
          <span>Dimensions in inches · Minimum cold inside bend radius</span>
          <span className="font-medium text-[#333333]">Spec Ref: SS5200</span>
        </div>
      </div>
    </div>
  );
};

