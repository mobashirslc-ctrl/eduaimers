export const countries = ['Canada','UK','USA','Australia','Italy']
export const levels = ['Undergraduate (UG)','Postgraduate (PG)']
export const subjects = ['Business and Management','Computer Science','Engineering','Health Sciences','Arts and Design','Education']
const now = new Date()
export const intakes = Array.from({length:9},(_,i)=>new Date(now.getFullYear()+Math.floor(i/3),i%3*4,1))
 .filter(date=>date>now).slice(0,4).map(date=>date.toLocaleDateString('en',{month:'long',year:'numeric'}))
export type Answers = {country?:string;level?:string;subject?:string;grade?:string;scale?:string;test?:string;english?:string;budget?:string;intake?:string;name?:string;phone?:string;email?:string}
export type Uni = {id:string;name:string;city:string;country:string;subjects:string[];levels:string[];fee:number;scholarship:boolean;intakes:string[];gpa:number;ielts:number;crest:string}
const make=(id:string,name:string,city:string,ci:number,sub:number[],fee:number,scholarship:boolean,gpa:number,ielts:number,crest:string,offset=0,level?:number):Uni=>({id,name,city,country:countries[ci],subjects:sub.map(i=>subjects[i]),levels:level===undefined?levels:[levels[level]],fee,scholarship,intakes:[intakes[offset%intakes.length],intakes[(offset+1)%intakes.length]],gpa,ielts,crest})
export const universities=[
 make('maple-coast','Maple Coast University','Toronto',0,[0,1,2],19500,true,3,6,'building'),
 make('thamesbridge','Thamesbridge University','London',1,[0,1,4],21800,true,3.1,6.5,'shield',1),
 make('harbour-state','Harbour State University','Sydney',3,[0,2,3],23500,true,3.2,6.5,'award',0),
 make('brookfield','Brookfield Institute','Boston',2,[1,2,5],24800,false,3.25,6.5,'cap',2),
 make('aurora','Aurora Metropolitan University','Milan',4,[0,2,4],11900,true,2.8,6,'globe',1),
 make('cedar-valley','Cedar Valley University','Vancouver',0,[1,3,5],17600,true,2.9,6,'book',1,0),
 make('westmere','Westmere College','Manchester',1,[0,4,5],15400,false,2.75,6,'building',2,0),
 make('southern-crossing','Southern Crossing Institute','Melbourne',3,[1,2,3],20600,true,3,6,'globe',2,1),
 make('pacific-grove','Pacific Grove University','Seattle',2,[0,1,4],27900,true,3.3,6.5,'shield',0,1),
 make('riviera','Riviera Institute of Design','Rome',4,[0,4,5],9900,false,2.7,5.5,'award',2),
]
export const destinations=[
 {name:'Canada',image:'canada',position:'object-center',credit:'Dillan Payne',source:'Toronto_Skyline_from_Snake_Island%2C_September_11_2026_%2801%29.jpg',landmark:'CN Tower and the Toronto waterfront',facts:['Career-focused programmes','Multiple intakes','Diverse student communities']},
 {name:'UK',image:'uk',position:'object-center',credit:'Terry Ott',source:'Houses_of_Parliament_in_2022_%28cropped%29.jpg',landmark:'Big Ben and Westminster, London',facts:['Many one-year master’s degrees','Broad subject choices','Historic university cities']},
 {name:'USA',image:'usa',position:'object-[center_24%]',credit:'AskALotl',source:'Front_view_of_Statue_of_Liberty_%28cropped%29.jpg',landmark:'Statue of Liberty in New York Harbor',facts:['Flexible degree pathways','Wide range of institutions','Strong campus communities']},
 {name:'Australia',image:'australia',position:'object-center',credit:'Matthew Field',source:'Sydney_opera_house_side_view.jpg',landmark:'Sydney Opera House',facts:['Practical learning opportunities','Major coastal student cities','Multiple study intakes']},
 {name:'Italy',image:'italy',position:'object-center',credit:'FeaturedPics',source:'Colosseo_2020.jpg',landmark:'The Colosseum in Rome',facts:['English-taught programmes','Affordable tuition options','Arts and design programmes']},
]
export const services=[
 ['Course and University Selection','cap','Find programmes that fit your interests, grades and budget.'],
 ['Admission Support','file','Get help preparing a clear, complete application.'],
 ['Scholarship Support','award','Explore funding and understand how to apply.'],
 ['Visa Guidance','shield','Understand the process and organise your paperwork.'],
 ['Interview Preparation','chat','Practise common questions and build confidence.'],
 ['Career Counselling','case','Choose a study pathway that supports your goals.'],
 ['Documentation Support','book','Get a checklist and organise academic records.'],
 ['Pre-departure Support','plane','Prepare for travel and your first weeks abroad.'],
]
export const offices=[
 {name:'Dhaka office',address:'Banani, Dhaka, Bangladesh',hours:'Sunday–Thursday, 10:00 am–6:00 pm'},
 {name:'Chattogram office',address:'GEC Circle, Chattogram, Bangladesh',hours:'Sunday–Thursday, 10:00 am–6:00 pm'},
]
export const docs=['Valid passport','Academic transcripts and certificates','English test result (if available)','Personal statement or CV']
export const statuses=['Assessment Done','University Selected','Office Visit Booked','Visit Completed','Application Submitted']
export type Booking={uni:string;course:string;office:string;date:string;time:string;phone:string}
export const grade4=(a:Answers)=>a.grade===''||a.grade===undefined?null:Number(a.grade)/(a.scale==='Percentage'?100:Number(a.scale)||4)*4
export const englishNeed=(u:Uni,test?:string)=>test==='PTE'?(u.ielts>=6.5?58:50):test==='Duolingo'?(u.ielts>=6.5?120:105):u.ielts
export const budgetLimit=(a:Answers)=>Number(a.budget?.replace(/\D/g,''))||Infinity
export function score(u:Uni,a:Answers) {
 const g=grade4(a); let s=97
 if(a.country&&a.country!=='No preference'&&a.country!==u.country)s-=19
 if(a.level&&!u.levels.includes(a.level))s-=13
 if(a.subject&&!u.subjects.includes(a.subject))s-=14
 if(a.intake&&!u.intakes.includes(a.intake))s-=7
 if(u.fee>budgetLimit(a))s-=10
 if(g!==null&&g<u.gpa)s-=Math.min(18,Math.ceil((u.gpa-g)*13))
 if(a.english&&a.test!=='None'&&Number(a.english)<englishNeed(u,a.test))s-=8
 return Math.max(15,s)
}
