addEventListener('load',function(){var d=document.createElement('div');d.innerHTML='<div style="background:#fff;display:flex;justify-content:space-around;padding:10px;font-size:24px;border-bottom:2px solid #1877f2"><span>🏠</span><span>👥</span><span>📺</span><span>🔔</span><span>👤</span></div><div style="background:#fff;margin:8px;padding:12px;border-radius:12px"><input id="fbp" placeholder="কী ভাবছেন?" style="width:75%;border:0;background:#f0f2f5;border-radius:20px;padding:10px"><button id="fbb" style="background:#1877f2;color:#fff;border:0;border-radius:20px;padding:10px">পোস্ট</button></div><div id="fbl"></div>';document.body.prepend(d);document.getElementById('fbb').onclick=function(){var v=document.getElementById('fbp').value;if(!v)return;var p=document.createElement('div');p.style.cssText='background:#fff;margin:8px;padding:12px;border-radius:12px';p.textContent='👤 Mohammad siam Rahman : '+v;document.getElementById('fbl').prepend(p);document.getElementById('fbp').value='';};});
addEventListener('load',function(){document.getElementById('fbb').onclick=function(){var v=document.getElementById('fbp').value;if(!v)return;var p=document.createElement('div');p.style.cssText='background:#fff;margin:8px;padding:12px;border-radius:12px';p.innerHTML='<b>👤 Mohammad siam Rahman</b><br>'+v+'<hr><button>👍 লাইক</button> <button>💬 কমেন্ট</button><div></div>';var b=p.querySelectorAll('button'),n=0;b[0].onclick=function(){n=n?0:1;b[0].textContent=n?'💙 লাইক 1':'👍 লাইক';};b[1].onclick=function(){var c=prompt('কমেন্ট লেখো');if(c)p.querySelector('div').innerHTML+='<p>👤 '+c+'</p>';};document.getElementById('fbl').prepend(p);document.getElementById('fbp').value='';};});
f.onchange=()=>{let i=new Image;i.src=URL.createObjectURL(f.files[0]);i.style.width='100%';p.prepend(i)}


addEventListener('click',e=>{let i=document.querySelector('img[src^="blob:"]');if(i&&e.target.textContent.trim()=='পোস্ট')e.target.closest('div').after(i)})

addEventListener('click',e=>{let i=document.querySelector('img[src^="blob:"]');if(i&&e.target.textContent.trim()=='পোস্ট'){i.style.display='block';e.target.parentElement.parentElement.after(i)}})
addEventListener('load',()=>{let a=JSON.parse(localStorage.a||'[]');a.forEach(x=>{let d=document.createElement('div');d.innerHTML=x;d.style.cssText='background:#fff;margin:10px;padding:10px;border-radius:10px';document.body.append(d)})})
addEventListener('click',async e=>{if(e.target.textContent.trim()!='পোস্ট')return;let t=document.querySelector('textarea')?.value||'';let i=document.querySelector('img[src^="blob:"]:not([data-d])');let s='';if(i){i.dataset.d=1;let b=await(await fetch(i.src)).blob();let m=await createImageBitmap(b);let c=document.createElement('canvas');c.width=Math.min(800,m.width);c.height=c.width*m.height/m.width;c.getContext('2d').drawImage(m,0,0,c.width,c.height);s=c.toDataURL('image/jpeg',.7)}let d=document.createElement('div');d.textContent=t;if(s){let m=new Image();m.src=s;m.style.width='100%';d.append(m)}let a=JSON.parse(localStorage.a||'[]');a.push(d.innerHTML);localStorage.a=JSON.stringify(a)},true)
addEventListener('load',()=>setTimeout(()=>{let ds=[...document.querySelectorAll('body>div')].filter(d=>d.style.margin=='10px');let L=JSON.parse(localStorage.L||'[]');ds.forEach((d,i)=>{let b=document.createElement('button');b.textContent='👍 লাইক '+(L[i]||0);b.style.cssText='width:100%;padding:10px;margin-top:8px;border:0;border-radius:8px;font-size:16px';b.onclick=()=>{L[i]=L[i]?0:1;localStorage.L=JSON.stringify(L);b.textContent='👍 লাইক '+L[i];b.style.color=L[i]?'blue':''};if(L[i])b.style.color='blue';d.append(b)})},300))






f.onchange=()=>{let i=new Image;i.src=URL.createObjectURL(f.files[0]);i.style.width='100%';f.after(i)}

