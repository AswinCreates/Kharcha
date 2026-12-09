export const categories=['Food & dining','Transport','Shopping','Housing','Entertainment','Health','Freelance','Salary'];
export const monthly=[{month:'Jul',income:6200,expense:3850},{month:'Aug',income:6200,expense:4120},{month:'Sep',income:6700,expense:3610},{month:'Oct',income:6200,expense:4380},{month:'Nov',income:7200,expense:4060},{month:'Dec',income:6800,expense:3720}];
export const spending=[{name:'Housing',value:1250,color:'#0d9488'},{name:'Food',value:640,color:'#f59e0b'},{name:'Transport',value:410,color:'#6366f1'},{name:'Shopping',value:560,color:'#ef4444'},{name:'Other',value:860,color:'#94a3b8'}];
export const seedTransactions=[
 {id:1,title:'Acme Labs',amount:6800,type:'income',category:'Salary',date:'2026-12-01',method:'Bank transfer',description:'December salary'},
 {id:2,title:'Whole Foods Market',amount:86.4,type:'expense',category:'Food & dining',date:'2026-12-08',method:'Credit card',description:'Weekly groceries'},
 {id:3,title:'Metro Transit',amount:42,type:'expense',category:'Transport',date:'2026-12-07',method:'Card',description:'Monthly pass'},
 {id:4,title:'Notion',amount:12,type:'expense',category:'Entertainment',date:'2026-12-05',method:'Credit card',description:'Subscription'},
 {id:5,title:'Design contract',amount:1250,type:'income',category:'Freelance',date:'2026-12-03',method:'Bank transfer',description:'Project milestone'},
 {id:6,title:'IKEA',amount:219,type:'expense',category:'Shopping',date:'2026-12-02',method:'Card',description:'Desk lamp and storage'}];
export const seedBudgets=[{id:1,name:'Food & dining',limit:750,spent:640,color:'bg-amber-500'},{id:2,name:'Transport',limit:500,spent:410,color:'bg-indigo-500'},{id:3,name:'Shopping',limit:600,spent:560,color:'bg-rose-500'},{id:4,name:'Entertainment',limit:250,spent:185,color:'bg-violet-500'}];
