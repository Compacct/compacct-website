import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Smooth scrolling for mouse / trackpad users. Anchors keep a small offset for the sticky bar.
new Lenis({
  autoRaf: true,
  lerp: 0.1,
  anchors: { offset: -70 },
});
