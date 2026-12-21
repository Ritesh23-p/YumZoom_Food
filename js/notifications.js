
/* Persistent notification bell and notification history. */
(function(){
 window.YZ=window.YZ||{};
 YZ.addNotification=function(title,message,orderId=""){let list=YZ.getNotifications();list.unshift({id:"N"+Date.now(),title,message,orderId,created:new Date().toLocaleString(),read:false});YZ.saveNotifications(list.slice(0,40));render();YZ.toast(title,message)};
 function render(){let panel=document.querySelector("#notificationPanel");if(!panel)return;let list=YZ.getNotifications(),unread=list.some(n=>!n.read),dot=document.querySelector("#notificationDot"),target=document.querySelector("#notificationList");dot.classList.toggle("hidden",!unread);target.innerHTML=list.length?list.slice(0,12).map(n=>`<div class="notification-item ${n.read?"":"unread"}"><b>${escapeHtml(n.title)}</b><div>${escapeHtml(n.message)}</div><small>${escapeHtml(n.created)}</small></div>`).join(""):'<div class="notification-empty">You are all caught up. Order updates will appear here.</div>'}
 function escapeHtml(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
 document.addEventListener("DOMContentLoaded",()=>{let b=document.querySelector("#notificationButton"),p=document.querySelector("#notificationPanel");render();b?.addEventListener("click",()=>{document.querySelector("#profilePanel")?.classList.remove("open");p.classList.toggle("open")});document.addEventListener("click",e=>{if(!e.target.closest("#notificationButton")&&!e.target.closest("#notificationPanel"))p?.classList.remove("open")});document.querySelector("#markRead")?.addEventListener("click",()=>{let a=YZ.getNotifications();a.forEach(n=>n.read=true);YZ.saveNotifications(a);render()})});
})();
