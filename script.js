const projects = {
  soc: {
    number:"01", category:"DETECTION ENGINEERING", title:"Home SOC Lab with Wazuh SIEM",
    intro:"A small virtual network used to collect endpoint telemetry, simulate attack behaviors and evaluate SIEM detections. The goal was to practice the detection engineering cycle rather than simply install a tool.",
    stats:[["DETECTION BEFORE","8 / 12 tests"],["AFTER TUNING","11 / 12 tests"],["CUSTOM RULES","6 rules"]],
    sections:[
      ["What & why","A three-machine lab was built to gain practical SIEM experience and understand how attacker behavior appears in logs."],
      ["Objective","Detect at least five attack behaviors, including brute force and suspicious PowerShell, and document how each appears in telemetry."],
      ["Tools / technologies","VirtualBox, Wazuh SIEM, Sysmon, Windows 10 VM, Ubuntu Server VM, Kali Linux, Atomic Red Team and MITRE ATT&CK Navigator."],
      ["Work performed",["Built a three-machine network and installed Wazuh server and agents.","Configured Sysmon to capture process and network activity on Windows.","Ran 12 Atomic Red Team tests and recorded detections and misses.","Wrote six custom rules to address gaps and re-tested."]],
      ["Skills developed","Log analysis, SIEM deployment, Windows event logs, detection rule writing, ATT&CK mapping and technical documentation."],
      ["Outcome","Wazuh detected 8 of 12 tests out of the box and 11 of 12 after custom rules. One remaining gap was documented as a known limitation."],
      ["Real-world relevance","SOC analysts tune detections to reduce missed attacks and false alarms. This lab practiced the same test → identify gap → tune → retest workflow."]
    ],
    evidence:["GitHub repository","Wazuh dashboard and alert screenshots","Project write-up","Lab setup PDF"]
  },
  phishing: {
    number:"02", category:"THREAT ANALYSIS", title:"Phishing Email Analysis and Triage Playbook",
    intro:"An analysis of 25 sample phishing emails, distilled into a one-page playbook for consistently triaging a reported message.",
    stats:[["SAMPLES REVIEWED","25 emails"],["TRIAGE RESULT","19 malicious"],["AVERAGE TIME","~8 minutes"]],
    sections:[
      ["What & why","Phishing is a common Tier 1 alert type. This project created a repeatable process instead of relying on guesswork."],
      ["Objective","Build a workflow that takes under ten minutes per email and produces a clear verdict: malicious, suspicious or safe."],
      ["Tools / technologies","Email header analyzer, VirusTotal, URLScan.io, CyberChef, Any.run sandbox and an indicator-tracking spreadsheet."],
      ["Work performed",["Collected 25 sample emails from public phishing datasets; no real victim data.","Checked sender details, SPF/DKIM/DMARC, links and attachments.","Recorded domains, IP addresses and file hashes as indicators of compromise.","Converted repeated steps into a flowchart and one-page playbook."]],
      ["Skills developed","Email header analysis, threat intelligence lookups, indicator extraction, sandbox analysis and process writing."],
      ["Outcome","Classified 19 malicious, 4 suspicious and 2 safe messages. The playbook reduced average triage time from about 20 minutes to about 8."],
      ["Real-world relevance","Playbooks support consistent triage across a team and make it easier to train new analysts."]
    ],
    evidence:["GitHub repository","Playbook PDF","Header analysis screenshots","Sandbox screenshots"]
  },
  splunk: {
    number:"03", category:"INCIDENT INVESTIGATION", title:"Splunk Brute-Force Detection and Incident Report",
    intro:"An investigation of a simulated brute-force attack against a Windows server, from detection and event correlation through a formal incident report.",
    stats:[["DETECTION WINDOW","5 minutes"],["FAILED LOGIN RULE","> 10 from one IP"],["SUCCESSFUL LOGIN","1 confirmed"]],
    sections:[
      ["What & why","A controlled password-guessing scenario was used to practice the full alert-to-report workflow and formal incident writing."],
      ["Objective","Detect repeated failed logins, determine whether the attacker succeeded, and report scope, impact and recommendations."],
      ["Tools / technologies","Splunk Free, Windows Security events 4625 and 4624, Hydra used only against the lab, and MITRE ATT&CK T1110."],
      ["Work performed",["Simulated a brute-force attack against a lab Windows server.","Wrote a Splunk search for more than 10 failed logins from one IP within five minutes.","Traced the source IP through logs and confirmed one successful login.","Created an incident report with timeline, impact, containment and recommendations."]],
      ["Skills developed","Splunk SPL, Windows event analysis, timeline building, incident report writing and ATT&CK mapping."],
      ["Outcome","The search flagged the attack within the five-minute window and identified the successful login. Recommendations included account lockout, MFA and an alert threshold."],
      ["Real-world relevance","Password-guessing alerts are common SOC investigations. Clear scope, timelines and response recommendations make reports useful to managers and responders."]
    ],
    evidence:["Incident report PDF","Splunk search and dashboard screenshots","GitHub repository"]
  }
};

const dialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");
const toast = document.querySelector(".toast");
let toastTimer;

function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove("show"),2800);
}
function safeText(value){
  return String(value).replace(/[&<>"']/g, char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function renderProject(key){
  const project=projects[key];
  if(!project) return;
  const stats=project.stats.map(([label,value])=>`<div class="case-stat"><small>${safeText(label)}</small><b>${safeText(value)}</b></div>`).join("");
  const sections=project.sections.map(([heading,body])=>{
    const content=Array.isArray(body)?`<ul>${body.map(item=>`<li>${safeText(item)}</li>`).join("")}</ul>`:`<p>${safeText(body)}</p>`;
    return `<section class="case-block"><h3>${safeText(heading.toUpperCase())}</h3>${content}</section>`;
  }).join("");
  const evidence=project.evidence.map(label=>`<span class="evidence-chip placeholder">${safeText(label)} · LINK NEEDED</span>`).join("");
  dialogContent.innerHTML=`<div class="eyebrow">${project.number} / ${safeText(project.category)}</div><h2 id="dialog-title">${safeText(project.title)}</h2><p class="dialog-intro">${safeText(project.intro)}</p><div class="case-stats">${stats}</div><div class="case-sections">${sections}</div><div class="case-evidence"><h3>EVIDENCE & PROJECT FILES</h3><div class="evidence-list">${evidence}</div><p class="dialog-intro" style="margin:13px 0 0;font-size:10px">Replace these labelled evidence placeholders with your own repository, screenshots, write-up, demo or documentation URLs.</p></div>`;
  dialog.showModal();
  document.body.classList.add("dialog-open");
}
document.querySelectorAll(".open-project").forEach(button=>button.addEventListener("click",()=>renderProject(button.dataset.project)));
document.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close()});
dialog.addEventListener("close",()=>document.body.classList.remove("dialog-open"));

document.querySelectorAll(".filter-button").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".filter-button").forEach(item=>item.classList.toggle("active",item===button));
  const filter=button.dataset.filter;
  document.querySelectorAll(".project-card").forEach(card=>{
    card.hidden=filter!=="all"&&!card.dataset.category.split(" ").includes(filter);
  });
}));

const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".primary-nav");
menuButton.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(open));
  menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation");
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded","false");
  menuButton.setAttribute("aria-label","Open navigation");
}));

document.querySelectorAll("[data-placeholder]").forEach(link=>{
  const placeholder=link.dataset.placeholder;
  link.addEventListener("click",event=>{
    const href=link.getAttribute("href");
    if(!href||href==="#"||href.startsWith("#")||href.includes("example.com")){
      event.preventDefault();
      showToast(`Replace placeholder: ${placeholder}`);
    }
  });
});
