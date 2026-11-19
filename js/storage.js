/* Storage adapter: replace this module with fetch() calls to Express REST endpoints.
   Keep the same async method signatures so the UI can move to MongoDB/JWT later. */
const KEY = 'teamsync.prototype.v1';
const now = () => new Date().toISOString();
const seed = () => ({
  users: [
    { id:'u-sneha', name:'Sneha Singh', email:'sneha@example.com', password:'demo123', course:'MCA', year:'2nd Year', college:'KIET Deemed To Be University', bio:'Frontend developer interested in web development, AI and collaborative student projects.', skills:['HTML','CSS','JavaScript','React','Node.js'], interests:['AI / ML','Web Development','Hackathons'] },
    { id:'u-priya', name:'Priya Kapoor', email:'priya@example.com', password:'demo123', course:'B.Tech CSE', year:'3rd Year', college:'KIET Deemed To Be University', bio:'UI designer and frontend developer who enjoys building campus tools.', skills:['Figma','React','CSS','JavaScript'], interests:['Design','Web Development','Events'] },
    { id:'u-aarav', name:'Aarav Raj', email:'aarav@example.com', password:'demo123', course:'MCA', year:'2nd Year', college:'KIET Deemed To Be University', bio:'Backend developer exploring cloud services and APIs.', skills:['Node.js','Express','MongoDB','Java'], interests:['Backend','Cloud','Hackathons'] },
    { id:'u-neha', name:'Neha Kumar', email:'neha@example.com', password:'demo123', course:'B.Tech IT', year:'3rd Year', college:'KIET Deemed To Be University', bio:'Machine learning student interested in useful education products.', skills:['Python','Machine Learning','TensorFlow'], interests:['AI / ML','Education','Research'] },
    { id:'u-rohan', name:'Rohan Verma', email:'rohan@example.com', password:'demo123', course:'B.Tech CSE', year:'4th Year', college:'KIET Deemed To Be University', bio:'Full stack developer with an interest in personal finance.', skills:['JavaScript','Node.js','MongoDB','React'], interests:['Fintech','Web Development'] }
  ], currentUserId:null,
  projects:[
    {id:'p-campus', title:'Campus Event Platform', category:'Web Development', description:'A platform where students can discover and register for campus events.', ownerId:'u-sneha', skills:['React','Node.js','MongoDB'], tech:'React', capacity:4, members:['u-sneha','u-priya'], createdAt:now()},
    {id:'p-study', title:'AI Study Assistant', category:'AI / ML', description:'An intelligent assistant that helps students organize their study plans.', ownerId:'u-neha', skills:['Python','AI / ML','React'], tech:'Python', capacity:5, members:['u-neha','u-aarav','u-rohan'], createdAt:now()},
    {id:'p-finance', title:'Student Finance Planner', category:'Fintech', description:'Help students track their budget and manage their finances.', ownerId:'u-rohan', skills:['JavaScript','Node.js','MongoDB'], tech:'Full Stack', capacity:4, members:['u-rohan','u-sneha'], createdAt:now()}
  ], requests:[
    {id:'r-priya', fromId:'u-priya', toId:'u-sneha', projectId:'p-campus', status:'pending', createdAt:now()},
    {id:'r-aarav', fromId:'u-aarav', toId:'u-sneha', projectId:null, status:'pending', createdAt:now()},
    {id:'r-neha', fromId:'u-neha', toId:'u-sneha', projectId:'p-study', status:'pending', createdAt:now()}
  ], messages:[
    {id:'m1', projectId:'p-campus', fromId:'u-priya', body:'Hey! Should we finalize the homepage design today?', createdAt:now()},
    {id:'m2', projectId:'p-campus', fromId:'u-sneha', body:"Yes, I'll prepare the frontend structure. We can review it together.", createdAt:now()},
    {id:'m3', projectId:'p-campus', fromId:'u-aarav', body:"I'll start setting up the backend API structure.", createdAt:now()}
  ], notifications:[
    {id:'n1', userId:'u-sneha', title:'New teammate request', body:'Priya Kapoor sent you a teammate request.', read:false, createdAt:now()},
    {id:'n2', userId:'u-sneha', title:'New message', body:'Aarav sent a message in Campus Event Platform.', read:false, createdAt:now()},
    {id:'n3', userId:'u-sneha', title:'Welcome to TeamSync', body:'Complete your profile and find your next project team.', read:true, createdAt:now()}
  ]
});
function read(){ try { const x=JSON.parse(localStorage.getItem(KEY)); if(x && x.users && x.projects) return x; } catch {} const x=seed(); localStorage.setItem(KEY,JSON.stringify(x)); return x; }
let state=read();
function save(){localStorage.setItem(KEY,JSON.stringify(state));}
export const Store={
  get state(){return state}, user(id){return state.users.find(x=>x.id===id)}, current(){return this.user(state.currentUserId)},
  async register(data){if(state.users.some(u=>u.email.toLowerCase()===data.email.toLowerCase())) throw Error('An account with this email already exists.'); const u={...data,id:'u-'+crypto.randomUUID()}; state.users.push(u); state.currentUserId=u.id; save(); return u;},
  async login(email,password){const u=state.users.find(x=>x.email.toLowerCase()===email.toLowerCase()&&x.password===password);if(!u)throw Error('Email or password is incorrect.');state.currentUserId=u.id;save();return u;},
  async logout(){state.currentUserId=null;save();},
  async updateProfile(data){Object.assign(this.current(),data);save();},
  async createProject(data){const p={...data,id:'p-'+crypto.randomUUID(),ownerId:this.current().id,members:[this.current().id],createdAt:now()};state.projects.unshift(p);save();return p;},
  async sendRequest(toId,projectId=null){if(state.requests.some(r=>r.fromId===this.current().id&&r.toId===toId&&r.status==='pending'))throw Error('You already have a pending request to this student.');state.requests.unshift({id:'r-'+crypto.randomUUID(),fromId:this.current().id,toId,projectId,status:'pending',createdAt:now()});state.notifications.unshift({id:'n-'+crypto.randomUUID(),userId:toId,title:'New teammate request',body:`${this.current().name} sent you a teammate request.`,read:false,createdAt:now()});save();},
  async respondRequest(id,accept){const r=state.requests.find(x=>x.id===id);if(!r)return;r.status=accept?'accepted':'rejected';if(accept&&r.projectId){const p=state.projects.find(x=>x.id===r.projectId);if(p&&!p.members.includes(r.fromId)&&p.members.length<p.capacity)p.members.push(r.fromId);}state.notifications.unshift({id:'n-'+crypto.randomUUID(),userId:r.fromId,title:accept?'Request accepted':'Request declined',body:`${this.current().name} ${accept?'accepted':'declined'} your request.`,read:false,createdAt:now()});save();},
  async sendMessage(projectId,body){state.messages.push({id:'m-'+crypto.randomUUID(),projectId,fromId:this.current().id,body,createdAt:now()});save();},
  async markRead(){state.notifications.filter(n=>n.userId===this.current().id).forEach(n=>n.read=true);save();}
};
