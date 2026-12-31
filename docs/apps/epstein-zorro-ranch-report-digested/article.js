'use strict';

const reportPath = '../../pdf/New-Mexico-Survivors-Truth-Commission-Final-Report.pdf';
const originalReportPath = 'https://www.nmlegis.gov/Committee/HISC/HR1_Final%20Report_COMPLETE_v5.1.pdf';
function reportLinks(page, label) {
  const fragment = page ? '#page=' + page : '';
  return `<span class="report-links"><a class="citation" href="${reportPath}${fragment}" target="_blank" rel="noopener" title="Open the cached report">${label}</a><a class="original" href="${originalReportPath}${fragment}" target="_blank" rel="noopener" aria-label="Original New Mexico Legislature PDF${page ? ', page '+page : ''}" title="Open the original on the New Mexico Legislature website">Original ↗</a></span>`;
}
const pages = (page, label, text = 'Report, pp. ' + label) => reportLinks(page, text);
function recommendationSources(ranges) {
  return ranges.split(',').map(range => {
    const label = range.trim();
    return reportLinks(label.split('–')[0], (label.includes('–') ? 'pp. ' : 'p. ') + label);
  }).join(' ');
}

function recommendationSection() {
  const index = commissionRecommendations.map(([title], i) =>
    `<li><a href="#recommendation-${i + 1}">${title}</a></li>`).join('');
  const entries = commissionRecommendations.map(([title, source, proposal, rows, analysis], i) => {
    const number = i + 1;
    const evidence = rows.map(([event, detail, refs]) => `
      <tr>
        <th scope="row">${event}</th>
        <td>${detail}</td>
        <td class="sources">${recommendationSources(refs)}</td>
      </tr>`).join('');
    return `
      <section class="recommendation" id="recommendation-${number}" aria-labelledby="proposal-${number}">
        <h3 id="proposal-${number}">${number}. ${title}</h3>
        <p><strong>Commission proposal.</strong> ${proposal} ${recommendationSources(source)}</p>
        <table aria-labelledby="proposal-${number}">
          <thead><tr><th scope="col">Issue or event</th><th scope="col">People, roles and evidence</th><th scope="col">Report pages</th></tr></thead>
          <tbody>${evidence}</tbody>
        </table>
        <p><strong>Analysis.</strong> ${analysis} ${number === 12 ? '<a href="#embryo-selection">Read about the advertising review</a>.' : ''}</p>
        <a class="back" href="#recommendations">All recommendations</a>
      </section>`;
  }).join('');
  return `
    <section id="recommendations" aria-labelledby="recommendations-heading">
      <h2 id="recommendations-heading">The commission’s 18 recommendations</h2>
      <p>Each table connects a proposal to events in the report and describes the roles of the people involved. The analysis explains the connection, including where it is an inference. A complaint records an allegation. A settlement records a resolution.</p>
      <p>The final chapter lists the task force at 16 and equal treatment at 17. The summary reverses them. This guide follows the final chapter. Representative William A. Hall II dissented on civil filing deadlines and extending the commission. ${pages(10,'10','Summary, p. 10')} · ${pages(323,'323–328','Final chapter, pp. 323–328')} · ${pages(329,'329–332','Hall’s letter, pp. 329–332')}</p>
      <ol class="recommendation-index">${index}</ol>
      ${entries}
    </section>`;
}

