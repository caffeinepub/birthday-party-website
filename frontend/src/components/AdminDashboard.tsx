import { useState } from 'react';
import { useGetAllRSVPs, useGetInviteCodes, useGenerateInviteCode } from '../hooks/useQueries';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  Users, UserCheck, UserX, Plus, Copy, Check, Loader2,
  RefreshCw, Key, LayoutDashboard, Link2,
} from 'lucide-react';

export default function AdminDashboard() {
  const { data: rsvps, isLoading: rsvpsLoading, refetch: refetchRSVPs } = useGetAllRSVPs();
  const { data: inviteCodes, isLoading: codesLoading } = useGetInviteCodes();
  const generateCode = useGenerateInviteCode();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const attendingCount    = rsvps?.filter(r => r.attending).length ?? 0;
  const notAttendingCount = rsvps?.filter(r => !r.attending).length ?? 0;
  const totalCount        = rsvps?.length ?? 0;
  const unusedCodes       = inviteCodes?.filter(c => !c.used) ?? [];
  const usedCodes         = inviteCodes?.filter(c => c.used) ?? [];

  const copyInviteLink = (code: string) => {
    navigator.clipboard.writeText(`${window.location.origin}?code=${code}`).then(() => {
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    });
  };

  const formatDate = (timestamp: bigint) => {
    const ms = Number(timestamp / BigInt(1_000_000));
    return new Date(ms).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
    });
  };

  const STATS = [
    {
      icon: Users,
      label: 'Total RSVPs',
      value: totalCount,
      accent: 'oklch(0.60 0.22 290)',
      bg: 'oklch(0.60 0.22 290 / 0.08)',
      border: 'oklch(0.60 0.22 290 / 0.2)',
    },
    {
      icon: UserCheck,
      label: 'Attending 🎉',
      value: attendingCount,
      accent: 'oklch(0.72 0.17 88)',
      bg: 'oklch(0.82 0.19 88 / 0.08)',
      border: 'oklch(0.82 0.19 88 / 0.2)',
    },
    {
      icon: UserX,
      label: 'Not Attending',
      value: notAttendingCount,
      accent: 'oklch(0.60 0.18 15)',
      bg: 'oklch(0.68 0.22 15 / 0.08)',
      border: 'oklch(0.68 0.22 15 / 0.2)',
    },
  ];

  return (
    <div
      className="min-h-screen py-10 px-4 sm:px-6"
      style={{ background: 'oklch(0.97 0.01 88)' }}
    >
      <div className="max-w-6xl mx-auto space-y-8">

        {/* ── Page header ── */}
        <div className="flex items-center gap-3 pb-2">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'oklch(0.14 0.04 265)', border: '1px solid oklch(0.82 0.19 88 / 0.2)' }}
          >
            <LayoutDashboard className="w-5 h-5" style={{ color: 'oklch(0.82 0.19 88)' }} />
          </div>
          <div>
            <h2
              className="font-display font-black text-2xl sm:text-3xl leading-tight"
              style={{ color: 'oklch(0.14 0.04 265)' }}
            >
              Admin Dashboard
            </h2>
            <p className="text-sm font-medium" style={{ color: 'oklch(0.55 0.04 265)' }}>
              Manage your birthday party guest list
            </p>
          </div>
        </div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STATS.map(({ icon: Icon, label, value, accent, bg, border }) => (
            <div
              key={label}
              className="rounded-2xl p-6 text-center transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: 'oklch(1 0 0)',
                border: `1px solid ${border}`,
                boxShadow: `0 2px 16px ${bg}`,
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                style={{ background: bg, border: `1px solid ${border}` }}
              >
                <Icon className="w-6 h-6" style={{ color: accent }} />
              </div>
              <p
                className="font-display font-black text-4xl mb-1"
                style={{ color: accent }}
              >
                {value}
              </p>
              <p className="text-sm font-semibold" style={{ color: 'oklch(0.55 0.04 265)' }}>
                {label}
              </p>
            </div>
          ))}
        </div>

        {/* ── Guest List ── */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: 'oklch(1 0 0)',
            border: '1px solid oklch(0.88 0.03 88)',
            boxShadow: '0 2px 16px oklch(0 0 0 / 0.05)',
          }}
        >
          {/* Card header */}
          <div
            className="flex items-center justify-between px-6 py-5 border-b"
            style={{ borderColor: 'oklch(0.92 0.02 88)' }}
          >
            <div>
              <h3
                className="font-display font-black text-xl"
                style={{ color: 'oklch(0.14 0.04 265)' }}
              >
                Guest List
              </h3>
              <p className="text-sm font-medium mt-0.5" style={{ color: 'oklch(0.55 0.04 265)' }}>
                All submitted RSVPs for the party
              </p>
            </div>
            <button
              onClick={() => refetchRSVPs()}
              disabled={rsvpsLoading}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 disabled:opacity-50"
              style={{
                background: 'oklch(0.97 0.01 88)',
                border: '1px solid oklch(0.88 0.03 88)',
                color: 'oklch(0.40 0.04 265)',
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'oklch(0.93 0.02 88)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'oklch(0.97 0.01 88)')}
            >
              {rsvpsLoading
                ? <Loader2 className="w-4 h-4 animate-spin" />
                : <RefreshCw className="w-4 h-4" />
              }
              <span>Refresh</span>
            </button>
          </div>

          {/* Card body */}
          <div className="p-6">
            {rsvpsLoading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="w-8 h-8 animate-spin" style={{ color: 'oklch(0.72 0.17 88)' }} />
              </div>
            ) : !rsvps || rsvps.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="text-5xl">🎈</div>
                <p className="font-bold text-lg" style={{ color: 'oklch(0.35 0.04 265)' }}>No RSVPs yet!</p>
                <p className="text-sm font-medium" style={{ color: 'oklch(0.60 0.04 265)' }}>
                  Share invite links to get guests to sign up.
                </p>
              </div>
            ) : (
              <ScrollArea className="max-h-96">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ borderBottom: '1px solid oklch(0.92 0.02 88)' }}>
                      {['Guest Name', 'Status', 'Invite Code', 'Submitted'].map(h => (
                        <th
                          key={h}
                          className="text-left pb-3 pr-4 font-bold text-xs tracking-wider uppercase"
                          style={{ color: 'oklch(0.60 0.04 265)' }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rsvps.map((rsvp, idx) => (
                      <tr
                        key={`${rsvp.inviteCode}-${idx}`}
                        className="transition-colors"
                        style={{ borderBottom: '1px solid oklch(0.95 0.01 88)' }}
                        onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'oklch(0.98 0.01 88)')}
                        onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'transparent')}
                      >
                        <td className="py-3.5 pr-4 font-semibold" style={{ color: 'oklch(0.20 0.04 265)' }}>
                          {rsvp.name}
                        </td>
                        <td className="py-3.5 pr-4">
                          {rsvp.attending ? (
                            <span className="badge-attending">🎉 Attending</span>
                          ) : (
                            <span className="badge-not-attending">😢 Not Attending</span>
                          )}
                        </td>
                        <td className="py-3.5 pr-4 font-mono text-xs" style={{ color: 'oklch(0.60 0.04 265)' }}>
                          {rsvp.inviteCode ? rsvp.inviteCode.slice(0, 8) + '…' : '—'}
                        </td>
                        <td className="py-3.5 text-xs font-medium" style={{ color: 'oklch(0.60 0.04 265)' }}>
                          {formatDate(rsvp.timestamp)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </ScrollArea>
            )}
          </div>
        </div>

        {/* ── Invite Codes ── */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: 'oklch(1 0 0)',
            border: '1px solid oklch(0.88 0.03 88)',
            boxShadow: '0 2px 16px oklch(0 0 0 / 0.05)',
          }}
        >
          {/* Card header */}
          <div
            className="flex items-center justify-between px-6 py-5 border-b"
            style={{ borderColor: 'oklch(0.92 0.02 88)' }}
          >
            <div>
              <h3
                className="font-display font-black text-xl flex items-center gap-2"
                style={{ color: 'oklch(0.14 0.04 265)' }}
              >
                <Key className="w-5 h-5" style={{ color: 'oklch(0.60 0.22 290)' }} />
                Invite Codes
              </h3>
              <p className="text-sm font-medium mt-0.5" style={{ color: 'oklch(0.55 0.04 265)' }}>
                Generate and share invite links with your guests
              </p>
            </div>
            <button
              onClick={() => generateCode.mutate()}
              disabled={generateCode.isPending}
              className="btn-gold flex items-center gap-2 px-4 py-2.5 text-sm rounded-lg"
            >
              {generateCode.isPending
                ? <Loader2 className="w-4 h-4 animate-spin" />
                : <Plus className="w-4 h-4" />
              }
              Generate Code
            </button>
          </div>

          {/* Card body */}
          <div className="p-6">
            {codesLoading ? (
              <div className="flex items-center justify-center py-10">
                <Loader2 className="w-6 h-6 animate-spin" style={{ color: 'oklch(0.60 0.22 290)' }} />
              </div>
            ) : unusedCodes.length === 0 ? (
              <div className="text-center py-10 space-y-2">
                <div className="text-4xl">🔑</div>
                <p className="font-bold" style={{ color: 'oklch(0.35 0.04 265)' }}>No unused invite codes</p>
                <p className="text-sm font-medium" style={{ color: 'oklch(0.60 0.04 265)' }}>
                  Generate a code to invite guests!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {unusedCodes.map(code => (
                  <div
                    key={code.code}
                    className="flex items-center justify-between p-4 rounded-xl transition-colors"
                    style={{
                      background: 'oklch(0.60 0.22 290 / 0.04)',
                      border: '1px solid oklch(0.60 0.22 290 / 0.15)',
                    }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'oklch(0.60 0.22 290 / 0.07)')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'oklch(0.60 0.22 290 / 0.04)')}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: 'oklch(0.60 0.22 290 / 0.12)' }}
                      >
                        <Link2 className="w-4 h-4" style={{ color: 'oklch(0.55 0.20 290)' }} />
                      </div>
                      <code
                        className="font-mono text-xs truncate"
                        style={{ color: 'oklch(0.30 0.04 265)' }}
                      >
                        {code.code}
                      </code>
                    </div>
                    <button
                      onClick={() => copyInviteLink(code.code)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold flex-shrink-0 ml-3 transition-all duration-200"
                      style={{
                        background: copiedCode === code.code ? 'oklch(0.65 0.15 160 / 0.12)' : 'oklch(0.60 0.22 290 / 0.10)',
                        border: `1px solid ${copiedCode === code.code ? 'oklch(0.65 0.15 160 / 0.3)' : 'oklch(0.60 0.22 290 / 0.25)'}`,
                        color: copiedCode === code.code ? 'oklch(0.50 0.14 160)' : 'oklch(0.50 0.18 290)',
                      }}
                    >
                      {copiedCode === code.code ? (
                        <><Check className="w-3.5 h-3.5" /> Copied!</>
                      ) : (
                        <><Copy className="w-3.5 h-3.5" /> Copy Link</>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            )}

            {usedCodes.length > 0 && (
              <>
                <Separator className="my-5" />
                <div className="space-y-2">
                  <p
                    className="text-xs font-bold tracking-wider uppercase mb-3"
                    style={{ color: 'oklch(0.65 0.04 265)' }}
                  >
                    Used Codes
                  </p>
                  {usedCodes.map(code => (
                    <div
                      key={code.code}
                      className="flex items-center gap-3 px-4 py-2.5 rounded-xl opacity-50"
                      style={{ background: 'oklch(0.95 0.01 88)' }}
                    >
                      <code className="font-mono text-xs" style={{ color: 'oklch(0.55 0.04 265)' }}>
                        {code.code}
                      </code>
                      <span
                        className="text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{
                          background: 'oklch(0.88 0.03 88)',
                          color: 'oklch(0.55 0.04 265)',
                        }}
                      >
                        Used
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
