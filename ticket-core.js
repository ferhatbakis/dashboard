(function(root){'use strict';
const statuses=['Open','In progress','Resolved'], priorities=['Low','Medium','High'];
function valid(t){return t&&Number.isSafeInteger(t.id)&&t.id>0&&typeof t.issue==='string'&&t.issue.trim().length>0&&t.issue.length<=120&&statuses.includes(t.status)&&priorities.includes(t.priority)}
function counts(tickets){return Object.fromEntries(statuses.map(s=>[s,tickets.filter(t=>t.status===s).length]))}
function select(tickets,{search='',status='all',priority='all',sort='new'}={}){const q=search.trim().toLowerCase();return tickets.filter(t=>(status==='all'||t.status===status)&&(priority==='all'||t.priority===priority)&&(!q||t.issue.toLowerCase().includes(q)||String(t.id).includes(q))).sort((a,b)=>sort==='old'?a.id-b.id:sort==='priority'?priorities.indexOf(b.priority)-priorities.indexOf(a.priority)||b.id-a.id:b.id-a.id)}
function add(tickets,issue,priority){const id=Math.max(100,...tickets.map(t=>t.id))+1;const t={id,issue:issue.trim(),priority,status:'Open'};if(!valid(t))throw new Error('Enter a valid issue and priority.');return [...tickets,t]}
function changeStatus(tickets,id,status){if(!statuses.includes(status))throw new Error('Invalid status');return tickets.map(t=>t.id===id?{...t,status}:t)}
function csv(tickets){const cell=v=>{let s=String(v);if(/^[\s]*[=+@-]/.test(s)||/^[\t\r]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};return ['ID,Issue,Priority,Status',...tickets.map(t=>[t.id,t.issue,t.priority,t.status].map(cell).join(','))].join('\r\n')}
const api={statuses,priorities,valid,counts,select,add,changeStatus,csv};if(typeof module==='object')module.exports=api;else root.TicketCore=api;
})(typeof globalThis==='object'?globalThis:this);