/**
 * Opening screen: the name is drawn, filled, then the screen opens from the centre.
 * Pure CSS (see .intro in styles.css), so it also ends without JavaScript.
 */
export function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <svg viewBox="0 0 640 120" className="w-[min(82vw,640px)]">
        <text x="320" y="62" textAnchor="middle" dominantBaseline="central" className="intro-name">
          Emmanuel Okyere
        </text>
      </svg>
    </div>
  );
}
