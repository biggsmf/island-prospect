export const STAGES = ['New', 'Contacted', 'Qualified', 'Proposal sent', 'Won', 'Lost'];
export const CURRENCIES = ['XCD', 'USD', 'CAD', 'GBP', 'EUR'];
export function makeId() { if (globalThis.crypto && typeof globalThis.crypto.randomUUID === 'function') return globalThis.crypto.randomUUID(); return 'lead-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,9); }
export function normalizeLead(input = {}) {
 const value = Number(input.estimatedValue || 0);
 return {id:String(input.id || makeId()),name:String(input.name || '').trim().slice(0,80),company:String(input.company || '').trim().slice(0,100),source:String(input.source || 'Other').trim().slice(0,40),phone:String(input.phone || '').trim().slice(0,30),email:String(input.email || '').trim().slice(0,120),stage:STAGES.includes(input.stage)?input.stage:'New',followUpDate:/^\\d{4}-\\d{2}-\\d{2}$/.test(String(input.followUpDate || ''))?String(input.followUpDate):'',estimatedValue:Number.isFinite(value)&&value>=0?Math.round(value*100)/100:0,currency:CURRENCIES.includes(input.currency)?input.currency:'XCD',notes:String(input.notes || '').trim().slice(0,1200),createdAt:input.createdAt || new Date().toISOString(),updatedAt:new Date().toISOString()};
}
export function validateLead(lead) {
 const errors=[];
 if(!lead.name || lead.name.length<2) errors.push('Enter a customer name with at least 2 characters.');
 if(!lead.phone && !lead.email) errors.push('Add a phone number or email address so the business can reply.');
 if(lead.email && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(lead.email)) errors.push('Enter a valid email address.');
 if(!STAGES.includes(lead.stage)) errors.push('Choose a valid pipeline stage.');
 if(!Number.isFinite(lead.estimatedValue)||lead.estimatedValue<0) errors.push('Estimated value must be zero or greater.');
 return errors;
}
export function filterLeads(leads,filters={}) {
 const query=String(filters.query || '').trim().toLowerCase(),stage=String(filters.stage || '');
 return leads.filter(lead=>{const haystack=[lead.name,lead.company,lead.source,lead.phone,lead.email,lead.notes].join(' ').toLowerCase();return(!query||haystack.includes(query))&&(!stage||lead.stage===stage)}).sort((a,b)=>String(b.updatedAt).localeCompare(String(a.updatedAt)));
}
export function getSummary(leads,today=new Date().toISOString().slice(0,10)) {
 const active=leads.filter(x=>!['Won','Lost'].includes(x.stage)),due=active.filter(x=>x.followUpDate&&x.followUpDate<=today);
 return {total:leads.length,new:leads.filter(x=>x.stage==='New').length,due:due.length,overdue:due.filter(x=>x.followUpDate<today).length,won:leads.filter(x=>x.stage==='Won').length,stages:Object.fromEntries(STAGES.map(stage=>[stage,leads.filter(x=>x.stage===stage).length]))};
}
export function escapeHTML(value='') { return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
export function buildAcknowledgement(lead,businessName='our team') { const firstName=String(lead.name||'there').trim().split(/\\s+/)[0];return 'Hi '+firstName+', thanks for contacting '+businessName+'. We have received your enquiry'+(lead.company?' regarding '+lead.company:'')+' and will review it. We will get back to you as soon as we can. If there is anything else we should know, please reply to this message.'; }
export function csvCell(value) { return '"'+String(value==null?'':value).replace(/"/g,'""')+'"'; }
export function buildCSV(leads) { const columns=['name','company','source','phone','email','stage','followUpDate','estimatedValue','currency','notes','createdAt','updatedAt'];return [columns.join(','),...leads.map(lead=>columns.map(key=>csvCell(lead[key])).join(','))].join('\\r\\n'); }
export function getFollowupGroups(leads,today=new Date().toISOString().slice(0,10)) { const active=leads.filter(x=>x.followUpDate&&!['Won','Lost'].includes(x.stage));return {overdue:active.filter(x=>x.followUpDate<today).sort((a,b)=>a.followUpDate.localeCompare(b.followUpDate)),today:active.filter(x=>x.followUpDate===today),upcoming:active.filter(x=>x.followUpDate>today).sort((a,b)=>a.followUpDate.localeCompare(b.followUpDate))}; }