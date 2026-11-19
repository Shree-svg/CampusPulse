import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

const scenes = [
  {tag:'VIT CHENNAI · CAMPUS EDITION', title:'Your campus, in sync.', body:'A calmer way to keep your campus day moving.', kind:'cover'},
  {tag:'ONE CLEAR START', title:'Start with what matters.', body:'Your day, your tasks, and your next class in one glance.', kind:'dashboard'},
  {tag:'CLASSES, WITHOUT THE CLUTTER', title:'Know where you’re headed.', body:'A simple view of today’s classes and the week ahead.', kind:'classes'},
  {tag:'FIND YOUR NEXT CAMPUS MOMENT', title:'Make room for something new.', body:'Browse sample events and keep the ones you want to join close.', kind:'events'},
  {tag:'CAMPUS LIFE IS BETTER TOGETHER', title:'Find your people.', body:'Discover groups, share a thought, and join the conversation.', kind:'community'},
  {tag:'A LITTLE CLOSER TO CAMPUS', title:'Know the places around you.', body:'Explore an illustrative guide to familiar VIT Chennai landmarks.', kind:'map'},
  {tag:'YOUR SPACE, YOUR DETAILS', title:'Make the profile yours.', body:'Update your sample display name, programme, and year in the student profile.', kind:'profile'},
  {tag:'MADE FOR YOUR CAMPUS DAY', title:'CampusPulse. Find your rhythm.', body:'An independent VIT Chennai campus-life concept. Explore the demo.', kind:'close'},
];
const features = {
  dashboard:{label:'TODAY AT A GLANCE',rows:[['11:00','Human-Centered Design','Academic Block 1'],['2:00','Data Structures','Academic Block 2'],['6:00','Submit project brief','Today']]},
  classes:{label:'MY CLASSES · THIS WEEK',rows:[['MON','Human-Centered Design','72% sample progress'],['TUE','Data Structures & Algorithms','64% sample progress'],['WED','Behavioural Science','86% sample progress']]},
  events:{label:'CAMPUS EVENTS · SAMPLE',rows:[['TODAY · 5 PM','Open mic under the stars','Mahatma Gandhi Auditorium'],['TOMORROW · 7 AM','Sunday cycling crew','Main entrance'],['FRI · 7:30 PM','Campus film society','Auditorium']]},
  community:{label:'COMMUNITY · DEMO',rows:[['86 MEMBERS','Design Collective','Creative practice'],['124 MEMBERS','Campus Builders','Tech & makers'],['58 MEMBERS','Green Campus Crew','Sustainability']]},
  map:{label:'CAMPUS GUIDE · ILLUSTRATIVE',rows:[['01','Central Library','Study'],['02','Academic Block 1','Learning'],['03','Mahatma Gandhi Auditorium','Gather']]},
  profile:{label:'STUDENT PROFILE · DEMO',rows:[['NAME','Student preview','Display name'],['PROGRAMME','Computer Science','Sample programme'],['YEAR','Year 2','Sample year']]},
};
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const style = (values) => values;

