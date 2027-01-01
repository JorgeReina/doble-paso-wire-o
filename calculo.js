const form=document.querySelector('form'), result=document.querySelector('output')
const fmt=n=>n.toLocaleString('es-ES',{maximumFractionDigits:3})
const ceil=n=>Math.ceil(n-1e-10)
const plural=(n,w)=>fmt(n)+' '+w+(n===1?'':'s')
function calculate([thick,pitch]){
 const rows=[[3, 4.8], [4.5, 6.4], [6, 7.9], [7.5, 9.5], [9, 11.1], [10.5, 12.7], [12, 14.3], [13.5, 15.9], [16, 19], [19, 22.2], [22, 25.4], [25, 28.6], [28, 31.8], [34, 38.1]]
 const row=rows.find(([limit])=>limit>=thick && (!pitch||pitch===(limit<=12?3:2)))
 if(!row)return ['Fuera de gama',thick>34?'El bloque supera los 34 mm de esta tabla. Divide el proyecto o consulta otro sistema.':'Este bloque supera los 12 mm del paso 3:1. Comprueba la opción 2:1 antes de perforar.','No mezcles alambre y perforaciones de distinto paso.']
 const [max,size]=row,step=max<=12?3:2
 return [fmt(size)+' mm','Diámetro interior · paso '+step+':1','Grosor máximo de referencia · '+fmt(max)+' mm','Distancia entre centros · '+(step===3?'8,47':'12,7')+' mm',step===2&&thick<=12?'Puede quedar holgado. Consulta diámetros menores de tu fabricante.':max===thick?'Estás justo en el límite. Prueba el giro con las cubiertas puestas.':'Confirma que la cerradora admite este diámetro.']
}
function refresh(){
 const fields=Array.from(form.querySelectorAll('input,select'))
 const invalid=fields.find(el=>!el.validity.valid)
 const rows=invalid?['Revisa la medida',invalid.labels[0].firstChild.textContent+' · '+invalid.validationMessage]:calculate(fields.map(el=>Number(el.value)))
 result.replaceChildren(...rows.map((text,i)=>{
 const el=document.createElement(i?'span':'strong')
 el.textContent=text
 return el
 }))
}
form.oninput=refresh
form.onreset=()=>setTimeout(refresh)
form.onsubmit=e=>{e.preventDefault();refresh();result.focus();result.scrollIntoView({block:'center'})}
document.querySelector('#print').onclick=()=>{if(form.reportValidity())window.print()}
refresh()
