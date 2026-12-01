import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {mkdtemp,readFile} from "node:fs/promises";
import {join} from "node:path";
import {tmpdir} from "node:os";
import {setTimeout as delay} from "node:timers/promises";
const origin="http://127.0.0.1:3018";
const profile=await mkdtemp(join(tmpdir(),"dental-drawer-"));
const server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port","3018"],{windowsHide:true,stdio:"ignore"});
const browser=spawn("C:/Program Files/Google/Chrome/Application/chrome.exe",["--headless=new","--remote-debugging-port=0","--user-data-dir="+profile,"--no-first-run","about:blank"],{windowsHide:true,stdio:"ignore"});
let socket;
async function wait(fn,label){
  for(let i=0;i<110;i++){try{const result=await fn();if(result)return result;}catch{}await delay(150);}
  throw Error("Timed out: "+label);
}
try{
  await wait(async()=> (await fetch(origin)).ok,"production server");
  const port=(await wait(()=>readFile(join(profile,"DevToolsActivePort"),"utf8"),"Chrome")).split(/\r?\n/)[0];
  const [page]=(await (await fetch("http://127.0.0.1:"+port+"/json/list")).json()).filter(x=>x.type==="page");
  socket=new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((yes,no)=>{socket.onopen=yes;socket.onerror=no;});
  let id=0;const pending=new Map(),errors=[];
  let handoff;
  const call=(method,params={})=>new Promise((resolve,reject)=>{
    const key=++id;pending.set(key,m=>m.error?reject(Error(m.error.message)):resolve(m.result));socket.send(JSON.stringify({id:key,method,params}));
  });
  socket.onmessage=event=>{
    const m=JSON.parse(event.data);
    if(m.id){pending.get(m.id)(m);pending.delete(m.id);}
    if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
    if(m.method==="Fetch.requestPaused"){handoff=new URL(m.params.request.url);void call("Fetch.failRequest",{requestId:m.params.requestId,errorReason:"Aborted"});}
  };
  const value=async expression=>{
    const r=await call("Runtime.evaluate",{expression,returnByValue:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  const click=sel=>value(`document.querySelector(${JSON.stringify(sel)}).click()`);
  const down=sel=>value(`document.querySelector(${JSON.stringify(sel)}).dispatchEvent(new MouseEvent("mousedown",{bubbles:true,button:0}))`);
  const resize=async(width)=>{
    await call("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<761});
    await call("Emulation.setTouchEmulationEnabled",{enabled:width<761});
  };
  const go=async(path)=>{
    const url=origin+path+"?browser-check="+Math.random();
    await call("Page.navigate",{url});
    await wait(()=>value("location.href==="+JSON.stringify(url)+" && !!document.querySelector('main h1')"),path);
  };
  await call("Page.enable");await call("Runtime.enable");await call("Network.enable");
  await call("Network.setBlockedURLs",{urls:["*google.com/maps*"]});
  await call("Fetch.enable",{patterns:[{urlPattern:"https://wa.me/*",requestStage:"Request"}]});

  await resize(1440);
  await go("/");
  await wait(()=>value("[...document.querySelectorAll('.hero-photos img')].every(x=>x.naturalWidth>0)"),"three rendered banner photos");
  await wait(()=>value("document.querySelector('.hero-photos img[aria-hidden=false]').src.includes('banner-2')"),"second banner");
  await wait(()=>value("document.querySelector('.hero-photos img[aria-hidden=false]').src.includes('banner-3')"),"third banner");
  assert.ok(await value("getComputedStyle(document.querySelector('.hero-photos img')).transitionProperty.includes('filter')"));
  await click(".hero-photo-toggle");
  await wait(()=>value("document.querySelector('.hero-photo-toggle').ariaLabel==='Play hero photos'"),"pause photos");
  assert.ok(await value("document.querySelector('.clinic-quote-photo img').src.includes('message-tooth')"));
  await value("document.querySelector('.tooth-comparison input').focus()");
  await call("Input.dispatchKeyEvent",{type:"keyDown",key:"ArrowRight",code:"ArrowRight",windowsVirtualKeyCode:39});
  await call("Input.dispatchKeyEvent",{type:"keyUp",key:"ArrowRight",code:"ArrowRight",windowsVirtualKeyCode:39});
  assert.equal(await value("document.querySelector('.tooth-comparison input').value"),"51");
  assert.equal(await value("document.querySelector('.tooth-comparison-frame').style.getPropertyValue('--comparison-position')"),"51%");

  for(const width of [320,390,768,1440]){
    await resize(width);await delay(120);
    assert.equal(await value("document.documentElement.scrollWidth>document.documentElement.clientWidth"), false,width);
  }
  await resize(320);
  await wait(async()=>{
    await click(".mobile-booking-trigger");
    return value("!!document.querySelector('.booking-drawer #booking-name') && document.querySelector('.MuiDrawer-root').getAttribute('aria-hidden')!=='true'");
  },"open mobile booking drawer");
  await delay(400);
  const bounds=await value(`(() => {
    const el=document.querySelector('.booking-drawer');
    const rect=el.getBoundingClientRect();
    return {bottom:Math.round(rect.bottom),screen:innerHeight,overflow:el.scrollWidth>el.clientWidth};
  })()`);
  assert.equal(bounds.bottom,bounds.screen);
  assert.equal(bounds.overflow,false);
  for(const id of ["booking-name","booking-phone","booking-email"]){
    await value(`document.querySelector('#${id}').focus()`);
    assert.deepEqual(await value(`(() => {
      const input=document.querySelector('#${id}');
      return {inner:getComputedStyle(input).outlineStyle,outer:getComputedStyle(input.closest('.MuiOutlinedInput-root').querySelector('fieldset')).borderTopWidth};
    })()`),{inner:"none",outer:"2px"});
  }
  await value("document.querySelector('.booking-native-form').requestSubmit()");
  await wait(()=>value("document.querySelector('#booking-name').getAttribute('aria-invalid')==='true'"),"inline booking errors");
  await down("#booking-treatment");
  await wait(()=>value("!!document.querySelector('[role=listbox] [role=option]')"),"treatment menu");
  await click("[role=listbox] [role=option]");
  await wait(()=>value("!document.querySelector('[role=listbox]')"),"treatment selection");
  await down("#booking-time");
  await wait(()=>value("!!document.querySelector('[role=listbox] [role=option]')"),"time menu");
  await click("[role=listbox] [role=option]");
  await wait(()=>value("!document.querySelector('[role=listbox]')"),"time selection");
  await click(".booking-date-field button");
  await wait(()=>value("!!document.querySelector('.MuiDateCalendar-root button[role=gridcell]:not([disabled])')"),"mobile calendar");
  assert.ok(await value("document.querySelector('.MuiDateCalendar-root').getBoundingClientRect().width<=innerWidth-15"));
  await click(".MuiDateCalendar-root button[role=gridcell]:not([disabled])");
  const calendarStillOpen=await value("!!document.querySelector('.MuiDialog-paper .MuiDateCalendar-root')");
  if(calendarStillOpen) await click(".MuiDialog-paper .MuiDialogActions-root button:last-child");
  await wait(()=>value("!document.querySelector('.MuiDateCalendar-root')"),"accepted date");
  await value(`(() => {
    const form=document.querySelector('.booking-native-form');
    form.elements.name.value='Local Test';
    form.elements.phone.value='9876543210';
    form.elements.email.value='test@example.com';
    form.elements.consent.click();
    form.requestSubmit();
  })()`);
  await wait(()=>handoff,"validated booking handoff");
  const message=handoff.searchParams.get("text");
  assert.match(message,/Name: Local Test/);
  assert.match(message,/Email: test@example.com/);
  assert.match(message,/Preferred date: \d{4}-\d{2}-\d{2}/);

  await resize(1440);
  await go("/treatments");
  await value("document.querySelector('#treatments-search').focus()");
  assert.equal(await value("getComputedStyle(document.querySelector('#treatments-search')).outlineStyle"),"none");
  await go("/");
  await wait(async()=>{await click(".clinic-hero .hero-actions button");return value("!!document.querySelector('.booking-drawer #booking-name') && document.querySelector('.MuiDrawer-root').getAttribute('aria-hidden')!=='true'");},"open desktop booking");
  await delay(380);
  assert.ok(await value("document.querySelector('.booking-drawer').getBoundingClientRect().width<600 && document.querySelector('.booking-drawer').getBoundingClientRect().left>innerWidth/2"));
  await click(".booking-drawer [aria-label='Close appointment form']");
  await wait(()=>value("document.querySelector('.MuiDrawer-root').getAttribute('aria-hidden')==='true'"),"desktop drawer closes");
  assert.deepEqual(errors,[]);
  console.log("Three banners, blur and pause, keyboard comparison slider, mobile and desktop drawer, single focus borders, form errors, date selection, and the intercepted WhatsApp request passed.");
}finally{socket?.close();browser.kill();server.kill();}
