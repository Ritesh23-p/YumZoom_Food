
/* Authentication and top-right profile menu. Compatible with the prior yz_users account store. */
(function(){
 function getUsers(){try{return JSON.parse(localStorage.getItem("yz_users")||"[]")}catch{return[]}}
 function current(){try{return JSON.parse(localStorage.getItem("yz_current_user")||"null")}catch{return null}}
 function setCurrent(u){localStorage.setItem("yz_current_user",JSON.stringify(u))}
 function findUser(email){return getUsers().find(u=>(u.email||u.username||"").toString().trim().toLowerCase()===email)}
 function nav(){
  const user=current(),btn=document.querySelector("#profileButton"),panel=document.querySelector("#profilePanel");
  if(btn&&panel){let avatar=document.querySelector("#headerAvatar"),profile={};try{profile=JSON.parse(localStorage.getItem("yz_profile")||"{}")}catch{}
   const letter=(profile.name||user?.name||user?.fullName||"Y").trim().charAt(0).toUpperCase()||"Y";
   avatar.innerHTML=profile.photo?`<img src="${profile.photo}" alt="Profile">`:letter;
   document.querySelector("#menuUserName").textContent=user?`Signed in as ${user.name||user.fullName||user.email}`:"Welcome to YumZoom";
   document.querySelector("#headerLogout").classList.toggle("hidden",!user);
   document.querySelector("#headerLogin").classList.toggle("hidden",!!user);
   document.querySelector("#headerRegister").classList.toggle("hidden",!!user);
   btn.onclick=()=>{document.querySelector("#notificationPanel")?.classList.remove("open");panel.classList.toggle("open")};
   document.querySelector("#headerLogout").onclick=()=>{localStorage.removeItem("yz_current_user");location.href="index.html"};
  }
  document.addEventListener("click",e=>{if(!e.target.closest("#profileButton")&&!e.target.closest("#profilePanel"))panel?.classList.remove("open")});
 }
 function authForms(){
  const login=document.querySelector("#loginForm");
  if(login)login.onsubmit=e=>{e.preventDefault();let email=login.elements.email.value.trim().toLowerCase(),password=login.elements.password.value,u=findUser(email);
   if(!u){document.querySelector("#loginMessage").textContent="No account found for this email. Please register if you are a new customer.";return}
   if((u.password||u.pass)!==password){document.querySelector("#loginMessage").textContent="Incorrect password. Please try again.";return}
   setCurrent({name:u.name||u.fullName||email,email:u.email||email});let p={};try{p=JSON.parse(localStorage.getItem("yz_profile")||"{}")}catch{};if(!p.name){p.name=u.name||u.fullName||"";p.email=email;localStorage.setItem("yz_profile",JSON.stringify(p))}
   location.href=new URLSearchParams(location.search).get("next")||"index.html";
  };
  const reg=document.querySelector("#registerForm");
  if(reg)reg.onsubmit=e=>{e.preventDefault();let name=reg.elements.name.value.trim(),email=reg.elements.email.value.trim().toLowerCase(),password=reg.elements.password.value;if(password.length<6){document.querySelector("#registerMessage").textContent="Use at least 6 characters for your password.";return}let users=getUsers();if(findUser(email)){document.querySelector("#registerMessage").textContent="This account already exists. Please log in instead.";return}users.push({name,email,password});localStorage.setItem("yz_users",JSON.stringify(users));setCurrent({name,email});localStorage.setItem("yz_profile",JSON.stringify({name,email,phone:"",address:"",photo:""}));location.href="index.html"};
 }
 document.addEventListener("DOMContentLoaded",()=>{nav();authForms()});
 document.addEventListener("yz:profile-updated",nav);
})();