const style = document.createElement('style');
style.textContent = `
:root {
  --navy:#193448;
  --petrol:#0b5c59;
  --pale:#e2f1ee;
  --gold:#ad7737;
  --ink:#222e33;
  --muted:#52626a;
  --line:#cbd1cc;
  --paper:#f8f7f1;
  font: 16px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}
* {box-sizing:border-box}
body {margin:0; background:var(--paper);color:var(--ink)}
a {color:var(--petrol);text-underline-offset:.2em}
a:hover {text-decoration-thickness:2px}
p,h1,h2,h3,figure {margin:0}
main {width:min(1180px, 92%);margin:auto}
nav, .masthead, .actions {display:flex;align-items:center;gap:1.2rem}
nav {border-bottom:1px solid var(--line);padding:1.2rem 0;font-size:.9rem}
nav a, .actions a {font-weight:600}
nav > a:first-child {margin-right:auto;color:var(--navy);text-decoration:none}
.masthead {display:grid;grid-template-columns:1fr 1.03fr;gap:clamp(24px,4vw,62px);padding:clamp(30px,5vw,72px) 0 2rem}
.kicker {font-size:.8rem;font-weight:650;color:var(--petrol);letter-spacing:.07em;text-transform:uppercase}
h1,h2,h3 {font-family:Georgia,serif;font-weight:normal;color:var(--navy)}
h1 {font-size:clamp(3.35rem,5.7vw,5.5rem);line-height:1.02;letter-spacing:-.045em;margin:.55rem 0 1.1rem}
.byline {font-size:.93rem;color:var(--muted)}
.purpose {margin:1.1rem 0 0;padding:.8rem 1rem;border-left:3px solid var(--gold);background:#eeeee6;font-size:.96rem;line-height:1.5}
.purpose .citation {font-size:inherit;font-weight:650}
.lead {font:clamp(1.22rem,1.8vw,1.54rem)/1.43 Georgia,serif;margin:1.25rem 0}
.actions {flex-wrap:wrap;margin-top:1.5rem;font-size:.95rem}
.actions a:first-child {background:var(--petrol);color:white;padding:.76rem 1rem;text-decoration:none;border-radius:3px}
.actions a:first-child:hover {background:var(--navy)}
img {display:block;width:100%;height:auto}
figcaption,.citation {font: .84rem/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
figcaption {color:var(--muted);margin-top:.65rem}
.story {border-top:1px solid var(--line);max-width:880px;margin:1rem auto 0;padding-top:1rem}
.story h2, #recommendations>h2, #explorer>h2 {font-size:clamp(1.75rem,3vw,2.55rem);letter-spacing:-.03em;line-height:1.14;margin:2rem 0 1rem}
.story p {font:1.2rem/1.62 Georgia,serif;margin-bottom:1.1rem}
.story .citation {white-space:nowrap}
.timeline {margin:2rem 0}
.timeline > a {display:block}
.citation{white-space:nowrap}
.timeline img {background:white}
@media(min-width:701px){.timeline ol {display:none}}
#recommendations {max-width:980px;margin:3rem auto 0;border-top:2px solid var(--navy)}
#recommendations, .recommendation {scroll-margin-top:1.25rem}
#recommendations p {max-width:80ch;line-height:1.62;margin:1rem 0}
.recommendation-index {columns:2;column-gap:3rem;padding-left:1.7rem;color:var(--muted);margin:1.5rem 0}
.recommendation-index li {break-inside:avoid;padding:.28rem 0 .28rem .3rem}
.recommendation-index a {font-weight:600}
.recommendation {padding:1.8rem 0;border-top:1px solid var(--line)}
.recommendation h3 {font-size:clamp(1.45rem,2.5vw,1.9rem);line-height:1.2}
.recommendation table {border-collapse:collapse;width:100%;font-size:.95rem;line-height:1.52;text-align:left}
.recommendation th, .recommendation td {vertical-align:top;padding:.8rem;border-bottom:1px solid var(--line)}
.recommendation thead {background:var(--pale);color:var(--petrol)}
.recommendation tbody th {width:23%;color:var(--navy)}
.recommendation .sources {width:10rem}
.recommendation .report-links {white-space:nowrap;font-size:.84rem}
.recommendation .back {font-size:.9rem;font-weight:600}
@media(max-width:760px) {
  .recommendation-index {columns:1}
  .recommendation table, .recommendation tbody, .recommendation tr, .recommendation tbody th, .recommendation td {display:block;width:100%}
  .recommendation thead {position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
  .recommendation tr {border-top:1px solid var(--line);padding:1rem 0}
  .recommendation tbody th, .recommendation td {padding:0;border:0}
  .recommendation tbody th {margin-bottom:.25rem}
  .recommendation .sources {display:flex;width:auto;flex-wrap:wrap;gap:.35rem 1rem;margin-top:.45rem}
}
#explorer {border-top:2px solid var(--navy);margin-top:3rem;scroll-margin-top:1.2rem;font-size:.94rem}
#explorer .intro {max-width:88ch;margin-bottom:1.1rem}
#explorer .intro a {font-weight:600}
#explorer .workspace h2 {font:600 1.03rem/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
#explorer h3 {font-size:1.4rem}
#explorer .list {height:clamp(310px,46vh,550px)}
#explorer .tools {gap:.55rem}
#explorer .tools input[type=search] {flex:1 1 210px}
#explorer .tools .scope {font-size:.9rem}
#explorer .tools select {font-size:.9rem}
#explorer .item {padding:14px 15px}
#explorer .tag {font-size:.83rem}
#explorer .scope-note {max-width:95ch}
#explorer #detail {scroll-margin-top:1rem}
footer {margin:3rem 0;padding:1.5rem 0;border-top:1px solid var(--line);display:grid;grid-template-columns:1fr 1fr;gap:2rem;color:var(--muted);font-size:.91rem}
footer h2 {font-size:1.3rem;margin-bottom:.6rem}
@media(max-width:920px) {
  .masthead {grid-template-columns:1fr}
  .masthead figure {max-width:750px}
  nav {flex-wrap:wrap;gap:.6rem 1.2rem}
}
@media(max-width:700px) {
  nav > a:first-child {width:100%}
  .masthead {padding-top:1.6rem}
  h1 {font-size:clamp(2.65rem,12vw,4rem)}
  .story p {font-size:1.1rem}
  .timeline > a {display:none}
  .timeline ol {display:grid;gap:.75rem;list-style:none;padding:0}
  .timeline li {border-left:3px solid var(--gold);padding:0 1rem}
  .timeline strong {display:block;color:var(--petrol)}
  #explorer .list {height:auto}
  footer {grid-template-columns:1fr}
}
`;
document.head.append(style);

