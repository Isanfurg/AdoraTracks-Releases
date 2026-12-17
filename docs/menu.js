const $=id=>document.getElementById(id)
$('menu').onclick=()=> $('menu').setAttribute('aria-expanded',$('links').classList.toggle('open'))
$('links').onclick=()=>{$('links').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}

const modes=[...document.querySelectorAll('.modes button')]
for(const button of modes)button.onclick=()=>{
 for(const item of modes){
  item.setAttribute('aria-pressed',item===button)
  $(item.getAttribute('aria-controls')).hidden=item!==button
 }
}
const zoom=$('zoom')
for(const phone of document.querySelectorAll('.phone'))phone.onclick=()=>{
 const image=zoom.querySelector('img')
 image.src=phone.firstElementChild.src
 image.alt=phone.firstElementChild.alt
 zoom.showModal()
}
zoom.onclick=()=>zoom.close()
