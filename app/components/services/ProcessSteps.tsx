import Steps from '../ui/Steps';

const steps = [
  { title: 'Discovery', desc: 'We dig into your business model, audit what you already have and find what is holding growth back.' },
  { title: 'Strategy', desc: 'You get a roadmap: the tech stack, the channels and the content plan, chosen for your business.' },
  { title: 'Execution', desc: 'Small teams work in short sprints, launching campaigns, building features and shipping code.' },
  { title: 'Optimization', desc: 'We read the performance data as it comes in, improve return on spend and scale what works.' },
];

export default function ProcessSteps() {
  return <Steps title="How the work gets done" steps={steps} />;
}
