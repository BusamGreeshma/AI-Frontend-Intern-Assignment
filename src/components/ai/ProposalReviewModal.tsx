import React from 'react';
import { useEditorStore } from '../../store/editor-store';
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  AlertOctagon,
  X,
  ArrowRight,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';

export const ProposalReviewModal: React.FC = () => {
  const {
    aiProposals,
    acceptAIProposal,
    rejectAIProposal,
    acceptAllProposals,
    rejectAllProposals
  } = useEditorStore();

  const handleClose = () => {
    useEditorStore.setState({ aiProposals: [] });
  };

  const pendingCount = aiProposals.filter((p) => p.status === 'pending').length;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 select-none">
      <div className="bg-white rounded-xl shadow-floating border border-app-border max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="p-4 border-b border-app-border bg-slate-50 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-app-accent flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-semibold text-app-text text-sm flex items-center space-x-2">
                <span>AI Proposed Changes</span>
                <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full uppercase">
                  Approval Required
                </span>
              </h3>
              <p className="text-xs text-app-muted">
                Review before/after diffs. Accept or reject each element independently.
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1 rounded-md text-app-muted hover:text-app-text hover:bg-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body - Proposal Cards */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4 bg-app-bg">
          {aiProposals.map((proposal) => (
            <div
              key={proposal.id}
              className={`bg-white rounded-lg border p-4 space-y-3 transition-all ${
                proposal.status === 'accepted'
                  ? 'border-emerald-300 ring-1 ring-emerald-100 bg-emerald-50/20'
                  : proposal.status === 'rejected'
                  ? 'border-slate-200 opacity-60 bg-slate-50'
                  : proposal.status === 'invalid'
                  ? 'border-amber-300 bg-amber-50/30'
                  : 'border-app-border shadow-subtle'
              }`}
            >
              {/* Card Title & Badges */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-xs text-app-text">{proposal.elementName}</span>
                  <span className="text-[10px] font-mono text-app-subtle">#{proposal.elementId}</span>
                  <span className="text-[10px] uppercase font-mono bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded">
                    Scope: {proposal.viewportScope}
                  </span>
                </div>

                {/* Status Badges */}
                {proposal.status === 'accepted' && (
                  <span className="flex items-center space-x-1 text-xs font-semibold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Accepted</span>
                  </span>
                )}
                {proposal.status === 'rejected' && (
                  <span className="flex items-center space-x-1 text-xs font-semibold text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full">
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Rejected</span>
                  </span>
                )}
                {proposal.status === 'invalid' && (
                  <span className="flex items-center space-x-1 text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                    <AlertOctagon className="w-3.5 h-3.5" />
                    <span>Safe Failure</span>
                  </span>
                )}
                {proposal.status === 'pending' && (
                  <span className="text-xs font-semibold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">
                    Pending Review
                  </span>
                )}
              </div>

              {/* Invalid Reason Banner */}
              {proposal.status === 'invalid' && (
                <div className="p-3 bg-amber-100/70 border border-amber-200 rounded-md text-xs text-amber-900 flex items-start space-x-2">
                  <AlertOctagon className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-0.5">Validation Guardrail Triggered</p>
                    <p>{proposal.invalidReason}</p>
                  </div>
                </div>
              )}

              {/* Side-by-Side Diff Table for Pending / Accepted Proposals */}
              {proposal.propertyDiffs.length > 0 && (
                <div className="border border-slate-200 rounded-md overflow-hidden bg-white text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-[11px] font-semibold text-app-muted border-b border-slate-200">
                        <th className="py-1.5 px-3">Property</th>
                        <th className="py-1.5 px-3">Current (Before)</th>
                        <th className="py-1.5 px-3">Proposed (After)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
                      {proposal.propertyDiffs.map((diff, idx) => (
                        <tr key={idx}>
                          <td className="py-2 px-3 font-medium text-app-text capitalize">
                            {diff.property}
                          </td>
                          <td className="py-2 px-3 text-red-600 bg-red-50/40 line-through">
                            {String(diff.before)}
                          </td>
                          <td className="py-2 px-3 text-emerald-700 bg-emerald-50/50 font-semibold">
                            {String(diff.after)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Individual Action Buttons */}
              {proposal.status === 'pending' && (
                <div className="flex items-center justify-end space-x-2 pt-1">
                  <button
                    onClick={() => rejectAIProposal(proposal.id)}
                    className="px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-all flex items-center space-x-1"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Reject</span>
                  </button>

                  <button
                    onClick={() => acceptAIProposal(proposal.id)}
                    className="px-3.5 py-1.5 text-xs font-semibold text-white bg-app-accent hover:bg-app-accent-hover rounded-md shadow-sm transition-all flex items-center space-x-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Accept Change</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Modal Footer with Batch Actions */}
        <div className="p-4 border-t border-app-border bg-slate-50 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs text-app-muted">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Canonical state changes only after explicit acceptance.</span>
          </div>

          <div className="flex items-center space-x-2">
            {pendingCount > 1 && (
              <>
                <button
                  onClick={rejectAllProposals}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-200 hover:bg-slate-300 rounded-md transition-all"
                >
                  Reject All
                </button>
                <button
                  onClick={acceptAllProposals}
                  className="px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-md shadow-sm transition-all"
                >
                  Accept All ({pendingCount})
                </button>
              </>
            )}

            <button
              onClick={handleClose}
              className="px-4 py-1.5 text-xs font-medium text-app-text bg-white border border-app-border hover:bg-app-panel rounded-md transition-all"
            >
              Done / Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
