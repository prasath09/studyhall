'use strict';
// Private staff controls; all operations use the existing authenticated RPC bridge.
let waChatPhone='',waChatBusy=false,waChatGeneration=0,waChatActive=false;
const waChatEl=id=>document.getElementById(id);
const waChatNotice=text=>{waChatEl('waManualChatNotice').textContent=text||'';};
function renderWaManualChats(rows){
 const body=waChatEl('waManualChats');
 body.innerHTML=rows.length?rows.map((r,i)=>`<tr style="border-top:1px solid #e5e7eb;"><td style="padding:9px;">${escapeHtml(r.displayName)}<br><small>${escapeHtml(r.phone)}</small></td><td style="padding:9px;">${escapeHtml(r.course||'—')}</td><td style="padding:9px;">${escapeHtml(r.startedAt)}</td><td style="padding:9px;">${escapeHtml(r.lastInboundAt)}</td><td style="padding:9px;"><button class="refresh-button" type="button" data-chat-index="${i}">Open Chat</button></td></tr>`).join(''):'<tr><td colspan="5" style="padding:16px;text-align:center;color:#64748b;">No open manual chats.</td></tr>';
 body.querySelectorAll('[data-chat-index]').forEach(btn=>{btn.onclick=()=>waOpenChat(rows[Number(btn.dataset.chatIndex)].phone);});
}
async function waOpenChat(phone){
 if(waChatBusy)return;
 if(phone!==waChatPhone){waChatActive=false;waChatEl('waChatSend').disabled=true;waChatEl('waChatEnd').disabled=true;waChatEl('waManualChatText').value='';waChatEl('waManualChatHistory').replaceChildren();}
 waChatPhone=phone;waChatEl('waManualChatPanel').hidden=false;waChatEl('waManualChatTitle').textContent='WhatsApp conversation – '+phone;
 await waRefreshChat();
}
async function waRefreshChat(){
 if(!waChatPhone)return;
 const generation=++waChatGeneration,phone=waChatPhone;
 waChatNotice('Loading conversation...');
 try{
  const r=await waRpc('waManualChatHistory',phone);if(generation!==waChatGeneration||phone!==waChatPhone)return;
  const root=waChatEl('waManualChatHistory');root.replaceChildren();
  for(const m of r.messages||[]){
   const bubble=document.createElement('div');bubble.style.cssText='max-width:85%;padding:9px 12px;border-radius:9px;white-space:pre-wrap;overflow-wrap:anywhere;'+(m.direction==='Outbound'?'align-self:flex-end;background:#dcfce7;':'align-self:flex-start;background:white;');
   const text=document.createElement('div');text.textContent=m.text||'(Message)';bubble.append(text);
   if(m.hasMedia){const btn=document.createElement('button');btn.type='button';btn.textContent='Download attachment';btn.style.cssText='display:block;margin:6px 0;';btn.onclick=()=>waDownloadChatMedia(phone,m.messageId,btn);bubble.append(btn);}
   const small=document.createElement('small');small.style.cssText='display:block;color:#475569;margin-top:5px;';small.textContent=[m.createdAt,m.direction==='Outbound'?m.status:'Received'].filter(Boolean).join(' · ');bubble.append(small);root.append(bubble);
  }
  root.scrollTop=root.scrollHeight;
  const active=waChatActive=Number(r.profile?.manual_chat)===1;
  waChatEl('waChatSend').disabled=!active||waChatBusy;waChatEl('waChatEnd').disabled=!active||waChatBusy;waChatEl('waManualChatText').disabled=!active;
  waChatNotice(active?'Manual chat active. Free-text replies require a recent incoming message.':'Manual chat ended. Existing automated workflow is available.');
 }catch(e){if(generation===waChatGeneration)waChatNotice(e.message||String(e));}
}
async function waDownloadChatMedia(phone,messageId,button){
 button.disabled=true;
 try{const r=await waRpc('waManualChatMedia',{phone,messageId});const bytes=Uint8Array.from(atob(r.base64),x=>x.charCodeAt(0));const url=URL.createObjectURL(new Blob([bytes],{type:r.mime}));const a=document.createElement('a');a.href=url;a.download='whatsapp-attachment.'+({'image/jpeg':'jpg','image/png':'png','image/webp':'webp','application/pdf':'pdf'}[r.mime]||'bin');document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}catch(e){waChatNotice('Attachment unavailable: '+(e.message||String(e)));}finally{button.disabled=false;}
}
async function waSendChat(){
 if(!waChatPhone||waChatBusy||!waChatActive)return;
 const text=waChatEl('waManualChatText').value.trim(),phone=waChatPhone;if(!text){waChatNotice('Enter a message.');return;}
 waChatBusy=true;waChatEl('waChatSend').disabled=true;waChatEl('waChatEnd').disabled=true;waChatNotice('Sending...');
 try{const r=await waRpc('waManualChatReply',{phone,text});if(waChatPhone===phone){waChatEl('waManualChatText').value='';waChatBusy=false;await waRefreshChat();waChatNotice(r.status||'Accepted by Meta');}loadWhatsAppCentre();}catch(e){waChatNotice(e.message||String(e));}finally{waChatBusy=false;waChatEl('waChatSend').disabled=!waChatActive;waChatEl('waChatEnd').disabled=!waChatActive;}
}
async function waCloseChat(){
 if(!waChatPhone||waChatBusy||!waChatActive||!confirm('End this manual chat and allow the existing bot workflow to resume?'))return;
 waChatBusy=true;waChatEl('waChatEnd').disabled=true;waChatEl('waChatSend').disabled=true;
 try{await waRpc('waEndManualChat',waChatPhone);waChatBusy=false;await waRefreshChat();loadWhatsAppCentre();}catch(e){waChatNotice(e.message||String(e));waChatEl('waChatEnd').disabled=false;waChatEl('waChatSend').disabled=false;}finally{waChatBusy=false;}
}
waChatEl('waChatRefresh').onclick=waRefreshChat;
waChatEl('waChatEnd').onclick=waCloseChat;
waChatEl('waChatSend').onclick=waSendChat;
waChatEl('waChatClose').onclick=()=>{if(waChatBusy)return;waChatGeneration++;waChatPhone='';waChatEl('waManualChatPanel').hidden=true;waChatEl('waManualChatText').value='';};
