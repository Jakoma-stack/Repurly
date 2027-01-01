export const weeks = [
  [
    "1 Jan",
    "Set the baseline",
    "Draft a buyer profile and a question about missing records. Mark all unknowns.",
    "Reserve two short sessions. Check the proposed buyer and list outstanding permissions."
  ],
  [
    "8 Jan",
    "Check the evidence",
    "List claims that need proof. Check Janeomi’s private access and draft review evidence.",
    "Seek the planned advice. Flag any claim that should stay out of the copy."
  ],
  [
    "15 Jan",
    "Choose the route",
    "Prepare a private rehearsal and a separate invitation for use after clearance.",
    "Record the decision and its scope. Keep invitations on hold if uncertain."
  ],
  [
    "22 Jan",
    "Find interviewees",
    "Compare introductions with opt-in groups. Draft a 20-minute interview invitation.",
    "If cleared, shortlist 20 practices and invite five. Keep the free pilot separate."
  ],
  [
    "29 Jan",
    "Learn their language",
    "Group objections from three interviews. Draft one post using an anonymised theme.",
    "Hold three conversations. Note the channel, last delay and minutes lost."
  ],
  [
    "5 Feb",
    "Test alternatives",
    "Compare six interviews with existing tools. Draft a question on switching costs.",
    "Include two users of collection tools. Change recruitment if fewer than two report material pain."
  ],
  [
    "12 Feb",
    "Qualify demand",
    "Summarise ten interviews. Draft a demo invitation only if five quantify pain and three agree.",
    "Review buyer authority and the evidence. Decide whether to demonstrate."
  ],
  [
    "19 Feb",
    "Test the handover",
    "Prepare a fictional walkthrough and a follow-up on where the handover failed.",
    "If approved, run two demos. Record friction and stop any unsafe workflow."
  ],
  [
    "26 Feb",
    "Check willingness to pay",
    "Compare five demos. Draft a written decision request for £99/10 or £199/25 monthly.",
    "Ask for package, count, start month and conditions. Aim for two written responses in favour."
  ],
  [
    "5 Mar",
    "Prepare onboarding",
    "Draft first-use guidance and a stalled-handover message. Estimate support time.",
    "Review quotes and safety checks. Aim for seven demos if feasible."
  ],
  [
    "12 Mar",
    "Understand losses",
    "Separate declines, pending decisions and commitments. Draft a non-buyer question.",
    "Aim for ten qualified demos and three written commitments. Record why buyers declined."
  ],
  [
    "19 Mar",
    "Test repeat use",
    "Draft a second-close check-in. Compare support cost, channel effort and buyer value.",
    "Time a fictional handover. Check absence cover. Keep simulated results separate."
  ],
  [
    "26 Mar",
    "Decide by 31 March",
    "Draft the channel and pilot decision. Reconcile late evidence on 2 April.",
    "Choose proceed, revise or pause. If evidence is insufficient, set a new test date."
  ]
] as const;

export function quarterWeek(ukDay: string) {
  const n = Date.parse(ukDay + 'T00:00:00Z');
  if (!Number.isFinite(n) || new Date(n).toISOString().slice(0, 10) !== ukDay ||
      ukDay < '2027-01-01' || ukDay > '2027-03-31') return null;
  return Math.floor((n - Date.UTC(2027, 0, 1)) / 604800000);
}

export const metrics = ['Interviews', 'Quantified pain', 'Demo agreements', 'Qualified demos', 'Written commitments', 'New paid firms', 'Acquisition spend (£)', 'First handovers', 'Second closes', 'Renewals due', 'Renewals paid'] as const;

export function review(raw: string[]) {
  const values = metrics.map((_, i) => raw[i]?.trim() ? Number(raw[i]) : null);
  const [calls, pain, agree, demos, yes, paid, cost, first, repeat, due, renewed] = values;
  const exceeds = (a: number|null, b: number|null) => a !== null && b !== null && a > b;
  if (values.some((n,i) => n !== null && (n < 0 || !Number.isFinite(n) || (i !== 6 && !Number.isSafeInteger(n)))) ||
    exceeds(pain,calls) || exceeds(agree,calls) || exceeds(yes,demos) || exceeds(repeat,first) || exceeds(renewed,due))
    return 'Check counts and denominators before drawing conclusions.';
  const lines = metrics.map((m,i) => m + ' = ' + (values[i] ?? 'unknown'));
  lines.push('Cash acquisition cost per new firm = ' + (paid && cost !== null ? '£' + (cost / paid).toFixed(2) : 'unknown'));
  if (calls === null || calls < 10) lines.push('Complete discovery before judging demand.');
  else if (pain === null || agree === null) lines.push('Verify pain and demo interest.');
  else if (pain < 5 || agree < 3) lines.push('Narrow the buyer group before demonstrating.');
  else if (demos === null || demos < 10 || yes === null) lines.push('Demand test incomplete. Track pending decisions separately.');
  else lines.push(yes >= 3 ? 'Review costs, safety and permissions before any pilot.' : 'Review declines and pending decisions before further investment.');
  if (exceeds(first,repeat)) lines.push('Check which firms are due a second close before assuming drop-off.');
  if (exceeds(due,renewed)) lines.push('Check unpaid renewals and draft a private follow-up.');
  return lines.join('\n');
}
