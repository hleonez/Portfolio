import { useId, useRef, useState } from 'react';
import type { ApproachStage } from '../../data/portfolio';

interface Props {
  stages: ApproachStage[];
  aiLabel: string;
  aiNote: string;
  practiceNote: string;
}

export default function FocusDiagram({ stages, aiLabel, aiNote, practiceNote }: Props) {
  const liveId = useId();
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const [selectedId, setSelectedId] = useState(stages[0]?.id ?? '');
  const [changed, setChanged] = useState(false);
  const selected = stages.find((stage) => stage.id === selectedId) ?? stages[0];

  if (!selected) return null;

  function select(id: string) {
    setChanged(true);
    setSelectedId(id);
  }

  function choose(index: number) {
    const stage = stages[index];
    if (!stage) return;
    select(stage.id);
    buttons.current[index]?.focus();
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const current = stages.findIndex((stage) => stage.id === selected.id);
    if (current < 0) return;

    let next = current;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (current + 1) % stages.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (current - 1 + stages.length) % stages.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = stages.length - 1;
    else return;

    event.preventDefault();
    choose(next);
  }

  return (
    <div className="flow-root">
      <div
        className="flow-board notebook-grid"
        role="group"
        aria-label="Etapas para diseñar un sistema"
        onKeyDown={onKeyDown}
      >
        <div className="flow-main">
          <div className="flow-loop" aria-hidden="true">
            <span className="flow-loop-bar" />
          </div>
          <div className="flow-row">
            <span className="flow-rail" aria-hidden="true" />
            <ol className="flow-stages">
              {stages.map((stage, index) => {
                const pressed = stage.id === selected.id;
                return (
                  <li key={stage.id} className="flow-stage">
                    <button
                      ref={(node) => {
                        buttons.current[index] = node;
                      }}
                      type="button"
                      className="flow-node"
                      aria-pressed={pressed}
                      aria-controls={liveId}
                      onClick={() => select(stage.id)}
                    >
                      <span className="flow-number">{stage.number}</span>
                      <span className="flow-name">{stage.name}</span>
                    </button>
                    {stage.facets && stage.facets.length > 0 && (
                      <ul className="flow-facets" aria-label={`Dentro de ${stage.name}`}>
                        {stage.facets.map((facet) => (
                          <li key={facet}>{facet}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
        <div className="flow-ai">
          <p className="flow-ai-label">{aiLabel}</p>
          <p className="flow-ai-note">{aiNote}</p>
        </div>
      </div>

      <p
        id={liveId}
        key={selected.id}
        className="flow-live"
        data-changed={changed ? '' : undefined}
        aria-live="polite"
        aria-atomic="true"
      >
        <span className="flow-live-name">{selected.name}</span>
        <span className="flow-live-text">{selected.description}</span>
      </p>
      <p className="flow-practice">{practiceNote}</p>
    </div>
  );
}
