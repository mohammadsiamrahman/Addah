addEventListener('load',function(){var d=document.createElement('div');d.innerHTML='<div style="background:#fff;display:flex;justify-content:space-around;padding:10px;font-size:24px;border-bottom:2px solid #1877f2"><span>🏠</span><span>👥</span><span>📺</span><span>🔔</span><span>👤</span></div><div style="background:#fff;margin:8px;padding:12px;border-radius:12px"><input id="fbp" placeholder="কী ভাবছেন?" style="width:75%;border:0;background:#f0f2f5;border-radius:20px;padding:10px"><button id="fbb" style="background:#1877f2;color:#fff;border:0;border-radius:20px;padding:10px">পোস্ট</button></div><div id="fbl"></div>';document.body.prepend(d);document.getElementById('fbb').onclick=function(){var v=document.getElementById('fbp').value;if(!v)return;var p=document.createElement('div');p.style.cssText='background:#fff;margin:8px;padding:12px;border-radius:12px';p.textContent='👤 Mohammad siam Rahman : '+v;document.getElementById('fbl').prepend(p);document.getElementById('fbp').value='';};});
addEventListener('load',function(){document.getElementById('fbb').onclick=function(){var v=document.getElementById('fbp').value;if(!v)return;var p=document.createElement('div');p.style.cssText='background:#fff;margin:8px;padding:12px;border-radius:12px';p.innerHTML='<b>👤 Mohammad siam Rahman</b><br>'+v+'<hr><button>👍 লাইক</button> <button>💬 কমেন্ট</button><div></div>';var b=p.querySelectorAll('button'),n=0;b[0].onclick=function(){n=n?0:1;b[0].textContent=n?'💙 লাইক 1':'👍 লাইক';};b[1].onclick=function(){var c=prompt('কমেন্ট লেখো');if(c)p.querySelector('div').innerHTML+='<p>👤 '+c+'</p>';};document.getElementById('fbl').prepend(p);document.getElementById('fbp').value='';};});
f.onchange=()=>{let i=new Image;i.src=URL.createObjectURL(f.files[0]);i.style.width='100%';p.prepend(i)}


addEventListener('click',e=>{let i=document.querySelector('img[src^="blob:"]');if(i&&e.target.textContent.trim()=='পোস্ট')e.target.closest('div').after(i)})

addEventListener('click',e=>{let i=document.querySelector('img[src^="blob:"]');if(i&&e.target.textContent.trim()=='পোস্ট'){i.style.display='block';e.target.parentElement.parentElement.after(i)}})




f.onchange=()=>{let i=new Image;i.src=URL.createObjectURL(f.files[0]);i.style.width='100%';f.after(i)}

