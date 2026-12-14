// Interactions use illustrative data and stay in this browser tab.
const solutionPeople = [
 {name:'Emma',role:'Software developer · Miami',photo:'assets/portrait.jpg',strength:'Frontend development and product teams, as in your brief.'},
 {name:'Marco',role:'Frontend engineer · Miami',photo:'assets/people/recruiter-man.jpg',strength:'React and TypeScript experience, as in your brief.'},
 {name:'Alex',role:'Full-stack developer · Remote',photo:'assets/people/recruiter-senior.jpg',strength:'JavaScript and product development. Confirm location and availability.'}
];
document.querySelectorAll('[data-preview-person]').forEach(button => button.addEventListener('click', () => {
 const person=solutionPeople[Number(button.dataset.previewPerson)];
 document.querySelectorAll('[data-preview-person]').forEach(item=>{const active=item===button;item.setAttribute('aria-pressed',String(active));item.classList.toggle('is-selected',active);});
 document.querySelector('#solution-profile-photo').src=person.photo;
 document.querySelector('#solution-profile-name').textContent=person.name;
 document.querySelector('#solution-profile-role').textContent=person.role;
 document.querySelector('#solution-profile-title').textContent=`Why ${person.name} is on the shortlist`;
 document.querySelector('#solution-profile-strength').textContent=person.strength;
 document.querySelector('#solution-profile-draft').textContent=`Hi ${person.name}, I wanted to follow up on the software development role we discussed. Would you be available for a conversation this week?`;
}));
document.querySelectorAll('.solution-admin-list input').forEach(input=>input.addEventListener('change',()=>{input.closest('label').querySelector('small').textContent=input.checked?'Reviewed':'To review';}));
document.querySelectorAll('[data-decision]').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('[data-decision]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
 const status=document.querySelector('#solution-decision-status');status.hidden=false;status.textContent=`${button.dataset.decision} in this preview. Nothing has been sent.`;
}));
