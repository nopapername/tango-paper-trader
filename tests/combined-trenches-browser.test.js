const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {spawnSync}=require('node:child_process');
const {pathToFileURL}=require('node:url');

test('captured mixed GMGN cards render both native-preset buttons and rebind only the changed chain',()=>{
  const root=path.resolve(__dirname,'..');
  const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/combined-trenches-20261017.json'),'utf8'));
  assert.equal(fixture.cards.length,2,'captured SOL and BSC cards are required');
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'tango-mixed-dom-'));
  const moduleFiles=['src/core/chains.js','src/core/supply.js','src/shared/constants.js','src/adapters/gmgn.js'];
  const scripts=moduleFiles.map(file=>fs.readFileSync(path.join(root,file),'utf8')
    .replace(/\}\)\(globalThis\);?\s*$/,'})(fixtureApp);').replaceAll('</script','<\\/script'));
  const setup = `
    const fixtureApp={location:{href:'https://gmgn.ai/',origin:'https://gmgn.ai'}};
    const trusted=new WeakMap();
    fixtureApp.Tango={NativeQuickBuyGuard:{
      registerPaperAction(e,_id,action){trusted.set(e,action);return true;},
      isPaperActionTrusted(e){return trusted.has(e);},
      revokePaperAction(e){trusted.delete(e);}
    }};
  `;
  const probe = `
    (async()=>{
      const api=fixtureApp.Tango.GMGN;
      let presets={sol:[.1,.2],bsc:[.01,.02]};
      const orders=[];
      const options={readChainPresets:id=>presets[id]};
      const check=(condition,message)=>{if(!condition)throw Error(message);};
      api.discoverTokenCards(c=>orders.push(c),1,'PAPER',undefined,options);
      const cards=[...document.querySelectorAll('[class~="group/a"]')];
      let labels=[];
      for(const card of cards){
        const chain=card.getAttribute('data-trenches-token-chain');
        const slots=[...card.querySelectorAll('.BuyButton-continer')];
        check(slots.length===2,chain+' dual slots');
        const bindings=slots.map(s=>s.__tangoQuickBuyBinding);
        check(bindings.every(b=>b&&b.state==='ready'),chain+' ready bindings');
        const actual=bindings.map(b=>b.amountNative).sort((a,b)=>a-b);
        check(JSON.stringify(actual)===JSON.stringify(presets[chain]),chain+' per-chain presets');
        for(const b of bindings){
          check(b.amountChain===chain,chain+' native currency');
          check(b.replacement.dataset.tangoPublished==='1',chain+' published');
          labels.push(b.replacement.textContent);
          await b.action.invoke();
        }
      }
      check(orders.length===4,'four independent paper actions');
      check(orders.every(o=>o.amountChain===o.token.chain),'no cross-chain input units');
      const before=[...document.querySelectorAll('.BuyButton-continer')].map(s=>s.__tangoQuickBuyBinding);
      presets.bsc=[.03,.04];
      check(before.filter(b=>b.chain==='bsc').every(b=>!b.validate()),'old BSC actions fail closed');
      api.discoverTokenCards(c=>orders.push(c),1,'PAPER',undefined,options);
      check(before.filter(b=>b.chain==='sol').every(b=>b.slot.__tangoQuickBuyBinding===b),'SOL actions remain stable');
      check([...document.querySelectorAll('.BuyButton-continer')].filter(s=>s.__tangoQuickBuyBinding.chain==='bsc').every(s=>s.__tangoQuickBuyBinding.amountNative>=.03),'BSC presets refresh');
      // Current GMGN renders the action directly on the slot. React replaces
      // className (including our marker classes) in-place on each size change.
      const card=cards[0];
      const slots=[...card.querySelectorAll('.BuyButton-continer')];
      const group=document.createElement('div');
      group.dataset.sentryComponent='TradeButtonsView';
      group.setAttribute('data-trenches-actions','');
      card.style.cssText='position:relative;width:307px;height:144px;display:block';
      group.style.cssText='position:absolute;bottom:12px;right:14px;display:flex;gap:4px;align-items:center;width:auto';
      card.append(group);
      for(const slot of slots){
        slot.dataset.testid='quickbuy';
        slot.replaceChildren('买入',slot.__tangoQuickBuyBinding.replacement);
        group.append(slot);
      }
      let retained,previousWidth=0;
      for(const [id,h] of [['small',24],['large',32],['ultra',44],['giant',100],['small',24]]){
        group.style.height=id==='giant'?'100%':id==='ultra'?'24px':'auto';
        for(const slot of slots){
          slot.className='BuyButton-continer '+(id==='giant'?'!h-full !w-full !h-[24px]':'!h-['+h+'px]');
          slot.style.setProperty('--quick-buy-pointer-height',id==='giant'?'100px':'');
          slot.style.setProperty('--quick-buy-pointer-width',id==='giant'?'100px':'');
        }
        api.discoverTokenCards(c=>orders.push(c),1,'PAPER',undefined,options);
        for(const [index,slot] of slots.entries()){
          const b=slot.__tangoQuickBuyBinding;
          const box=b.replacement.getBoundingClientRect(), bounds=card.getBoundingClientRect();
          check(slot.classList.contains('tango-native-buy-overridden')&&slot.classList.contains('tango-quick-buy-action-host'),id+' restore native mask');
          check(slot.dataset.tangoQuickBuySize===id&&box.height===h,id+' height '+box.height);
          check(box.top>=bounds.top&&box.bottom<=bounds.bottom&&box.left>=bounds.left&&box.right<=bounds.right,id+' clipped');
          check(box.width>=68&&(!index&&id!=='small'?box.width>previousWidth:true),id+' width '+box.width);
          check(b.replacement.scrollWidth<=box.width+1&&b.replacement.scrollHeight<=h+1,id+' text overflow');
          const amount=b.replacement.querySelector('.tango-buy-amount > span');
          check(amount.scrollWidth<=amount.clientWidth+1,id+' amount clipped '+amount.textContent);
          if(!index)previousWidth=box.width;
          check(slot.querySelectorAll('.tango-list-quick-buy').length===1&&trusted.has(b.replacement),id+' guard');
          if(retained)check(retained[index]===b.actionId,id+' resize changed action');
        }
        retained=slots.map(s=>s.__tangoQuickBuyBinding.actionId);
      }
      const chain=card.dataset.trenchesTokenChain;
      presets[chain]=[.00001,.000025];
      api.discoverTokenCards(c=>orders.push(c),1,'PAPER',undefined,options);
      for(const [index,slot] of slots.entries()) {
        const amount=slot.querySelector('.tango-buy-amount > span');
        check(amount.textContent.includes(index===0?'0.000025':'0.00001'),'long preset binding '+amount.textContent);
        check(amount.clientWidth>0&&amount.getBoundingClientRect().right<=slot.getBoundingClientRect().right+1,'long amount beyond slot '+[amount.textContent,amount.clientWidth,amount.scrollWidth,amount.getBoundingClientRect().right,slot.getBoundingClientRect().right,slot.clientWidth,slot.className]);
        check(amount.scrollWidth<=amount.clientWidth+1,'long amount clipped '+amount.textContent);
      }
      // On SOL a giant single slot exposes a 200px cursor on a 144px card.
      // Its parent has 4px top and 6px bottom padding, so 134px is usable.
      slots[0].remove();
      group.style.cssText='position:absolute;bottom:0;right:4px;box-sizing:border-box;height:100%;width:100%;padding:4px 0 6px;display:flex;justify-content:flex-end;align-items:flex-end';
      const single=slots[1];
      single.className='BuyButton-continer !h-full !w-full !h-[24px]';
      single.style.setProperty('--quick-buy-pointer-height','200px');
      single.style.setProperty('--quick-buy-pointer-width','200px');
      for(const width of [233,307,547,813]){
        card.style.width=width+'px';
        api.discoverTokenCards(c=>orders.push(c),1,'PAPER',undefined,options);
        const b=single.querySelector('button.tango-list-quick-buy'),r=b.getBoundingClientRect(),c=card.getBoundingClientRect();
        check(r.top>=c.top+4&&r.bottom<=c.bottom-6&&r.height===134,'giant single clipped '+[width,r.height,r.top-c.top]);
        check(r.left>=c.left&&r.right<=c.right&&r.width===200,'giant single width '+r.width);
        check(b.scrollHeight<=b.clientHeight&&b.scrollWidth<=b.clientWidth&&trusted.has(b),'giant guard or overflow');
      }
      single.className='BuyButton-continer !h-[24px]';
      api.discoverTokenCards(c=>orders.push(c),1,'PAPER',undefined,options);
      check(single.querySelector('.tango-list-quick-buy').getBoundingClientRect().height===24,'single did not shrink');
      document.getElementById('result').textContent=JSON.stringify({ok:true,orders:orders.length,labels});
      document.title='TANGO_MIXED_PASS';
    })().catch(e=>{document.getElementById('result').textContent=JSON.stringify({ok:false,error:e.stack});document.title='TANGO_MIXED_FAIL';});
  `;
  const html='<!doctype html><html><head><meta charset="utf-8"><title>PENDING</title><style>'+fs.readFileSync(path.join(root,'src/content/content.css'),'utf8')+'</style></head><body><main><section data-sentry-component="TrenchColumn">new creation\n'+fixture.headers[0]+fixture.cards.join('')+'</section></main><pre id="result"></pre><script>'+setup+'</script>'+scripts.map(s=>'<script>'+s+'</script>').join('')+'<script>'+probe+'</script></body></html>';
  const filename=path.join(temp,'fixture.html');fs.writeFileSync(filename,html);
  const chrome=[process.env.CHROME_PATH,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Google/Chrome/Application/chrome.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'].find(f=>f&&fs.existsSync(f));
  assert.ok(chrome,'Chrome/Chromium required; set CHROME_PATH to its executable.');
  const result=spawnSync(chrome,['--headless','--no-sandbox','--disable-extensions','--disable-background-networking','--host-resolver-rules=MAP * 0.0.0.0, EXCLUDE localhost','--disable-gpu','--no-first-run','--no-default-browser-check','--user-data-dir='+path.join(temp,'profile'),'--virtual-time-budget=2000','--dump-dom',pathToFileURL(filename).href],{encoding:'utf8',timeout:30000,maxBuffer:2*1024*1024});
  assert.equal(result.status,0,result.stderr);
  assert.ok(result.stdout.includes('<title>TANGO_MIXED_PASS</title>'),result.stdout.match(/<pre id="result">([\s\S]*?)<\/pre>/)?.[1]||'probe did not complete');
});