document.body.insertAdjacentHTML('beforeend', `
<main id="top">
  <nav aria-label="Report navigation">
    <a href="#top">Zorro Ranch report digest</a>
    <a href="#recommendations">Recommendations</a>
    <a href="#explorer">Evidence explorer</a>
    ${reportLinks(null, 'Full report (PDF)')}
  </nav>
  <article>
    <header class="masthead">
      <div>
        <p class="kicker">New Mexico Survivors Truth Commission · December 2026</p>
        <h1>Epstein at<br>Zorro Ranch</h1>
        <p class="byline">Bjørn Remseth · With AI assistance</p>
        <p class="purpose">This digest aims to clarify the commission’s findings and make its evidence easier to examine. It is not a substitute for the report. AI extracted the information under human guidance and may have made errors. For details, ${reportLinks(null, 'read the full report')}.</p>
        <p class="lead">The New Mexico Survivors Truth Commission found that Jeffrey Epstein trafficked and sexually abused women and girls at Zorro Ranch over decades. Federal prosecutors omitted New Mexico from their 2019 indictment. State investigators then stopped gathering evidence.</p>
        <p>${pages(6,'6–8')} · ${pages(175,'175–176')} · ${pages(198,'198–202')}</p>
        <div class="actions">
          <a href="#explorer">Explore the evidence</a>
          <a href="../../pdf/epstein-zorro-ranch-report-digested.pdf">Read the complete digest (PDF)</a>
        </div>
      </div>
      <figure>
        <img src="./assets/ranch.jpg" alt="Aerial view of the buildings and grounds of Zorro Ranch in New Mexico." width="999" height="666">
        <figcaption>Aerial view of Zorro Ranch. The commission reproduced this image from <i>United States v. Maxwell</i> on ${pages(57,'57','p. 57')}.</figcaption>
      </figure>
    </header>
    <div class="story">
      <h2>What survivors described</h2>
      <p>When Annie Farmer arrived at the ranch in 1996, she was 16. She expected help with her education. At Ghislaine Maxwell’s trial, Farmer described how Maxwell touched her sexually during a massage. The next morning, Epstein climbed into her bed. Farmer said the ranch was so isolated that she felt she had to wait for the encounter to end. ${pages(115,'115–116')}</p>
      <p>The commission identified at least nine people who described trafficking or abuse at the ranch. Epstein and Maxwell brought some there after grooming them elsewhere. Staff also recruited local massage therapists. Rachel Benavidez told the FBI that she worked at the ranch for three years. She described repeated pressure to return after Epstein assaulted her. ${pages(102,'102–107')} · ${pages(123,'123–125')}</p>
      <h2>How the investigation stalled</h2>
      <p>In 2006, Farmer told federal agents about the abuse. Agents visited the ranch in 2007 and interviewed its manager. In 2008, Epstein pleaded guilty in Florida to procuring a minor for prostitution and soliciting prostitution. A gap in New Mexico’s rules allowed him to avoid registering there as a sex offender. ${pages(137,'137–146')} · ${pages(173,'173–174')}</p>
      <p>In 2019, federal prosecutors in New York asked New Mexico investigators to stop interviewing their witnesses. Attorney General Hector Balderas interpreted the request broadly. His office stopped collecting evidence while it waited for the federal case to proceed. That indictment covered New York and Palm Beach. The commission found that federal prosecutors failed to pursue the New Mexico allegations or share the evidence with state authorities. ${pages(175,'175–176')} · ${pages(198,'198–202')}</p>
      <figure class="timeline">
        <a href="./assets/timeline.png" target="_blank" rel="noopener">
          <img src="./assets/timeline.png" loading="lazy" alt="1996: Annie Farmer visits at 16 and later testifies about abuse. 2007: A call cuts short the FBI interview with the ranch manager. 2008: Epstein pleads guilty to two Florida offenses, including procuring a minor. 2019: New Mexico stops gathering evidence after a federal request about witness interviews. 2021: A jury convicts Maxwell after two witnesses describe trafficking and abuse in New Mexico. 2026: The House establishes the commission and the state reopens its investigation.">
        </a>
        <ol aria-label="Key events from 1996 to 2026">
          <li><strong>1996</strong>Annie Farmer visits the ranch at 16. She later testifies about abuse there.</li>
          <li><strong>2007</strong>FBI agents interview the ranch manager. A call from the main office cuts the interview short.</li>
          <li><strong>2008</strong>Epstein pleads guilty to two Florida offenses, including procuring a minor for prostitution.</li>
          <li><strong>2019</strong>New Mexico stops gathering evidence after a federal request about witness interviews.</li>
          <li><strong>2021</strong>A jury convicts Maxwell. Two witnesses describe trafficking and abuse in New Mexico.</li>
          <li><strong>2026</strong>The New Mexico House creates the commission. The state reopens its investigation.</li>
        </ol>
        <figcaption>Key events from 1996 to 2026. ${pages(32,'32–41')} · ${pages(63,'63','p. 63')} · ${pages(137,'137','p. 137')} · ${pages(173,'173–174')} · ${pages(198,'198–202')}</figcaption>
      </figure>
      <h2>What the records establish</h2>
      <p>Of 227 recorded flights to or from Albuquerque and Santa Fe on Epstein’s aircraft, only two records identify the ranch airstrip as a departure point or destination. Passenger lists were incomplete. A flight entry alone cannot establish what someone did after landing. ${pages(80,'80–82')}</p>
      <p>Maxwell’s 2021 federal conviction rested in part on testimony about New Mexico. Epstein died before trial on the 2019 federal charges. The commission’s discussion of possible state charges names Epstein and Maxwell and leaves other potential participants unspecified. ${pages(63,'63','p. 63')} · ${pages(135,'135–136')} · ${pages(295,'295','p. 295')}</p>
      <p>The report documents five flights by former Governor Bill Richardson on Epstein’s planes, as well as campaign contributions and repeated meetings. Virginia Giuffre separately testified that Epstein and Maxwell sent her to New Mexico for sex with Richardson. He denied meeting her. The commission found an apparent conflict of interest and could not resolve whether the two ever met. ${pages(127,'127','p. 127')} · ${pages(226,'226–247')}</p>
      <p>Former attorney general Gary King and his running mate Deb Haaland flew on a 2014 campaign charter booked through an Epstein company. Both said they were unaware of the connection at the time. The commission found no Epstein-linked contributions to Haaland’s campaign and no evidence that King influenced the registration decision. ${pages(258,'258–262')}</p>
      <p>Survivors alleged that Sarah Kellen recruited minors and paid victims. Kellen told Congress that Epstein repeatedly raped her and threatened her life. Lesley Groff acknowledged scheduling massages and denied knowing of abuse or minors. Survivors disputed parts of her testimony. ${pages(67,'67–69')}</p>
      <p>Civil complaints alleged that attorney Darren Indyke and accountant Richard Kahn helped finance and conceal trafficking. Both denied knowing of wrongdoing. A class settlement authorized payments of up to $35 million. ${pages(64,'64–65')} · ${pages(321,'321','p. 321')}</p>
      <h2>Accounts of abuse at the ranch</h2>
      <p>In a civil complaint, Jane Doe 2 described an assault by an assistant whom the report leaves unnamed. A separate account describes childhood abuse by three men. ${pages(110,'110–113')} · ${pages(128,'128','p. 128')}</p>
      <p>Some names appear in a single account. On page 128, one woman reported childhood sexual abuse by Bill Clinton, Leslie Wexner and John Goodman at the ranch. The report provides no further identifying details for John Goodman and gives no independent corroboration for that account. The commission explains that its mandate did not allow it to decide the truth of every survivor account. ${pages(107,'107','p. 107, note 403')} · ${pages(128,'128','p. 128')}</p>
      <p>Another woman alleged that Epstein and King photographed her topless at age ten. She attributed a later rape to Epstein alone. The commission cites no corroborating photographs or additional witnesses for the allegation about King. ${pages(128,'128','p. 128')}</p>
      <p>Former staff recalled seeing Prince Andrew at the ranch. Giuffre separately alleged in a civil suit that he abused her as a minor. The suit settled. The report does not place that alleged abuse at the ranch. ${pages(88,'88–89')} · ${pages(127,'127','p. 127')}</p>
      <h2 id="embryo-selection">Why the report discusses embryo selection</h2>
      <p>In 2018, Epstein and Bryan Bishop discussed funding a project involving genetic editing and human cloning. Separately, Chauntae Davies and Virginia Giuffre recalled Epstein talking about having women bear his children at the ranch. The commission found evidence that he took steps to preserve his sperm. It found no evidence that the ranch plan went beyond conversations. ${pages(270,'270–272')}</p>
      <p><a href="#recommendation-12">Recommendation 12</a> proposes two changes. The first would include reproductive exploitation in trafficking law. The second would prohibit marketing embryo selection for intelligence or other nonmedical traits. Selection means choosing among embryos for transfer during IVF. Genetic editing changes DNA. The report gives no draft language and identifies no embryo selection service at the ranch. ${pages(136,'136','p. 136')} · ${pages(327,'327','p. 327')}</p>
      <p>There is a contemporary example of the marketing at issue. In September 2026, the National Advertising Division reviewed an ad for Nucleus IVF+ that compared embryos by predicted IQ. It found the evidence insufficient to identify which embryo would have the highest IQ or support the advertised point differences. Nucleus said it would appeal. The commission does not cite this case. <a class="citation" href="https://bbbprograms.org/media/newsroom/decisions/nucleus-genomics" target="_blank" rel="noopener">Advertising review ↗</a></p>
      <h2>What remains open</h2>
      <p>Some subpoenas went unanswered. Federal agencies withheld or redacted material. The commission could interview only a fraction of potential witnesses. ${pages(323,'323','p. 323')}</p>
      <p>Among its <a href="#recommendations">18 recommendations</a>, the commission urged New Mexico to preserve evidence when another jurisdiction takes the lead, give survivors more time to bring claims and protect people coerced into crimes by traffickers. It also called for the state to release its Epstein files and revive its trafficking task force. ${pages(323,'323–328')}</p>
    </div>
    ${recommendationSection()}
  </article>
  <section id="explorer" aria-label="Interactive evidence explorer">
    <h2>People, allegations and evidence</h2>
    <p class="intro">Select a person for background and a public profile where the identity is clear. Select an incident to narrow the list. Select an association to see its evidence, limits and source pages. The index includes survivors and witnesses. Strength applies to a particular claim. Strong indicates a verdict, direct records or multiple sources. Moderate indicates a detailed allegation or firsthand account. Limited indicates a brief account with little supporting detail.</p>
  </section>
  <footer>
    <div>
      <h2>About this document</h2>
      <p>Bjørn Remseth prepared this digest with AI assistance. The article summarizes the commission’s findings. The interactive index links selected people and incidents to the evidence cited in the report. The timeline draws on the commission’s chronology. A reader supplied a screenshot of the cover. We compared the cover, page count and text on page 10 with the copy we located.</p>
    </div>
    <div>
      <h2>Note on references and verification</h2>
      <p>The source is the New Mexico Survivors Truth Commission’s final report, prepared by Fadduol, Cluff, Hardy &amp; Conaway P.C. for the New Mexico House of Representatives. ${reportLinks(null, 'The 332-page PDF')} matches the file downloaded from the commission’s website. Page numbers open the cached copy. The Original links open the same page on the New Mexico Legislature’s website. The advertising example comes from BBB National Programs’ September 2026 decision summary, checked on 31 December 2026. The public profiles provide biographical context. The commission report supplies the evidence for each association. Evidence ratings are editorial judgments about the specific connection, based on this report alone. They do not measure guilt.</p>
    </div>
  </footer>
</main>
`);
