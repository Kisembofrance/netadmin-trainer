let currentIdx = parseInt(localStorage.getItem('netadmin_level') || '0');
let score = parseInt(localStorage.getItem('netadmin_score') || '0');
const term = document.getElementById('terminal');
const input = document.getElementById('cliInput');

function printTerm(text, color = '#4ade80') {
  const line = document.createElement('div');
  line.style.cssText = `color:${color}; margin-bottom:6px; white-space:pre-wrap;`;
  line.textContent = text;
  term.appendChild(line);
  term.scrollTop = term.scrollHeight;
}

function populateSelector() {
  const sel = document.getElementById('labSelector');
  sel.innerHTML = allScenarios.map((s, i) => `<option value="${i}">${s.id}: ${s.title.substring(0, 28)}...</option>`).join('');
  sel.value = currentIdx;
}

function loadScenario() {
  if (currentIdx >= allScenarios.length) currentIdx = 0;
  const s = allScenarios[currentIdx];
  document.getElementById('ticketTag').textContent = s.id;
  document.getElementById('ticketTitle').textContent = s.title;
  document.getElementById('ticketDesc').textContent = s.desc;
  document.getElementById('interviewQ').textContent = s.interviewQ;
  document.getElementById('interviewAns').value = '';
  document.getElementById('interviewFeedback').textContent = '';
  document.getElementById('guideBox').style.display = 'none';
  document.getElementById('scoreBadge').textContent = `Score: ${score} | Lab: ${currentIdx + 1}/${allScenarios.length}`;
  populateSelector();
  term.innerHTML = '';
  printTerm(`Console Ready | ${s.id}: ${s.title}\nType 'help' to see available diagnostic & fix commands.\n`, '#a7f3d0');
}

function toggleHint() {
  const box = document.getElementById('guideBox');
  box.style.display = 'block';
  box.innerHTML = `<strong>Pro Troubleshooting Trick:</strong> ${allScenarios[currentIdx].trick}`;
}

function revealSolution() {
  const s = allScenarios[currentIdx];
  const box = document.getElementById('guideBox');
  box.style.display = 'block';
  box.innerHTML = `<strong>Exact CLI Fix:</strong> <code>${s.solutionCmd}</code><br><strong>Deep Concept:</strong> ${s.concept}`;
}

function jumpToLab(idx) { currentIdx = parseInt(idx); localStorage.setItem('netadmin_level', currentIdx); loadScenario(); }

function runCommand() {
  const cmd = input.value.trim().toLowerCase();
  if (!cmd) return;
  printTerm(`NetAdmin> ${cmd}`, '#ffffff');
  input.value = '';
  const s = allScenarios[currentIdx];
  if (cmd === 'clear') { term.innerHTML = ''; return; }
  const res = s.commands[cmd];
  if (res === 'SOLVED') {
    score += 100; localStorage.setItem('netadmin_score', score);
    printTerm(`[RESOLVED] ${s.fixMsg}\n+100 Points! Loading next ticket...`, '#34d399');
    setTimeout(() => { currentIdx++; localStorage.setItem('netadmin_level', currentIdx); loadScenario(); }, 3000);
  } else if (res) { printTerm(res, '#4ade80'); }
  else { printTerm(`% Unrecognized command. Type 'help' or click 'Pro Troubleshooting Trick'.`, '#f87171'); }
}

function checkInterview() {
  const ans = document.getElementById('interviewAns').value.trim().toLowerCase();
  const s = allScenarios[currentIdx];
  const fb = document.getElementById('interviewFeedback');
  if (ans.includes(s.interviewKey)) {
    score += 50; localStorage.setItem('netadmin_score', score);
    document.getElementById('scoreBadge').textContent = `Score: ${score} | Lab: ${currentIdx + 1}/${allScenarios.length}`;
    fb.style.color = '#1e824c'; fb.textContent = 'Correct! +50 Interview Points.';
  } else { fb.style.color = '#d9534f'; fb.textContent = 'Incorrect. Review the Deep Concept button for clues.'; }
}

function logout() { sessionStorage.removeItem('netadmin_auth'); window.location.href = 'login.html'; }
input.addEventListener('keypress', (e) => { if (e.key === 'Enter') runCommand(); });
loadScenario();
