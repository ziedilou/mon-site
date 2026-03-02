/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Solutions } from './components/Solutions';
import { Timeline } from './components/Timeline';
import { Agents } from './components/Agents';
import { Integration } from './components/Integration';
import { VideoScroll } from './components/VideoScroll';
import { Safety } from './components/Safety';
import { Footer } from './components/Footer';
import ScrollExpandMedia from './components/blocks/scroll-expansion-hero';

import { useState } from 'react';

export default function App() {
  const [introProgress, setIntroProgress] = useState(0);

  return (
    <div className="min-h-screen bg-white text-brand font-sans selection:bg-brand selection:text-white">
      <Navbar scrollProgress={introProgress} />
      <main>
        <ScrollExpandMedia
          scrollToExpand="Scroll to explore the future of safety"
          title="safiyr"
          onProgress={setIntroProgress}
        >
          <Hero />
        </ScrollExpandMedia>
        <Problem />
        <Solutions />
        <Timeline />
        <Agents />
        <Integration />
        <VideoScroll />
        <Safety />
      </main>
      <Footer />
    </div>
  );
}
