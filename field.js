(()=>{
 const f=document.querySelector('.lv-box'),box=document.querySelector('.lv-result'),out=box.querySelector('p'),zh=document.documentElement.lang==='zh-Hans',copy=box.querySelector('button'),label=copy.textContent;
 function clear(){out.textContent='';box.hidden=true;copy.textContent=label}
 f.addEventListener('reset',clear);f.addEventListener('input',clear);
 window.addEventListener('pagehide',()=>f.reset());
 f.addEventListener('submit',e=>{
   e.preventDefault();
   const x=Array.from(f.querySelectorAll('input:checked,textarea'),n=>n.value.trim());
   if(f.dataset.mode==='weather'){
     const prompt=zh?['现在有什么可以先放下？','今天有什么值得留住？','哪一刻开始感觉紧绷？','今天哪件事最费力？','哪一个念头可以留到明天？','此刻你能注意到什么细节？']:['What could you put down for a moment?','What would you like to keep from today?','When did you first notice the tension?','What took the most effort today?','Which thought could wait until tomorrow?','What is one detail you can notice right now?'];
     const i=Array.from(f.querySelectorAll('[name=body]')).findIndex(n=>n.checked);
     out.textContent=(zh?'此刻的天气 · ':'Weather · ')+x[0]+'\n'+(zh?'身体感受 · ':'Body · ')+x[1]+'\n\n'+prompt[i];
   }else{
     if(!x[0]||!x[1]){f.querySelectorAll('textarea')[!x[0]?0:1].focus();return}
     const labels=zh?['我知道的事','我的猜测','另一种可能','下一步']:['What I know','What I am guessing','Another possibility','My next step'];
     if(!x[3])x[3]=zh?'暂时不做决定。':'I can leave this open for now.';
     out.textContent=x.map((v,i)=>v?labels[i]+'\n'+v:'').filter(Boolean).join('\n\n');
   }
   box.hidden=false;box.focus();box.scrollIntoView({block:'nearest'});
 });
 copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(out.textContent);copy.textContent=zh?'已复制到剪贴板':'Copied to clipboard'}catch{let s=getSelection();s.selectAllChildren(out);copy.textContent=zh?'请手动复制选中文字':'Copy the selected text manually'}});
 f.reset();f.hidden=false;
})();
