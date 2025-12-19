import React from 'react';
import './Animation.css';

class Animation extends React.Component {
  render() {
    return (
      <section className="animation-scene" aria-label="Electron flow animation">
        <h2 className="animation-title">Electron Flow</h2>

        <div className="wires">
          <div className="wire">
            <div className="wire-track">
              <span className="electron color-1" aria-hidden="true" />
              <span className="electron color-2" aria-hidden="true" />
              <span className="electron color-3" aria-hidden="true" />
            </div>
          </div>

          <div className="wire">
            <div className="wire-track">
              <span className="electron color-4" aria-hidden="true" />
              <span className="electron color-2" aria-hidden="true" />
            </div>
          </div>

          <div className="wire">
            <div className="wire-track">
              <span className="electron color-3" aria-hidden="true" />
              <span className="electron color-1" aria-hidden="true" />
              <span className="electron color-4" aria-hidden="true" />
            </div>
          </div>
        </div>

        <p className="legend">Electrons (colored dots) flowing along conducting wires. Reduced motion is honored.</p>
      </section>
    );
  }
}

export default Animation;