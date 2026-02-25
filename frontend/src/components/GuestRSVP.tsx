import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useSubmitRSVP } from '../hooks/useQueries';
import { CheckCircle2, PartyPopper, Loader2, AlertCircle, Ticket } from 'lucide-react';

export default function GuestRSVP() {
  const [name, setName] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [attending, setAttending] = useState<boolean>(true);
  const [submitted, setSubmitted] = useState(false);
  const submitRSVP = useSubmitRSVP();

  useEffect(() => {
    const codeFromUrl = new URLSearchParams(window.location.search).get('code');
    if (codeFromUrl) setInviteCode(codeFromUrl);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    submitRSVP.mutate(
      { name: name.trim(), attending, inviteCode },
      { onSuccess: () => setSubmitted(true) }
    );
  };

  /* ── Success state ── */
  if (submitted) {
    return (
      <div
        className="max-w-lg mx-auto rounded-3xl overflow-hidden animate-scale-in"
        style={{
          background: 'oklch(1 0 0)',
          border: '1px solid oklch(0.82 0.19 88 / 0.25)',
          boxShadow: '0 8px 48px oklch(0.82 0.19 88 / 0.18)',
        }}
      >
        {/* Gradient header */}
        <div
          className="h-2"
          style={{
            background: 'linear-gradient(90deg, oklch(0.82 0.19 88), oklch(0.68 0.22 15), oklch(0.60 0.22 290))',
          }}
        />
        <div className="p-10 text-center space-y-5">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
            style={{
              background: 'linear-gradient(135deg, oklch(0.82 0.19 88 / 0.15), oklch(0.82 0.19 88 / 0.05))',
              border: '2px solid oklch(0.82 0.19 88 / 0.3)',
            }}
          >
            <CheckCircle2 className="w-10 h-10" style={{ color: 'oklch(0.72 0.17 88)' }} />
          </div>

          <div>
            <h3
              className="font-display font-black text-3xl mb-2"
              style={{ color: 'oklch(0.14 0.04 265)' }}
            >
              {attending ? 'See you there! 🎉' : "We'll miss you! 😢"}
            </h3>
            <p className="text-base font-medium" style={{ color: 'oklch(0.50 0.04 265)' }}>
              {attending
                ? `Thanks ${name}! Your RSVP is confirmed. Get ready for an amazing party!`
                : `Thanks for letting us know, ${name}. We hope to see you next time!`}
            </p>
          </div>

          <div className="flex justify-center gap-3 text-2xl pt-2">
            {['🎊', '🎈', '🎂', '🎈', '🎊'].map((e, i) => (
              <span
                key={i}
                className="animate-float"
                style={{ animationDelay: `${i * 0.3}s`, display: 'inline-block' }}
              >
                {e}
              </span>
            ))}
          </div>

          <button
            onClick={() => {
              setSubmitted(false);
              setName('');
              setInviteCode('');
              setAttending(true);
            }}
            className="mt-2 text-sm font-semibold transition-colors"
            style={{ color: 'oklch(0.72 0.17 88)' }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'oklch(0.82 0.19 88)')}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'oklch(0.72 0.17 88)')}
          >
            Submit another RSVP →
          </button>
        </div>
      </div>
    );
  }

  /* ── Form ── */
  return (
    <div
      className="max-w-lg mx-auto rounded-3xl overflow-hidden"
      style={{
        background: 'oklch(1 0 0)',
        border: '1px solid oklch(0.88 0.03 88)',
        boxShadow: '0 4px 32px oklch(0 0 0 / 0.08)',
      }}
    >
      {/* Decorative header */}
      <div
        className="relative px-8 pt-8 pb-6 text-center overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, oklch(0.14 0.04 265) 0%, oklch(0.20 0.06 280) 100%)',
        }}
      >
        {/* Subtle glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 80% at 50% 100%, oklch(0.82 0.19 88 / 0.12), transparent)',
          }}
          aria-hidden="true"
        />
        <div className="relative z-10">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{
              background: 'oklch(0.82 0.19 88 / 0.15)',
              border: '1px solid oklch(0.82 0.19 88 / 0.3)',
            }}
          >
            <Ticket className="w-7 h-7" style={{ color: 'oklch(0.82 0.19 88)' }} />
          </div>
          <h3
            className="font-display font-black text-2xl mb-1"
            style={{
              background: 'linear-gradient(135deg, oklch(0.96 0.06 88), oklch(0.82 0.19 88))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Sign Me Up! 🎈
          </h3>
          <p className="text-sm font-medium" style={{ color: 'oklch(1 0 0 / 0.5)' }}>
            Fill out the form below to RSVP for the birthday bash
          </p>
        </div>
      </div>

      {/* Form body */}
      <div className="px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <Label
              htmlFor="name"
              className="text-sm font-bold"
              style={{ color: 'oklch(0.25 0.04 265)' }}
            >
              Your Name <span style={{ color: 'oklch(0.68 0.22 15)' }}>*</span>
            </Label>
            <Input
              id="name"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter your name…"
              required
              className="fancy-input h-12 text-sm"
            />
          </div>

          {/* Invite Code */}
          <div className="space-y-2">
            <Label
              htmlFor="inviteCode"
              className="text-sm font-bold"
              style={{ color: 'oklch(0.25 0.04 265)' }}
            >
              Invite Code{' '}
              <span className="font-normal text-xs" style={{ color: 'oklch(0.60 0.04 265)' }}>
                (optional)
              </span>
            </Label>
            <Input
              id="inviteCode"
              value={inviteCode}
              onChange={e => setInviteCode(e.target.value)}
              placeholder="Enter invite code if you have one…"
              className="fancy-input h-12 text-sm"
            />
          </div>

          {/* Attendance */}
          <div className="space-y-3">
            <Label className="text-sm font-bold" style={{ color: 'oklch(0.25 0.04 265)' }}>
              Will you be attending?
            </Label>
            <RadioGroup
              value={attending ? 'yes' : 'no'}
              onValueChange={val => setAttending(val === 'yes')}
              className="grid grid-cols-2 gap-3"
            >
              <label
                htmlFor="attending-yes"
                className="flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200"
                style={{
                  borderColor: attending ? 'oklch(0.82 0.19 88 / 0.6)' : 'oklch(0.88 0.03 88)',
                  background: attending ? 'oklch(0.82 0.19 88 / 0.06)' : 'transparent',
                }}
              >
                <RadioGroupItem value="yes" id="attending-yes" />
                <div>
                  <p className="font-bold text-sm" style={{ color: 'oklch(0.14 0.04 265)' }}>🎉 Yes!</p>
                  <p className="text-xs" style={{ color: 'oklch(0.55 0.04 265)' }}>I'll be there</p>
                </div>
              </label>
              <label
                htmlFor="attending-no"
                className="flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200"
                style={{
                  borderColor: !attending ? 'oklch(0.68 0.22 15 / 0.5)' : 'oklch(0.88 0.03 88)',
                  background: !attending ? 'oklch(0.68 0.22 15 / 0.06)' : 'transparent',
                }}
              >
                <RadioGroupItem value="no" id="attending-no" />
                <div>
                  <p className="font-bold text-sm" style={{ color: 'oklch(0.14 0.04 265)' }}>😢 No</p>
                  <p className="text-xs" style={{ color: 'oklch(0.55 0.04 265)' }}>Can't make it</p>
                </div>
              </label>
            </RadioGroup>
          </div>

          {/* Error */}
          {submitRSVP.isError && (
            <div
              className="flex items-center gap-2 p-3 rounded-xl text-sm font-medium"
              style={{
                background: 'oklch(0.68 0.22 15 / 0.08)',
                border: '1px solid oklch(0.68 0.22 15 / 0.25)',
                color: 'oklch(0.50 0.18 15)',
              }}
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>
                {submitRSVP.error?.message?.includes('already')
                  ? 'An RSVP with this name already exists!'
                  : 'Something went wrong. Please try again.'}
              </span>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitRSVP.isPending || !name.trim()}
            className="btn-gold w-full h-13 flex items-center justify-center gap-2 text-base py-4 rounded-xl"
          >
            {submitRSVP.isPending ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Submitting…
              </>
            ) : (
              <>
                <PartyPopper className="w-5 h-5" />
                Submit RSVP
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
