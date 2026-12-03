const $=id=>document.getElementById(id);
const status=$("status");
$("openWorkspace").addEventListener("click",()=>chrome.tabs.create({url:chrome.runtime.getURL("workspace.html")}));
$("openAdmin").addEventListener("click",()=>chrome.tabs.create({url:chrome.runtime.getURL("admin.html")}));

$("capturePage").addEventListener("click",async()=>{
  const button=$("capturePage");
  button.disabled=true;
  status.textContent="Capturing the active tab…";
  try {
    const stored=await chrome.storage.local.get({activeCaseId:""});
    if(!stored.activeCaseId)throw new Error("Create or select a case in Workspace before capturing evidence.");
    const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
    if(!tab?.id)throw new Error("No active tab is available.");
    const injected=await chrome.scripting.executeScript({
      target:{tabId:tab.id},
      func:()=>({
        sourceUrl:location.href,
        title:document.title||"",
        excerpt:(document.body?.innerText||"").replace(/\s+/g," ").trim().slice(0,4000),
        capturedAt:new Date().toISOString()
      })
    });
    const evidence=injected?.[0]?.result;
    if(!evidence?.sourceUrl)throw new Error("The active page did not return capturable content.");
    const bytes=new TextEncoder().encode(JSON.stringify(evidence));
    const digest=await crypto.subtle.digest("SHA-256",bytes);
    const contentHash=[...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,"0")).join("");
    await MetaPortalAPI.addEvidence(stored.activeCaseId,{...evidence,contentHash,status:"UNREVIEWED",retrieval:"explicit-user-capture"});
    status.textContent="Evidence captured and saved to the selected case.";
  } catch(error) {
    status.textContent=error.message||"Capture failed.";
  } finally { button.disabled=false; }
});

// © 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.
