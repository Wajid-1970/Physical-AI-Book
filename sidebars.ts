import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // Manual sidebar for the Physical AI and Humanoid Robotics book
  bookSidebar: [
    {
      type: 'category',
      label: 'Introduction',
      items: [
        'introduction/intro'
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Part I: Foundations',
      items: [
        'foundations/ch1-introduction-to-physical-ai/index',
        'foundations/ch2-principles-of-humanoid-design/index',
        'foundations/ch3-biomechanics-and-motor-control/index',
        'foundations/ch4-sensorimotor-learning/index'
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Part II: Core Technologies',
      items: [
        'core-technologies/ch5-perception-systems/index',
        'core-technologies/ch6-actuation-control/index',
        'core-technologies/ch7-locomotion-navigation/index',
        'core-technologies/ch8-manipulation-dexterity/index'
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Part III: Intelligence and Cognition',
      items: [
        'intelligence-cognition/ch9-learning-in-physical-systems/index',
        'intelligence-cognition/ch10-cognitive-architectures/index',
        'intelligence-cognition/ch11-human-robot-interaction/index',
        'intelligence-cognition/ch12-social-cognition/index'
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Part IV: Applications and Future Directions',
      items: [
        'applications/ch13-applications-in-healthcare/index',
        'applications/ch14-ethical-considerations/index',
        'applications/ch15-future-challenges/index'
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Appendices',
      items: [
        'appendices/glossary',
        'appendices/bibliography',
        'appendices/index'
      ],
      collapsed: true,
    }
  ],
};

export default sidebars;
