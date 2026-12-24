(()=>{const mirror='https://zhimai-walk-1577174187.cos.ap-beijing.myqcloud.com/speed1/';let errors=0;const base='./speed1/',cacheName='zhimai-raw-v1'
const store=Promise.resolve().then(()=>caches.open(cacheName)).catch(()=>null)
const meta=[[928159, 3, "ffcda0d44719dc3962626b8070958253fa375d5a6dc60f32212f7bf22b49f726"], [1167043, 3, "c99e498e4eb68e53705c012b79920cd171bdd37107f7be5844d5a462474e2037"], [509245, 3, "6a6024d73d5d071e1ab9958640073af7f60a55a89d08e6a0da81d44b8efa504a"], [1023836, 3, "a382ddfc1b35e16d91fe24f54ac1c5050af7ba93100f4aa07481880cd9f1ffed"], [360667, 1, "c957148bbe4e5de994ba2a62622e597a89a72bcf3eac5ee1ac46b3e6a22c19c7"], [1973276, 3, "63a085cd2fa889f5524b3e8006d3c48bb4d2eb6d490b43b3d2b63bb98e889694"], [1126506, 3, "c4fd9b9881107f918a0e0f5dd964dd0786e8cf1b307105173b6632c365f938c0"], [163774, 3, "3981f86fe7724f0ddf50dc3e602226b98241c6b21707c2dc2b35df46f714e282"], [41764, 3, "880c9c6f1cfa17da06b377fed6f1602dbdba6162e9d8d2d4fac15104bfdf511a"], [1605, 36, "e0d9aceb966d7511afc01a1bbc82255a99612974c062e004de2324320a9bd61e"], [426966, 3, "f1cd86caca3f3bc3154bab1be24141a2c539b84547be63a806b9453c5a72a384"], [732829, 12, "bc867e066187d31e13a1e3e34c077826fe14fb8d2cf9127f0a80f1bf87433599"], [2130984, 3, "8497da37d0a5b45b95a02120692b78dd1dbf2d71f1cf1ef61932c7b024134582"], [1797780, 6, "49e1a402c2f83cd86cbaa1499d3f8618044cf94672aa7ee80ff32519cad0f6ca"], [454068, 3, "2c407e2c5bb52486baf5a1249ed5d033c47166cea2e5cd9945a26dfb99e4bcf2"], [324040, 3, "0ed2fcdb617daf9379d0097cf703530ef3f6263147e2ec348bd2577aa0b4c1cd"], [776291, 6, "e92bae61126cdf998c4a1c9e1ff3b2ff620003363d8530d19492d596dbcea75a"], [681891, 3, "d2e26ca34932b4a87de3b39d147edff070c72a9a8caf692c9ddfbec8339061ab"], [39446, 3, "7f72937d577afeb14832b6d2e8dd9cb5bc5b600ac1e642c9f5c670dc2b8b0657"], [6219, 6, "37690ca81e6061b477bf4bed2a333920bd3091476e066d7990e23e826900d969"], [163235, 6, "ac634f342802788a53af776b8132811686b5ef6b906e9f3bba9fbab886d552f3"], [394559, 3, "0eedfa21241bf59abc3e3ce8360953d95409ef918183ca5c1cf592217cb241e2"], [544505, 3, "9b8af9bcc227555d4fdb7745aa14cf35805d5aac19038a972e02ce6e712941d0"], [241329, 3, "c63decc2889af6fb5a6e9600959fddbdcc63386ec3fceb53457b1a387cba0104"], [168872, 3, "ccf0a954c31b951e91c068ed9e8ef494929706a9257ff27000c7e548a4e0fe3a"], [137063, 6, "7b8755c342f2ab5fed56342d75ee6eebc60083a63581cbd873f0c8d0ff2633a5"], [276187, 3, "751344286a797bc6083284402b5bff7c4d777ea1a7271cdeed4aef7251272d40"], [79618, 6, "fa0f4538ce801f15f9267e684c49ec5ccde607c48818cc0ed370b1b94381ae24"], [67303, 6, "d718fe510a57a7b79e98df2b656a2a026f2b343927f2557d1a8c54575e35daae"], [243818, 3, "e1cccc33b60f6aba81940cb6e32452f4368184abd76f9adf3fee42bf374eb4bd"], [520264, 3, "52624657392e3685b9c77c81e75966ddd7f51259543d19461d41ca8b087e3742"], [505820, 3, "e412819ae839ee507fe5bf3c1c8d64ac54072dcfbd69028322b2d1834f071125"], [117582, 3, "8f82fd68538657e21015f87f2df1ede80f3af82ed2f29af323cd46332b96b079"], [49710, 12, "8d54365f366d0b1557308fd19ee027b0660bed140264693dbc7a9ca8399a71e9"], [414619, 3, "2945073f95198bb5297b139c24e2b4b8216489f8ae7a81388e1f491600f2f5d3"], [322538, 3, "39bb9219b52b0eda7e5e671b14aece31e2e42e2c32ac7011aba394149747c5cf"], [339451, 3, "2e182c777bd6d30b8558fcbe1cadec5dcd0e5c7092f2e97358191ea719ed66df"], [178702, 3, "d30be184142fc2cb7282b8d39963ada25a028cb5f85082afafdbf6fb3fd9add4"], [529685, 3, "f447cb8d336244587e3a9f3cf13fca6ee2e0424903ac8fe7358a3fd348928678"], [406720, 3, "ffa411d59bab9e97b3f9ec7f8769cf7f3d2ac6280b41a846b1c1b150298f1e07"], [385399, 3, "f091d467c9e7298e4459a0738a60ac88d9ad34daa51c253a5fb007a2617b5f71"], [206403, 3, "8fdb9c43e3d7a830c98265a01391a8f8892c110cf64d0bb4f80a1275c7d51b6f"], [7190250, 0, "2d83dc99dea55d1b06a8d79a1da5eee3dfd1f4a05ccd6022c9fdb5d18661b551"], [45337, 0, "f77134c9ac166e159630600091ddfcebce7edf0420283a7992412f06fabeaecc"], [37990, 0, "df3e49b38b6b5751e33c4113d8da6dce690b8e2007c3c550ff4db4707bcb9f76"], [66421, 0, "76ae301fff615a7923261652d463f0d77336005ab725c2f49888a11561cb3433"], [35678, 0, "be339064625058242162499edd219c382e412a9584ffc6ba3d903a55b0c6eabf"], [750000, 0, "6153695c8b279b7e2f0394dd3b94715475914f0ff046cf5309d1786fcbd250ad"], [750000, 0, "43596297c2e524d0fa5f4a38e962b6112fe161d1467aba1f80e2659e01b72ccf"], [750000, 0, "01d3165d10a122b96aa0ebef0de10c3e7e16c91c2ce4eedf97bc238b7bfa9a4a"], [750000, 0, "fafee9008b2c564512c26d3f7a7873908424c68474d875bd7205e96e67dc35ee"], [750000, 0, "1f2612553d6178ecfe4bab6cb1250e78521bcc3256d2a21586382349c407fbb7"], [750000, 0, "1c0f8f6b6a98c95d942893f9d2fae0493019780f57677340bf138050c72358a0"], [750000, 0, "8aa5930a3e08d2efebab1137ca45e5ec734a55231a0ff9064704e6118d1a42c2"], [750000, 0, "3cd9649da73326486bf1a493222ac507d33dc0876862cc7e7e58a4eb9d6b8ef1"], [750000, 0, "8b28011985d2a6dc7818110725a357f98ce8088f92c92fcc26c1837c0055b7b7"], [440250, 0, "5cbcf4809ed87e9274097415a5ed252282e89d3a6ba3f9ac037c34aeb278c825"]]
let loaded=0,fromDisk=0,total=meta.slice(0,42).reduce((n,x)=>n+x[0],0),last=performance.now(),prev=0,rate=0
function progress(){
 const now=performance.now(),delta=now-last
 if(delta>650){rate=Math.max(0,(loaded-fromDisk-prev)/delta/1000);prev=loaded-fromDisk;last=now}
 const msg=document.getElementById('msg')
 if(!msg)return
 let pct=Math.min(100,Math.floor(100*loaded/total))
 msg.textContent='厂区原精模　'+pct+'%　'+(loaded/1e6).toFixed(1)+' / '+(total/1e6).toFixed(1)+' MB'
 document.getElementById('speed').textContent=(rate>0?rate.toFixed(2)+' MB/s':'正在读取')+(fromDisk?'　已复用 '+(fromDisk/1e6).toFixed(1)+' MB':'')
 document.getElementById('meter').value=pct
}
async function read(i){
 const [n,k,hash]=meta[i],url=new URL(base+i+'.glb',location.href).href,db=await store
 const ok=async b=>b.length===n&&(!window.crypto?.subtle||[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('')===hash)
 try{let r=await db.match(url);if(r){let b=new Uint8Array(await r.arrayBuffer());if(await ok(b)){if(i<42){fromDisk+=n;loaded+=n;progress()}return b}}}catch{}
 for(let rep=0;rep<4;rep++){
 const useMirror=!new URLSearchParams(location.search).has("github")&&!!mirror&&rep===0&&errors<2;let ac=new AbortController(),timer,pos=0
 function arm(){clearTimeout(timer);timer=setTimeout(()=>ac.abort(),useMirror?9000:30000)}
 try{
 arm();let r=await fetch(useMirror?mirror+i+'.glb':url,{referrerPolicy:'origin',credentials:'omit',signal:ac.signal,cache:rep?'reload':'default'})
 if(r.status!==200)throw Error(r.status)
 let b=new Uint8Array(n)
 if(r.body?.getReader){let reader=r.body.getReader();while(true){let {done,value}=await reader.read();if(done)break;arm();b.set(value,pos);pos+=value.length;if(i<42){loaded+=value.length;progress()}}}
 else{b=new Uint8Array(await r.arrayBuffer());pos=b.length;if(i<42)loaded+=pos}
 if(pos!==n||!await ok(b))throw Error('文件不完整')
 try{await db.put(url,new Response(b))}catch{}
 return b
 }catch(err){if(useMirror)errors++;if(i<42)loaded-=pos;if(rep===3)throw Error('第 '+(i+1)+' 段未完成，请重新加载以续传');await new Promise(r=>setTimeout(r,useMirror?0:600*(rep+1)))}
 finally{clearTimeout(timer)}
 }}
async function park(){
 const dst=new Uint8Array(167214412);let idx=0
 async function task(){while(idx<42){
 let i=idx++,step=meta[i][1],bytes=await read(i),raw=fzstd.decompress(bytes),offset=i*4000000
 if(!step)dst.set(raw,offset)
 else{let n=raw.length/4,a=new Uint32Array(dst.buffer,offset,n)
 for(let j=0;j<n;j++)a[j]=(raw[j]|raw[j+n]<<8|raw[j+2*n]<<16|raw[j+3*n]<<24)+(j<step?0:a[j-step])}
 }}
 await Promise.all([task(),task(),task(),task()])
 return dst.buffer
}
let start=park();start.catch(()=>{})
window.parkURL=async()=>{let result=await start;start=null;document.getElementById('speed').textContent='';document.getElementById('meter').value=100;document.getElementById('msg').textContent='正在构建原精模…';return result}
const actors={};window.actorData=i=>actors[i]??(actors[i]=loadActor(i));async function loadActor(i){
 if(i===42){let bytes=new Uint8Array(meta[i][0]);let pos=0;for(let j=47;j<meta.length;j++){let b=await read(j);bytes.set(b,pos);pos+=b.length}
 return fzstd.decompress(bytes).slice().buffer}
 return fzstd.decompress(await read(i)).slice().buffer
}})()