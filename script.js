const genbtn=document.getElementById('gen-btn')
const palcont=document.querySelector('.pal-cont')


genbtn.addEventListener('click',genpall)
palcont.addEventListener('click',function(e){
  if(e.target.classList.contains('copy-btn')){
    const hexval=e.target.previousElementSibling.textContent;
    navigator.clipboard.writeText(hexval).then(()=>showcopysucc(e.target)).catch((err)=>console.log(err));
  }else if(e.target.classList.contains('col')){
    const hexval=e.target.nextElementSibling.querySelector('.hex-val').textContent;  
    navigator.clipboard.writeText(hexval).then(()=>showcopysucc(e.target.nextElementSibling.querySelector('.copy-btn'))).catch((err)=>console.log(err));
  }
});

function showcopysucc(elem){
  elem.classList.remove('far','fa-copy');
  elem.classList.add('fas','fa-check');  
  elem.style.color ='#48bb78';
  setTimeout(()=>{elem.classList.remove('fas','fa-check');
    elem.classList.add('far','fa-copy');
    elem.style.color ='';
  },1500)
}
function genpall(){
  const cols=[]
  for(let i=0;i<5;i++){
    cols.push(genrandcol())
  }
  updpaldisp(cols);
}
function genrandcol(){
  const lett='0123456789ABCDEF';
  let col='#'
  for (let i=0;i<6;i++){
    col+=lett[Math.floor(Math.random()*16)]
  }
  return col; 
}
function updpaldisp(cols){
  const colbox=document.querySelectorAll('.col-box');
  colbox.forEach((box,ind)=>{
    const color=cols[ind]
    const coldiv=box.querySelector('.col');
    const hexval=box.querySelector('.hex-val');
    coldiv.style.backgroundColor=color;
    hexval.textContent=color;  })
}

