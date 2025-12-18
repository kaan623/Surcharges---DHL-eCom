
import React from 'react';
import { ApplicabilityMatrixRow } from '../types';

interface ApplicabilityMatrixProps {
  data: ApplicabilityMatrixRow[];
}

const CheckIcon = () => (
  <svg className="h-5 w-5 text-green-500 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
  </svg>
);

const CrossIcon = () => (
  <div className="h-1 w-3 bg-slate-200 mx-auto rounded-full"></div>
);

const ApplicabilityMatrix: React.FC<ApplicabilityMatrixProps> = ({ data }) => {
  return (
    <div className="flex flex-col">
      <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
          <div className="shadow overflow-hidden border-b border-slate-200 sm:rounded-lg">
            <table className="min-w-full divide-y divide-slate-200 border-collapse">
              <thead>
                <tr className="bg-slate-800 text-white divide-x divide-slate-700">
                  <th rowSpan={2} className="px-4 py-6 text-left text-xs font-bold uppercase tracking-wider">
                    Surcharge
                  </th>
                  <th colSpan={8} className="px-4 py-2 text-center text-xs font-bold uppercase tracking-wider border-b border-slate-700 bg-slate-700">
                    Domestic (DHL SmartMail)
                  </th>
                  <th className="px-4 py-2 text-center text-xs font-bold uppercase tracking-wider bg-indigo-900">
                    International
                  </th>
                </tr>
                <tr className="bg-slate-50 text-slate-500 divide-x divide-slate-200 text-[10px] font-bold uppercase">
                  <th className="px-2 py-3 text-center vertical-text w-12">Exp Max</th>
                  <th className="px-2 py-3 text-center vertical-text w-12">Expedited</th>
                  <th className="px-2 py-3 text-center vertical-text w-12">Ground</th>
                  <th className="px-2 py-3 text-center vertical-text w-12">Plus Exp</th>
                  <th className="px-2 py-3 text-center vertical-text w-12">Plus Gnd</th>
                  <th className="px-2 py-3 text-center vertical-text w-12">BPM Exp</th>
                  <th className="px-2 py-3 text-center vertical-text w-12">BPM Gnd</th>
                  <th className="px-2 py-3 text-center vertical-text w-12">Return</th>
                  <th className="px-2 py-3 text-center vertical-text w-12 bg-indigo-50">All Int*</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {data.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-slate-900 border-r border-slate-200">
                      <div className="flex flex-col">
                        <span>{row.feeName}</span>
                        <span className="text-[10px] text-slate-400 font-normal">{row.category}</span>
                      </div>
                    </td>
                    <td className="px-2 py-3 border-r border-slate-100">{row.domestic.parcelExpeditedMax ? <CheckIcon /> : <CrossIcon />}</td>
                    <td className="px-2 py-3 border-r border-slate-100">{row.domestic.parcelExpedited ? <CheckIcon /> : <CrossIcon />}</td>
                    <td className="px-2 py-3 border-r border-slate-100">{row.domestic.parcelGround ? <CheckIcon /> : <CrossIcon />}</td>
                    <td className="px-2 py-3 border-r border-slate-100">{row.domestic.parcelPlusExpedited ? <CheckIcon /> : <CrossIcon />}</td>
                    <td className="px-2 py-3 border-r border-slate-100">{row.domestic.parcelPlusGround ? <CheckIcon /> : <CrossIcon />}</td>
                    <td className="px-2 py-3 border-r border-slate-100">{row.domestic.bpmExpedited ? <CheckIcon /> : <CrossIcon />}</td>
                    <td className="px-2 py-3 border-r border-slate-100">{row.domestic.bpmGround ? <CheckIcon /> : <CrossIcon />}</td>
                    <td className="px-2 py-3 border-r border-slate-100">{row.domestic.parcelReturn ? <CheckIcon /> : <CrossIcon />}</td>
                    <td className="px-2 py-3 bg-indigo-50/50">{row.international ? <CheckIcon /> : <CrossIcon />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 text-xs text-slate-400 italic">
            * Domestic surcharges may also be applicable to International products that include a domestic component.
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicabilityMatrix;
