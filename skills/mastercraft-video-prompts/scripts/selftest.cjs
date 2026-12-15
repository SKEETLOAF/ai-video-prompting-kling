"use strict";
const assert=require("node:assert/strict");
const {validatePlan}=require("./check-plan.cjs");
const valid={
  "status": "ready",
  "duration_s": 10,
  "capabilities": {
    "verified": true,
    "source": "Synthetic fixture; NOT a real model claim",
    "mode": "fixture",
    "min_clip_s": 3,
    "max_clip_s": 6,
    "max_shots": 2,
    "max_refs": 2
  },
  "actors": [
    "Mira",
    "Ren"
  ],
  "required_beats": [
    "ask",
    "answer"
  ],
  "assets": [
    {
      "id": "cast",
      "role": "identity",
      "status": "available",
      "handle": "fixture-only.png"
    }
  ],
  "clips": [
    {
      "id": "a",
      "start_s": 0,
      "duration_s": 5,
      "prompt": "Mira asks Ren a question.",
      "assets": [
        "cast"
      ],
      "beats": [
        "ask"
      ],
      "shots": [
        {
          "start_s": 0,
          "end_s": 5
        }
      ],
      "dialogue": [
        {
          "speaker": "Mira",
          "text": "Did you hear it?",
          "start_s": 1,
          "end_s": 3,
          "measured_s": 1.4
        }
      ]
    },
    {
      "id": "b",
      "start_s": 5,
      "duration_s": 5,
      "prompt": "Ren answers.",
      "assets": [
        "cast"
      ],
      "beats": [
        "answer"
      ],
      "handoff": "Same location and cast, reverse angle.",
      "dialogue": [
        {
          "speaker": "Ren",
          "text": "Yes.",
          "start_s": 1,
          "end_s": 2
        }
      ]
    }
  ]
};
const clone=x=>JSON.parse(JSON.stringify(x));
const cases=[["valid",p=>{},null],
["malformed",p=>p.clips=null,"TYPE"],
["edit gap",p=>p.clips[1].start_s=6,"EDIT_GAP_OVERLAP"],
["native max",p=>p.clips[0].generate_s=8,"NATIVE_MAX"],
["unknown asset",p=>p.clips[0].assets=["unknown"],"UNKNOWN_REF"],
["missing asset ready",p=>p.assets[0].status="missing","MISSING_REF"],
["missing actual handle",p=>delete p.assets[0].handle,"ASSET_HANDLE"],
["missing beat",p=>p.clips[1].beats=[],"UNCOVERED_BEAT"],
["shot timeline",p=>p.clips[0].shots[0].end_s=4,"SHOT_SUM"],
["speaker attribution",p=>p.clips[0].dialogue[0].speaker="Other","SPEAKER"],
["speech too long",p=>p.clips[0].dialogue[0].measured_s=3,"DIALOGUE_FIT"],
["speech outside clip",p=>p.clips[0].dialogue[0].end_s=6,"DIALOGUE_TIME"],
["placeholder",p=>p.clips[0].prompt="{{character}} moves.","PLACEHOLDER"],
["final duration",p=>p.duration_s=11,"EDIT_SUM"],
["duplicate clip",p=>p.clips[1].id="a","CLIP_ID"],
["unverified cap",p=>delete p.capabilities.source,"CAPABILITY_SOURCE"],
["reference cap",p=>p.capabilities.max_refs=0,"REF_LIMIT"],
["shot cap",p=>p.capabilities.max_shots=0,"SHOT_LIMIT"]];
let count=0;
for(const [name,mut,code] of cases){const p=clone(valid);mut(p);const result=validatePlan(p);assert.ok(code===null?result.length===0:result.some(x=>x.code===code&&x.level==="error"),name+JSON.stringify(result));count++;}
const draft=clone(valid);draft.status="draft";draft.assets[0].status="missing";const dr=validatePlan(draft);assert.ok(!dr.some(x=>x.level==="error")&&dr.some(x=>x.code==="MISSING_REF"&&x.level==="warning"));count++;
const noCaps=clone(valid);delete noCaps.capabilities;const nc=validatePlan(noCaps);assert.ok(!nc.some(x=>x.level==="error")&&nc.some(x=>x.code==="UNVERIFIED_CAPS"));count++;
const overlap=clone(valid);overlap.clips[0].dialogue.push({speaker:"Ren",text:"What?",start_s:2,end_s:3});assert.ok(validatePlan(overlap).some(x=>x.code==="DIALOGUE_OVERLAP"));count++;
overlap.clips[0].dialogue[1].overlap=true;assert.ok(!validatePlan(overlap).some(x=>x.code==="DIALOGUE_OVERLAP"));count++;
// Prompt size: UTF-16 count includes whitespace and supplementary characters.
for(const [name,size,expected] of [["below",19999,false],["at",20000,false],["above",20001,true]]){
  const p=clone(valid);p.clips[0].prompt="a".repeat(size-1)+"\n";
  assert.equal(validatePlan(p).some(x=>x.code==="PROMPT_LENGTH"),expected,name);count++;
}
const stricter=clone(valid);stricter.capabilities.max_prompt_chars=100;stricter.clips[0].prompt="a".repeat(101);assert.ok(validatePlan(stricter).some(x=>x.code==="PROMPT_LENGTH"));count++;
const looser=clone(valid);looser.capabilities.max_prompt_chars=30000;looser.clips[0].prompt="a".repeat(20001);assert.ok(!validatePlan(looser).some(x=>x.code==="PROMPT_LENGTH"));looser.clips[0].prompt="a".repeat(30001);assert.ok(validatePlan(looser).some(x=>x.code==="PROMPT_LENGTH"));count++;
const unicode=clone(valid);unicode.clips[0].prompt="😀".repeat(10000)+"a";assert.ok(validatePlan(unicode).some(x=>x.code==="PROMPT_LENGTH"));count++;
const invalidLimit=clone(valid);invalidLimit.capabilities.max_prompt_chars=0;assert.ok(validatePlan(invalidLimit).some(x=>x.code==="CAPABILITY_VALUE"));count++;
const separate=clone(valid);separate.clips.forEach(c=>c.prompt="a".repeat(20000));assert.ok(!validatePlan(separate).some(x=>x.code==="PROMPT_LENGTH"));count++;
console.log(count+" structural checks passed.");
