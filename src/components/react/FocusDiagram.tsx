import { useState } from 'react';
import type { FocusArea } from '../../data/portfolio';

const positions: Record<FocusArea['id'], string> = {
  architecture: 'top-[10%] left-1/2',
  backend: 'top-[65%] left-[24%]',
  cloud: 'top-[65%] left-[76%]',
};

interface Props {
  areas: FocusArea[];
}

export default function FocusDiagram({ areas }: Props) {
  const [selectedId, setSelectedId] = useState<FocusArea['id']>('architecture');
  const selected = areas.find((area) => area.id === selectedId) ?? areas[0];

  if (!selected) return null;

  return (
    <section
      id="mapa-enfoque"
      aria-labelledby="focus-heading"
      className="scroll-mt-6 border border-line bg-panel/80"
    >
      <div className="border-b border-line px-5 py-4 sm:px-7">
        <h2 id="focus-heading" className="font-mono text-sm text-muted">
          Áreas de enfoque
        </h2>
      </div>

      <div
        role="group"
        aria-label="Selecciona un área para conocer mi enfoque"
        className="notebook-grid relative mx-3 mt-5 aspect-[1.65] sm:mx-5"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full text-line"
        >
          <path
            d="M 50 20 V 48 M 24 65 V 48 H 76 V 65"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {areas.map((area) => (
          <button
            key={area.id}
            type="button"
            aria-pressed={selected.id === area.id}
            aria-controls="focus-description"
            onClick={() => setSelectedId(area.id)}
            className={`absolute -translate-x-1/2 border bg-paper px-3 py-3 font-mono text-sm whitespace-nowrap transition-colors sm:px-5 ${positions[area.id]} ${
              selected.id === area.id
                ? 'border-accent text-accent'
                : 'border-line text-ink hover:border-muted'
            }`}
          >
            {area.label}
          </button>
        ))}
      </div>

      <div
        id="focus-description"
        aria-live="polite"
        aria-atomic="true"
        className="min-h-48 border-t border-line px-5 py-6 sm:px-7"
      >
        <h3 className="mb-3 text-lg font-medium">{selected.title}</h3>
        <p className="max-w-prose text-base leading-relaxed text-muted">
          {selected.description}
        </p>
      </div>
    </section>
  );
}
