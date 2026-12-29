import type { ReactNode } from 'react';

const TEAM_A = ['M', 'N', 'S', 'F', 'B'];
const TEAM_B = ['L', 'D', 'J', 'R', 'S'];

function Check({ label, status }: { label: string; status: string }) {
  return (
    <div className="flex items-center justify-between rounded-[10px] bg-app-bg px-3.5 py-3 text-xl">
      {label}
      <span className="font-sans text-sm font-semibold text-app-accent">{status}</span>
    </div>
  );
}

function Avatars({ initials, className }: { initials: string[]; className: string }) {
  return (
    <span className="flex -space-x-2">
      {initials.map((initial) => (
        <span
          key={initial}
          className={`flex h-[26px] w-[26px] items-center justify-center rounded-full border-2 bg-app-bg font-sans text-[11px] font-semibold ${className}`}
        >
          {initial}
        </span>
      ))}
    </span>
  );
}

/** Small pieces of the app's own screens, keyed by the step number in howItWorks.ts. All data is made up. */
const VISUALS: Record<string, ReactNode> = {
  '01': (
    <>
      <Check label="Teléfono" status="Verificado" />
      <Check label="Selfie" status="Verificada" />
      <p className="text-center font-sans text-[15px] font-normal text-app-body">Ya podés anotarte</p>
    </>
  ),
  '02': (
    <>
      <div className="flex justify-between text-[17px]">
        <span className="text-app-accent">EQUIPO A</span>
        <span>EQUIPO B</span>
      </div>
      <div className="flex items-center justify-between text-[42px] font-extrabold leading-none">
        <span>1 042</span>
        <span className="text-[22px] italic text-app-muted">VS</span>
        <span>1 038</span>
      </div>
      <div className="flex h-1.5 gap-[3px]">
        <span className="flex-1 rounded-l bg-app-accent" />
        <span className="flex-1 rounded-r bg-white" />
      </div>
      <div className="flex justify-between">
        <Avatars initials={TEAM_A} className="border-app-accent" />
        <Avatars initials={TEAM_B} className="border-white" />
      </div>
    </>
  ),
  '03': (
    <>
      <span className="text-[30px] font-extrabold italic leading-none">COMPLEJO SUR</span>
      <div className="grid grid-cols-3 divide-x divide-white/15 rounded-[10px] border border-white/15">
        {[
          ['LUNES', '20:00'],
          ['FORMATO', '5 VS 5'],
          ['FICHAS', '100'],
        ].map(([label, value]) => (
          <div key={label} className="whitespace-nowrap px-2.5 py-2 text-[21px] leading-tight">
            <span className="block text-[13px] text-app-secondary">{label}</span>
            {value}
          </div>
        ))}
      </div>
      <span className="slant bg-app-accent py-2.5 text-center text-xl leading-snug text-app-bg">CONFIRMAR</span>
    </>
  ),
  '04': (
    <>
      <div className="flex flex-col gap-1.5 text-[23px] font-extrabold leading-tight">
        <span className="slant bg-app-accent px-6 py-[7px] text-app-bg">GANÉ</span>
        <span className="slant bg-[#3a3a36] px-6 py-[7px]">EMPATE</span>
        <span className="slant bg-[#3a3a36] px-6 py-[7px]">PERDÍ</span>
      </div>
      <p className="text-center text-[19px] leading-none text-app-body">
        <span className="text-[28px] text-app-accent">+16</span> MMR
      </p>
    </>
  ),
};

export default function StepVisual({ step }: { step: string }) {
  return (
    <div
      className="flex h-[216px] flex-col justify-center gap-3 rounded-2xl bg-app-surface px-5 font-display font-bold text-app-text"
      aria-hidden="true"
    >
      {VISUALS[step]}
    </div>
  );
}
