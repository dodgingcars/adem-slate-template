// EDIT THIS SECTION FIRST. All examples are placeholders.
// Add your real slate name, district, approved text, contact email, and logo.
export const slate = {
 name: 'Your ADEM Slate',
 brandTop: 'YOUR ADEM',
 brandBottom: 'SLATE',
 headlineTop: 'Your ADEM',
 headlineBottom: 'Slate',
 district: null as number | null, // Replace null with your district number (1–80).
 region: '', // Optional: community or geographic region.
 districtDescription: '',
 contactEmail: '',
 logo: '', // Optional: path under public/, e.g. '/logo.webp'.
 logoAlt: 'Slate logo',
 themeColor: '#2d576b', // Match the CSS palette in src/styles/main.css.
 heroDescription: 'A slate of Democrats running to represent our Assembly District in the California Democratic Party.',
 aboutDescription: 'A slate of Democrats seeking to represent our Assembly District in the state party.',
 rosterNote: 'These are fictional candidate placeholders, not a slate or official ballot order. Replace all examples with your approved roster before launch.',
};

export const districtLabel = slate.district ? 'Assembly District ' + slate.district : 'Assembly District';
export const districtShort = slate.district ? 'AD ' + slate.district : 'AD';
export const districtPlace = slate.region ? districtLabel + ' · ' + slate.region : districtLabel;
export const links = {
 official: 'https://adem.cadem.org/',
 registration: 'https://ademelections.com/home',
 deadlines: 'https://adem.cadem.org/deadlines/',
 candidates: slate.district ? 'https://adem.cadem.org/candidate/assembly-district-' + slate.district + '/' : 'https://adem.cadem.org/',
 votingLocations: slate.district ? 'https://adem.cadem.org/where-to-vote/?tags=ad%20' + slate.district : 'https://adem.cadem.org/where-to-vote/',
 status: 'https://voterstatus.sos.ca.gov/',
 district: 'https://findyourrep.legislature.ca.gov/',
};

export const priorities = [
 {heading:'Priority 1', text:'Replace with an approved slate priority.'},
 {heading:'Priority 2', text:'Replace with an approved slate priority.'},
 {heading:'Priority 3', text:'Replace with an approved slate priority.'},
];

export const milestones = [
 {date:'Jan 6',time:'Noon PT',label:'Voter registration opens', description:'Online and in-person registration opens.', iso:'2027-01-06T12:00:00-08:00'},
 {date:'Jan 25',time:'Noon PT',label:'Online registration deadline', description:'Last chance to register for electronic voting.', iso:'2027-01-25T12:00:00-08:00'},
 {date:'Feb 1',time:'Throughout the day',label:'Online voting opens', description:'Credentials begin arriving by email or mail.', iso:'2027-02-01T00:00:00-08:00'},
 {date:'Feb 20–21',time:'See official locations',label:'In-person voting', description:'Check the official voting locations for your district and current hours.', iso:'2027-02-20T00:00:00-08:00'},
 {date:'Feb 21',time:'6 PM PT',label:'Voting deadline', description:'Electronic voting and in-person registration close.', iso:'2027-02-21T18:00:00-08:00'},
 {date:'Feb 24',time:'Noon PT',label:'Verification deadline', description:'For provisional in-person voters who must verify registration.', iso:'2027-02-24T12:00:00-08:00'},
 {date:'Mar 8',time:'Scheduled date',label:'Results posted', description:'CADEM posts the ADEM results.', iso:'2027-03-08T00:00:00-08:00'},
];
// Replace the fictional examples below with your own roster.
// Preserve the chosen display order. Do not assume the display order is the official ballot order.
// For each candidate, add the approved bio/statement (separate paragraphs with \n\n)
// and a photo path under public/headshots/ if provided. Set orderPending to true if needed.
type CandidateInput = {
 name: string;
 group: 'OSIF' | 'SIF';
 photo?: string;
 bio?: string;
 statement?: string;
 orderPending?: boolean;
};

const roster: CandidateInput[] = [
 {name:'OSIF Candidate 1', group:'OSIF'},
 {name:'OSIF Candidate 2', group:'OSIF'},
 {name:'OSIF Candidate 3', group:'OSIF'},
 {name:'OSIF Candidate 4', group:'OSIF'},
 {name:'OSIF Candidate 5', group:'OSIF'},
 {name:'OSIF Candidate 6', group:'OSIF'},
 {name:'OSIF Candidate 7', group:'OSIF'},
 {name:'SIF Candidate 1', group:'SIF'},
 {name:'SIF Candidate 2', group:'SIF'},
 {name:'SIF Candidate 3', group:'SIF'},
 {name:'SIF Candidate 4', group:'SIF'},
 {name:'SIF Candidate 5', group:'SIF'},
 {name:'SIF Candidate 6', group:'SIF'},
 {name:'SIF Candidate 7', group:'SIF'},
];

const candidateId = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const candidates = roster.map(candidate=>({
 id:candidateId(candidate.name),
 name:candidate.name,
 group:candidate.group,
 orderPending:candidate.orderPending ?? false,
 bio:candidate.bio || '',
 statement:candidate.statement || '',
 photo:candidate.photo || '',
}));
