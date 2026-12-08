const launcher=document.getElementById('chatLauncher');
const win=document.getElementById('chatWindow');
const closeBtn=document.getElementById('chatClose');
const form=document.getElementById('chatForm');
const input=document.getElementById('chatInput');
const messages=document.getElementById('chatMessages');
document.getElementById('year').textContent=new Date().getFullYear();
launcher.addEventListener('click',()=>{win.hidden=false;input.focus()});
closeBtn.addEventListener('click',()=>{win.hidden=true});
function addMessage(text,cls){const el=document.createElement('div');el.className=cls;el.textContent=text;messages.appendChild(el);messages.scrollTop=messages.scrollHeight;return el}
form.addEventListener('submit',async(e)=>{
  e.preventDefault();const question=input.value.trim();if(!question)return;
  addMessage(question,'user-message');input.value='';
  const waiting=addMessage('BOT AOLYE réfléchit…','bot-message');
  try{
    const response=await fetch('/.netlify/functions/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:question})});
    const data=await response.json();
    waiting.textContent=data.reply||data.error||"Je n'ai pas pu répondre. Réessaie dans un instant.";
  }catch(err){
    waiting.textContent="Le chat IA n'est pas encore connecté. Contacte-nous sur WhatsApp au +225 05 02 86 17 39.";
  }
});