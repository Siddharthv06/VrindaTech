const PROCESS_STEPS = [
  {
    name: 'Research & direction',
    title: 'We study, then agree the direction.',
    body: 'We research your market and the best sites in it, and agree a clear creative direction before we build anything.',
  },
  {
    name: 'Design & build',
    title: 'We build it to a world-class standard.',
    body: 'We design and build with motion, polish and your brand built in from the start — never added on at the end.',
  },
  {
    name: 'Tested on everything',
    title: 'Every phone. Every browser.',
    body: 'Fast, accessible and flawless on every device — tested with real numbers, not guessed.',
  },
  {
    name: 'Launch & beyond',
    title: 'We launch, hand over, and stay.',
    body: 'A smooth launch, your team trained to run it, and a real support period — backups, security and updates handled, and us available as you grow.',
  },
];

export default function ProcessSection() {
  return (
    <section className="section section--dark" id="how">
      <div className="wrap">
        <div className="shead">
          <p className="eyebrow">How we work</p>
          <h2>
            A real process. Not a <span className="serif coral">guess.</span>
          </h2>
          <p className="sub">
            Four clear stages &mdash; you always know where we are, and what&apos;s next.
          </p>
        </div>

        <div className="steps">
          {PROCESS_STEPS.map((step) => (
            <div key={step.name} className="step">
              <span className="step__track">
                <span className="bar" />
              </span>
              <div className="n">{step.name}</div>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
          ))}
        </div>

        <div className="promise">
          <p>
            Nothing goes live until it passes our{' '}
            <span className="serif">world-class review</span> &mdash; the same standard the best studios in the world work to.
          </p>
        </div>
      </div>
    </section>
  );
}