function Mockup({kind,frame,portrait}) {
  const d=features[kind];
  const scale=spring({frame:frame-8,fps:30,config:{damping:20,stiffness:80,mass:.8}});
  const title=kind==='cover'||kind==='close';
  const titleText=kind==='classes'?'A clear view of your classes.':kind==='events'?'Find your next campus moment.':kind==='community'?'Good things happen together.':kind==='profile'?'Your profile, your way.':'Find your next stop.';
  return <div style={style({width:'100%',maxWidth:portrait?700:970,transform:'perspective(1800px) rotateY('+(portrait?-2:-7)+'deg) rotateX(1deg) scale('+(0.92+scale*.08)+')',filter:'drop-shadow(0 45px 50px rgba(32,59,48,.2))'})}>
    <div style={style({borderRadius:24,background:'#fdfdfb',border:'1px solid rgba(255,255,255,.82)',overflow:'hidden'})}>
      <div style={style({height:40,display:'flex',alignItems:'center',gap:7,padding:'0 17px',background:'#f3f5f1',borderBottom:'1px solid #e8ece7'})}><i style={style({width:8,height:8,borderRadius:9,background:'#e8a69c'})}/><i style={style({width:8,height:8,borderRadius:9,background:'#e5c988'})}/><i style={style({width:8,height:8,borderRadius:9,background:'#9fc6aa'})}/><div style={style({margin:'0 auto',borderRadius:10,background:'#e9ede8',color:'#829087',padding:'5px 46px',fontSize:10})}>campuspulse · VIT Chennai</div></div>
      <div style={style({display:'grid',gridTemplateColumns:portrait?'150px 1fr':'210px 1fr',minHeight:portrait?460:500})}>
        <aside style={style({padding:'22px 16px',background:'#f8f9f6',borderRight:'1px solid #eef0eb'})}>
          <div style={style({fontWeight:800,fontSize:portrait?13:16,color:'#284b3a',letterSpacing:'-.04em',marginBottom:24})}>campus<span style={style({color:'#83a990'})}>pulse</span></div>
          {['Overview','My classes','Campus events','Community','Campus map'].map((item,i)=><div key={item} style={style({display:'flex',gap:9,alignItems:'center',padding:'10px 9px',marginBottom:5,borderRadius:9,background:(kind==='classes'&&i===1)||(kind==='events'&&i===2)||(kind==='community'&&i===3)||(kind==='map'&&i===4)||(['dashboard','cover','close'].includes(kind)&&i===0)?'#eaf1e8':'transparent',color:'#51645a',fontSize:portrait?9:11})}><span style={style({width:6,height:6,borderRadius:5,background:'#8aaa91'})}/>{item}</div>)}
          <div style={style({marginTop:36,padding:11,borderRadius:12,background:'rgba(255,255,255,.75)',border:'1px solid #e8ece7'})}><div style={style({fontSize:8,color:'#9aa79d',letterSpacing:'.12em'})}>SAMPLE WEEK</div><strong style={style({display:'block',marginTop:7,fontSize:12,color:'#334b3b'})}>Looking good!</strong><div style={style({height:4,borderRadius:3,background:'#e9efe7',marginTop:10})}><i style={style({display:'block',width:'72%',height:4,borderRadius:3,background:'#8eaf91'})}/></div></div>
        </aside>
        <div style={style({padding:portrait?20:30,minWidth:0})}>
          <div style={style({display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:22})}><span style={style({fontSize:8,letterSpacing:'.15em',color:'#90a094'})}>THURSDAY · VIT CHENNAI</span><div style={style({width:25,height:25,borderRadius:15,background:'#d8e6d8',color:'#4c7355',display:'grid',placeItems:'center',fontSize:9,fontWeight:700})}>VP</div></div>
          {title?<><div style={style({fontSize:9,letterSpacing:'.16em',color:'#7e9a81',fontWeight:700})}>CAMPUS LIFE, BROUGHT TOGETHER</div><div style={style({fontSize:portrait?34:46,lineHeight:1.05,fontWeight:650,letterSpacing:'-.055em',color:'#1e3b2d',margin:'13px 0 8px'})}>A good day to make it count.</div><div style={style({fontSize:12,color:'#839087'})}>Your VIT Chennai day, brought together.</div><div style={style({display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10,marginTop:25})}>{[['NEXT CLASS','11:00 AM'],['SAVED EVENTS','03'],['TASKS TODAY','02']].map(([a,b])=><div key={a} style={style({padding:13,borderRadius:13,background:'#f7f8f5',border:'1px solid #edf0ea'})}><div style={style({fontSize:8,letterSpacing:'.1em',color:'#99a49b'})}>{a}</div><strong style={style({display:'block',marginTop:8,color:'#355241',fontSize:16})}>{b}</strong></div>)}</div><div style={style({marginTop:15,padding:14,borderRadius:14,background:'linear-gradient(110deg,#edf4ec,#f5f2e8)',color:'#395342',fontSize:11})}>A little more room to focus on your day.</div></>:<><div style={style({fontSize:8,letterSpacing:'.13em',color:'#8ca08f',fontWeight:700})}>{d.label}</div><div style={style({fontSize:portrait?25:34,lineHeight:1.07,fontWeight:650,letterSpacing:'-.05em',color:'#1e3b2d',margin:'16px 0 6px'})}>{titleText}</div><div style={style({fontSize:11,color:'#8a968c',marginBottom:17})}>A calm view of what’s happening.</div><div style={style({display:'grid',gap:8})}>{d.rows.map((row,i)=><div key={row[1]} style={style({display:'grid',gridTemplateColumns:portrait?'60px 1fr':'84px 1fr',alignItems:'center',gap:10,padding:portrait?'10px 8px':'12px 13px',borderRadius:12,background:i===0?'#f2f6f0':'#fafbf9',border:'1px solid #eff1ec'})}><span style={style({fontSize:8,color:'#97a49a',letterSpacing:'.06em'})}>{row[0]}</span><div><strong style={style({display:'block',fontSize:portrait?10:12,fontWeight:600,color:'#43594a'})}>{row[1]}</strong><small style={style({display:'block',fontSize:9,color:'#a1aaa2',marginTop:4})}>{row[2]}</small></div></div>)}</div><div style={style({marginTop:14,padding:12,borderRadius:12,background:'#f7f5ed',fontSize:9,color:'#788779'})}>Illustrative sample details</div></>}
        </div>
      </div>
    </div>
    <div style={style({height:15,width:'88%',margin:'0 auto',background:'linear-gradient(180deg,#d8ded8,#aeb8b0)',borderRadius:'0 0 38px 38px'})}/>
  </div>;
}

