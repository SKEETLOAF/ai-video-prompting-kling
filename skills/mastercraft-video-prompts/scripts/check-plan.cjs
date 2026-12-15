#!/usr/bin/env node
"use strict";
// Optional structural validator. No network, dependencies, uploads, or generation.
function validatePlan(plan) {
  const issues=[];
  const add=(level,code,path,message)=>issues.push({level,code,path,message});
  const err=(...a)=>add("error",...a), warn=(...a)=>add("warning",...a);
  const obj=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
  const num=v=>typeof v==="number"&&Number.isFinite(v);
  const str=v=>typeof v==="string"&&v.trim().length>0;
  const same=(a,b)=>Math.abs(a-b)<0.00001;
  const arr=(v,path,required=false)=>{if(v===undefined&&!required)return [];if(!Array.isArray(v)){err("TYPE",path,"Expected an array.");return [];}return v;};
  if(!obj(plan)){err("TYPE","$","Expected a plan object.");return issues;}
  if(!["draft","ready"].includes(plan.status))err("STATUS","status","Use draft or ready.");
  const ready=plan.status==="ready";
  if(!num(plan.duration_s)||plan.duration_s<=0)err("DURATION","duration_s","Final edit duration must be positive.");
  const cap=obj(plan.capabilities)?plan.capabilities:{};
  if(plan.capabilities!==undefined&&!obj(plan.capabilities))err("TYPE","capabilities","Expected an object.");
  const verified=cap.verified===true&&str(cap.source)&&str(cap.mode);
  if(cap.verified===true&&!verified)err("CAPABILITY_SOURCE","capabilities","Verified limits need a source and exact mode/host identifier.");
  if(!verified)warn("UNVERIFIED_CAPS","capabilities","Native limits not checked; confirm selected model/mode/host.");
  if(verified)for(const k of ["max_clip_s","min_clip_s","max_shots","max_refs"]){if(cap[k]!==undefined&&(!num(cap[k])||cap[k]<0||(k.endsWith("clip_s")&&cap[k]===0)))err("CAPABILITY_VALUE","capabilities."+k,"Invalid supplied limit.");}
  if(verified&&cap.max_prompt_chars!==undefined&&(!Number.isInteger(cap.max_prompt_chars)||cap.max_prompt_chars<=0))err("CAPABILITY_VALUE","capabilities.max_prompt_chars","Expected a positive integer character limit.");
  const actors=new Set(),beats=new Set(),assets=new Map(),clipIds=new Set(),covered=new Set();
  for(const [i,a] of arr(plan.actors,"actors").entries()){
    if(!str(a)||actors.has(a))err("ACTOR_ID",`actors[${i}]`,"Use unique nonempty actor IDs.");else actors.add(a);
  }
  for(const [i,b] of arr(plan.required_beats,"required_beats").entries()){
    if(!str(b)||beats.has(b))err("BEAT_ID",`required_beats[${i}]`,"Use unique nonempty beat IDs.");else beats.add(b);
  }
  for(const [i,a] of arr(plan.assets,"assets").entries()){
    const p=`assets[${i}]`;
    if(!obj(a)||!str(a.id)||assets.has(a.id)){err("ASSET_ID",p,"Use a unique asset ID.");continue;}
    assets.set(a.id,a);
    if(!str(a.role))err("ASSET_ROLE",p,"Identify what the asset controls.");
    if(!["available","missing"].includes(a.status))err("ASSET_STATUS",p,"Use available or missing.");
    if(a.status==="available"&&!str(a.handle))err("ASSET_HANDLE",p,"Available assets need an actual file or interface handle.");
  }
  const clips=arr(plan.clips,"clips",true);
  if(!clips.length)err("NO_CLIPS","clips","At least one clip is required.");
  let expected=0;
  for(const [i,c] of clips.entries()){
    const p=`clips[${i}]`;
    if(!obj(c)){err("TYPE",p,"Expected clip object.");continue;}
    if(!str(c.id)||clipIds.has(c.id))err("CLIP_ID",p,"Use unique clip IDs.");else clipIds.add(c.id);
    const validTime=num(c.start_s)&&c.start_s>=0&&num(c.duration_s)&&c.duration_s>0;
    if(!validTime)err("CLIP_TIME",p,"Use nonnegative edit start and positive edit duration.");
    else{
      if(!same(c.start_s,expected))err("EDIT_GAP_OVERLAP",p,`Expected edit start ${expected}; found ${c.start_s}.`);
      expected=c.start_s+c.duration_s;
    }
    const native=c.generate_s===undefined?c.duration_s:c.generate_s;
    if(!num(native)||native<=0||(validTime&&native<c.duration_s))err("GEN_DURATION",p,"Generation duration must be positive and cover the used edit duration.");
    if(verified&&num(native)){
      if(num(cap.max_clip_s)&&native>cap.max_clip_s)err("NATIVE_MAX",p,"Generation exceeds supplied verified maximum.");
      if(num(cap.min_clip_s)&&native<cap.min_clip_s)err("NATIVE_MIN",p,"Generation is shorter than supplied verified minimum.");
    }
    if(!str(c.prompt))err("PROMPT",p,"Provide actual paste-ready prompt text.");
    else {
      if (/\{\{[^}]+\}\}|\[INSERT[^\]]*\]|<YOUR_[^>]+>|\[AS ABOVE\]/i.test(c.prompt))err("PLACEHOLDER",p,"Resolve template placeholders before use.");
      // Default ceiling 20,000 (the Higgsfield box). A verified model/host limit replaces it, higher or lower.
      const limit=verified&&Number.isInteger(cap.max_prompt_chars)&&cap.max_prompt_chars>0?cap.max_prompt_chars:20000;
      if(c.prompt.length>limit)err("PROMPT_LENGTH",p+".prompt",`Prompt has ${c.prompt.length} UTF-16 code units; maximum is ${limit}. Compact without dropping required beats or use independent generation jobs.`);
    }
    const used=new Set();
    for(const ref of arr(c.assets,p+".assets")){
      if(used.has(ref))warn("DUP_REF",p,`Repeated asset ${String(ref)}.`);
      used.add(ref);
      const a=assets.get(ref);
      if(!a)err("UNKNOWN_REF",p,`Unknown asset ${String(ref)}.`);
      else if(a.status==="missing")add(ready?"error":"warning","MISSING_REF",p,`Required asset ${ref} is not available.`);
    }
    if(verified&&num(cap.max_refs)&&used.size>cap.max_refs)err("REF_LIMIT",p,"Referenced asset count exceeds supplied verified maximum.");
    for(const beat of arr(c.beats,p+".beats")){
      if(!beats.has(beat))err("UNKNOWN_BEAT",p,`Unknown beat ${String(beat)}.`);
      else covered.add(beat);
    }
    const shots=arr(c.shots,p+".shots");
    if(verified&&num(cap.max_shots)&&shots.length>cap.max_shots)err("SHOT_LIMIT",p,"Shot count exceeds supplied verified maximum.");
    let shotEnd=0;
    for(const [j,s] of shots.entries()){
      const q=`${p}.shots[${j}]`;
      if(!obj(s)||!num(s.start_s)||!num(s.end_s)||s.start_s<0||s.end_s<=s.start_s){err("SHOT_TIME",q,"Use valid clip-local start/end times.");continue;}
      if(!same(s.start_s,shotEnd))err("SHOT_GAP_OVERLAP",q,`Expected local start ${shotEnd}.`);
      if(num(native)&&s.end_s>native)err("SHOT_OUTSIDE",q,"Shot extends past generation duration.");
      shotEnd=s.end_s;
    }
    if(shots.length&&num(native)&&!same(shotEnd,native))err("SHOT_SUM",p,"Shot timeline must cover the native generation duration.");
    const lines=arr(c.dialogue,p+".dialogue");
    const intervals=[];
    for(const [j,d] of lines.entries()){
      const q=`${p}.dialogue[${j}]`;
      if(!obj(d)){err("TYPE",q,"Expected dialogue object.");continue;}
      if(!actors.has(d.speaker))err("SPEAKER",q,"Speaker must be a registered actor.");
      if(!str(d.text))err("DIALOGUE_TEXT",q,"Supply exact line.");
      if(!num(d.start_s)||!num(d.end_s)||d.start_s<0||d.end_s<=d.start_s||(num(native)&&d.end_s>native)){err("DIALOGUE_TIME",q,"Dialogue must fit the native clip in local time.");continue;}
      for(const prior of intervals)if(d.start_s<prior.end_s&&prior.start_s<d.end_s&&d.overlap!==true&&prior.overlap!==true)warn("DIALOGUE_OVERLAP",q,"Speech overlaps without an intentional overlap flag.");
      intervals.push(d);
      if(num(d.measured_s)&&d.measured_s>d.end_s-d.start_s+0.00001)err("DIALOGUE_FIT",q,"Measured read exceeds its allotted window.");
    }
    if(i>0&&!str(c.handoff))warn("HANDOFF",p,"Describe the incoming continuity state or intentional discontinuity.");
  }
  if(num(plan.duration_s)&&!same(expected,plan.duration_s))err("EDIT_SUM","clips","Edit timeline does not equal final duration.");
  for(const b of beats)if(!covered.has(b))err("UNCOVERED_BEAT","required_beats",`Required beat ${b} has no clip assignment.`);
  return issues;
}
module.exports={validatePlan};
if(require.main===module){
  const fs=require("node:fs");
  if(process.argv.length!==3){console.error("Usage: node scripts/check-plan.cjs plan.json");process.exitCode=2;}
  else try{
    const plan=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
    const issues=validatePlan(plan);
    const errors=issues.filter(x=>x.level==="error").length;
    console.log(JSON.stringify({errors,warnings:issues.length-errors,issues},null,2));
    process.exitCode=errors?1:0;
  }catch(e){console.error("Cannot read/parse plan:",e.message);process.exitCode=2;}
}
