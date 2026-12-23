'use strict';
const form=document.getElementById('form'),preview=document.getElementById('preview'),status=document.getElementById('status');
function data(){const values=Object.fromEntries(new FormData(form));return {...values,motion:form.elements.motion.checked}}
function render(){preview.srcdoc=Portfolio.generate(data())}
function setFields(values){for(const key of ['name','role','bio','skills','projects','email','website','theme'])form.elements[key].value=values[key]??'';form.elements.motion.checked=values.motion!==false;render()}
function mode(mobile){document.getElementById('preview-holder').classList.toggle('mobile',mobile);for(const [id,on] of [['desktop',!mobile],['mobile',mobile]]){const el=document.getElementById(id);el.classList.toggle('active',on);el.setAttribute('aria-pressed',String(on))}}
form.addEventListener('input',render);form.addEventListener('submit',e=>e.preventDefault());
document.getElementById('sample').onclick=()=>{setFields(Portfolio.example);status.textContent='Example loaded.'};
document.getElementById('clear').onclick=()=>{setFields({theme:'aurora',motion:true});status.textContent='Fields cleared.'};
document.getElementById('desktop').onclick=()=>mode(false);document.getElementById('mobile').onclick=()=>mode(true);
document.getElementById('download').onclick=()=>{if(!form.reportValidity())return;const p=data(),blob=new Blob([Portfolio.generate(p)],{type:'text/html;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=Portfolio.filename(p.name);a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Portfolio HTML generated. Open the downloaded file to view your website.'};
setFields(Portfolio.example);