export function CampusPulsePromo({portrait=false}) {
  const frame=useCurrentFrame();
  const {fps,width,height}=useVideoConfig();
  const sceneLength=281;
  const index=Math.min(scenes.length-1,Math.floor(frame/sceneLength));
  const localFrame=frame-index*sceneLength;
  const scene=scenes[index];
  const appear=spring({frame:localFrame-4,fps,config:{damping:22,stiffness:85,mass:.75}});
  const fade=interpolate(localFrame,[sceneLength-24,sceneLength],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const opacity=Math.min(clamp(localFrame/24,0,1),fade);
  const isPortrait=portrait||height>width;
  return <AbsoluteFill style={style({background:'radial-gradient(ellipse at 72% 18%, #e1ebdf 0%, #f4f5ee 40%, #e9eee8 100%)',fontFamily:'-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',color:'#203b2b',overflow:'hidden'})}>
    <div style={style({position:'absolute',inset:'5%',border:'1px solid rgba(255,255,255,.64)',borderRadius:40})}/>
    <div style={style({position:'absolute',top:isPortrait?'4%':'8%',left:isPortrait?'8%':'7%',fontSize:isPortrait?16:19,fontWeight:800,letterSpacing:'-.06em',color:'#31563f'})}>campus<span style={style({color:'#89a990'})}>pulse</span><div style={style({fontSize:7,letterSpacing:'.18em',fontWeight:600,color:'#87958a',marginTop:4})}>YOUR CAMPUS, IN SYNC</div></div>
    <div key={index} style={style({position:'absolute',inset:0,display:'flex',flexDirection:isPortrait?'column':'row',alignItems:'center',justifyContent:'center',gap:isPortrait?32:70,padding:isPortrait?'14% 8% 11%':'8% 7%',opacity:opacity,transform:'translateY('+(1-appear)*22+'px)'})}>
      <div style={style({width:isPortrait?'100%':'38%',maxWidth:isPortrait?680:610,alignSelf:isPortrait?'stretch':'center'})}><div style={style({fontSize:isPortrait?11:13,letterSpacing:'.16em',fontWeight:700,color:'#7d9a83',marginBottom:isPortrait?18:21})}>{scene.tag}</div><div style={style({fontSize:isPortrait?60:76,lineHeight:.99,whiteSpace:'normal',fontWeight:650,letterSpacing:'-.065em',color:'#1d392a'})}>{scene.title}</div><div style={style({fontSize:isPortrait?20:23,lineHeight:1.42,color:'#718176',maxWidth:480,marginTop:isPortrait?16:20})}>{scene.body}</div>{scene.kind==='close'&&<div style={style({display:'inline-flex',alignItems:'center',gap:12,padding:'15px 20px',marginTop:25,borderRadius:99,background:'#31563f',color:'#fff',fontSize:14,fontWeight:650})}>Explore the live demo →</div>}</div>
      <div style={style({width:isPortrait?'100%':'57%',display:'flex',justifyContent:'center',transform:isPortrait?'':'translateY(15px)'})}><Mockup kind={scene.kind} frame={localFrame} portrait={isPortrait}/></div>
    </div>
    <div style={style({position:'absolute',left:isPortrait?'8%':'7%',right:isPortrait?'8%':'7%',bottom:isPortrait?'4.7%':'5%',display:'flex',justifyContent:'space-between',fontSize:9,color:'#849188',letterSpacing:'.04em'})}><span>INDEPENDENT CONCEPT · FICTIONAL SAMPLE DATA</span><span>75 SEC</span></div>
    <div style={style({position:'absolute',bottom:isPortrait?'3.5%':'4%',left:'50%',transform:'translateX(-50%)',fontSize:8,color:'#9da89e'})}>d3qbzkh3pr4zj4.cloudfront.net</div>
  </AbsoluteFill>;
}
