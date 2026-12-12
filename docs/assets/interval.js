'use strict';
const form=document.querySelector('#book-form'), times=document.querySelector('#times'), statusLine=document.querySelector('#slot-status'), service=document.querySelector('#service'), submit=form.querySelector('button[type="submit"]'), confirmation=document.querySelector('#confirmation');
const availability={mon:{intro:[true,true,true],session:[true,false,true]},tue:{intro:[true,false,true],session:[false,false,true]},wed:{intro:[false,false,false],session:[false,false,false]}};
const dayLabels={mon:'Пн, 7 июня',tue:'Вт, 8 июня',wed:'Ср, 9 июня'}, timeLabels=['10:00','11:30','12:30'];
let selected=null;
function day(){return new FormData(form).get('day');}
function render(){
  const allowed=availability[day()][service.value];selected=null;times.replaceChildren();
  allowed.forEach((available,i)=>{const label=document.createElement('label'),input=document.createElement('input'),text=document.createElement('span');input.type='radio';input.name='time';input.value=String(i);input.disabled=!available;text.textContent=timeLabels[i];label.append(input,text);times.append(label);});
  statusLine.textContent=allowed.some(Boolean)?'':'Свободного времени нет. Выберите другой день.';
  submit.disabled=true;
}
form.addEventListener('change',e=>{
  if(e.target.name==='day'||e.target===service)render();
  if(e.target.name==='time'){selected=Number(e.target.value);submit.disabled=false;}
});
form.addEventListener('submit',e=>{
  e.preventDefault();
  if(selected===null||!availability[day()][service.value][selected])return;
  document.querySelector('#details').textContent=service.selectedOptions[0].textContent+' · '+dayLabels[day()]+' · '+timeLabels[selected];
  form.hidden=true;confirmation.hidden=false;confirmation.querySelector('h3').focus();
});
document.querySelector('#again').addEventListener('click',()=>{confirmation.hidden=true;form.hidden=false;render();service.focus();});
render();
