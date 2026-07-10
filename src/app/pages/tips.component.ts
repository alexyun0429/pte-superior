import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-tips',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>Exam Tips & Rules</h1>

    <div class="card">
      <div class="card-title">The rules that matter for your 189 application</div>
      <ul>
        <li><strong>Superior English (20 points):</strong> PTE Academic sat on or after 7 Aug 2025 needs
          <strong>L69 / R70 / W85 / S88</strong>, all in one sitting.</li>
        <li><strong>Proficient English (10 points) as the fallback:</strong> L58 / R59 / W69 / S76.</li>
        <li>The result must be from the <strong>3 years before</strong> you apply for the visa.</li>
        <li>Only <strong>test-centre</strong> results count. At-home / online-proctored English tests are not accepted for Australian visas.</li>
        <li>Book through Pearson; results typically arrive within 2 days (no more than 5).</li>
        <li>Always verify current requirements on the Home Affairs website before booking and before lodging.</li>
      </ul>
    </div>

    <div class="card">
      <div class="card-title">Test structure (from 7 Aug 2025)</div>
      <table class="table">
        <thead><tr><th>Part</th><th>Contains</th><th>Feel</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>Speaking & Writing</strong></td>
            <td>Personal intro (unscored), Read Aloud, Repeat Sentence, Describe Image, Re-tell Lecture, Answer Short Question, Respond to a Situation, Summarize Group Discussion, Summarize Written Text, Essay</td>
            <td>The longest part, first, while you are freshest. Your two hard targets live here.</td>
          </tr>
          <tr>
            <td><strong>Reading</strong></td>
            <td>R&W Fill in Blanks, MCQ (multi), Re-order Paragraphs, Fill in Blanks, MCQ (single)</td>
            <td>About 30 minutes, one shared clock. FIB items deserve the time; MCQs do not.</td>
          </tr>
          <tr>
            <td><strong>Listening</strong></td>
            <td>Summarize Spoken Text, MCQs, Fill in Blanks, Highlight Correct Summary, Select Missing Word, Highlight Incorrect Words, Write from Dictation</td>
            <td>Shared clock again, and Write from Dictation is LAST. Bank 6-7 minutes for it, always.</td>
          </tr>
        </tbody>
      </table>
      <p class="small muted">Whole test about 2 hours in one sitting. Exact item counts vary slightly between sittings.</p>
    </div>

    <div class="card">
      <div class="card-title">Cross-scoring map (why the plan looks the way it does)</div>
      <table class="table">
        <thead><tr><th>Task</th><th>Feeds</th><th>Verdict for L69/R70/W85/S88</th></tr></thead>
        <tbody>
          <tr><td>Repeat Sentence</td><td>Speaking + Listening</td><td>Daily, non-negotiable</td></tr>
          <tr><td>Write from Dictation</td><td>Listening + Writing</td><td>Daily, non-negotiable</td></tr>
          <tr><td>R&W Fill in Blanks</td><td>Reading + Writing</td><td>Daily set</td></tr>
          <tr><td>Read Aloud</td><td>Speaking + Reading</td><td>Daily, recorded</td></tr>
          <tr><td>Re-tell Lecture / Group Discussion</td><td>Speaking + Listening</td><td>Several per week</td></tr>
          <tr><td>Describe Image / Respond to Situation</td><td>Speaking only</td><td>Several per week, framework-driven</td></tr>
          <tr><td>Essay / Summarize Written Text</td><td>Writing (+Reading for SWT)</td><td>Multiple per week in weeks 3-5</td></tr>
          <tr><td>Listening FIB / Highlight Incorrect Words</td><td>Listening (+Writing / +Reading)</td><td>Regular drills, easy marks</td></tr>
          <tr><td>All MCQ types, Select Missing Word</td><td>Single skill, low weight</td><td>Strategy only, minimal drilling</td></tr>
        </tbody>
      </table>
    </div>

    <div class="card">
      <div class="card-title">Test-day protocol</div>
      <ul>
        <li>Book a <strong>morning slot</strong> if you can; voice and focus degrade through the day.</li>
        <li>Bring the same <strong>passport</strong> you used to book. Name mismatch = refused entry.</li>
        <li>Arrive 30 minutes early. Use the wait to warm up your voice quietly (hum, read a sign out loud in your head with lip movement).</li>
        <li>At the mic check, speak at your real test volume, position the mic <strong>below your mouth</strong> (not in front) to avoid breath pops, and never touch it again.</li>
        <li>Neighbours will be speaking. Rehearse with background noise in the final week; it should feel normal by test day.</li>
        <li>The personal introduction is unscored: use it to settle your rhythm. Three calm sentences, smile while speaking, it genuinely relaxes delivery.</li>
        <li>If an early item goes badly, it is one item among dozens. The candidates who hit 88 are the ones who reset instantly.</li>
        <li>Watch the shared clocks in Reading and Listening. Write from Dictation is at the very end of Listening: arriving there with under 5 minutes is how strong candidates lose Superior.</li>
      </ul>
    </div>

    <div class="card">
      <div class="card-title">Mock tests: do this, in this order</div>
      <ul>
        <li>Week 1: none. Build mechanics first.</li>
        <li>Week 4: one self-assembled timed Reading block in this app.</li>
        <li>Week 5: one official <strong>Pearson Scored Practice Test</strong> (paid, but it is the only mock scored by the real engine and it includes the two new question types), plus one more full mock.</li>
        <li>Week 6: one final mock early in the week, then taper.</li>
        <li>Score gap rule of thumb: mock scores within 5 points of target = go; 10+ points short in Writing or Speaking = consider moving the booking rather than burning a test fee.</li>
      </ul>
    </div>

    <div class="card">
      <div class="card-title">Official resources (verify everything here)</div>
      <ul>
        <li><a href="https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language/superior-english" target="_blank" rel="noopener">Home Affairs: Superior English score tables</a></li>
        <li><a href="https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language/proficient-english" target="_blank" rel="noopener">Home Affairs: Proficient English score tables</a></li>
        <li><a href="https://www.pearsonpte.com/pte-academic" target="_blank" rel="noopener">Pearson: PTE Academic (booking and format)</a></li>
        <li><a href="https://www.pearsonpte.com/pte-updates-2025/" target="_blank" rel="noopener">Pearson: the Aug 2025 updates and the two new question types</a></li>
        <li><a href="https://www.pearsonpte.com/pte-academic/preparation/scored-practice-test/" target="_blank" rel="noopener">Pearson: Scored Practice Tests</a></li>
      </ul>
      <p class="small muted">
        This app is a training tool, not migration advice. Requirements can change; confirm scores and visa rules
        with the Department of Home Affairs or a registered migration agent before relying on them.
      </p>
    </div>
  `
})
export class TipsComponent {}
