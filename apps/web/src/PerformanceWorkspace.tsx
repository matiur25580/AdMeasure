import {useCallback,useEffect,useState,type FormEvent} from "react";
type Campaign={_id:string;campaignCode:string;name:string;status:string;budgetCents:number;currency:string;startsAt:string;endsAt:string;channelAllocations:{channel:string;budgetCents:number}[]};
type Props={token:string;organizationId:string;role:string;campaigns:Campaign[]};
type Metric={spendCents:number;purchaseRevenueCents:number;totalConversionValueCents:number;conversionCount:number;budgetRemainingCents:number;overBudgetCents:number;budgetUtilizationPercent:number|null;roas:number|null;roiPercent:number|null};
type CampaignRow=Metric&{_id:string;campaignCode:string;name:string;status:string;currency:string;plannedBudgetCents:number;channels:Array<Metric&{channel:string;allocatedBudgetCents:number}>};
type Analytics={period:{from:string;to:string};campaigns:CampaignRow[];dailyTrend:Array<{date:string;currency:string;conversionCount:number;conversionValueCents:number;purchaseRevenueCents:number;spendCents:number}>;totalsByCurrency:Array<Metric&{currency:string;campaignCount:number}>};
const API=import.meta.env.VITE_API_URL??"http://localhost:4000/api/v1";
const dateValue=(date:Date)=>date.toISOString().slice(0,10);
const money=(cents:number,currency:string)=>new Intl.NumberFormat(undefined,{style:"currency",currency,maximumFractionDigits:2}).format(cents/100);
export function PerformanceWorkspace({token,organizationId,role,campaigns}:Props){
 const [analytics,setAnalytics]=useState<Analytics|null>(null);
 const [from,setFrom]=useState(dateValue(new Date(Date.now()-30*86400000)));
 const [to,setTo]=useState(dateValue(new Date()));
 const [campaignId,setCampaignId]=useState("");
 const [spendCampaign,setSpendCampaign]=useState("");
 const [channel,setChannel]=useState("");
 const [entryType,setEntryType]=useState("spend");
 const [amount,setAmount]=useState("100.00");
 const [spentAt,setSpentAt]=useState(dateValue(new Date()));
 const [spendKey,setSpendKey]=useState("manual-spend-"+Date.now());
 const [reference,setReference]=useState("");
 const [note,setNote]=useState("");
 const [message,setMessage]=useState("");
 const [busy,setBusy]=useState(false);
 const canRecord=["owner","admin","finance"].includes(role);
 const api=useCallback(async(path:string,options:RequestInit={})=>{
  const response=await fetch(API+"/organizations/"+organizationId+"/intelligence"+path,{...options,credentials:"include",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token,...options.headers}});
  const data=response.status===204?{}:await response.json();
  if(!response.ok)throw new Error(data.error?.message??"Campaign analytics request failed.");
  return data;
 },[token,organizationId]);
 const load=useCallback(async()=>{
  if(!organizationId)return;
  try{
   const query=new URLSearchParams({from:new Date(from+"T00:00:00.000Z").toISOString(),to:new Date(to+"T23:59:59.999Z").toISOString()});
   if(campaignId)query.set("campaignId",campaignId);
   const data=await api("/analytics?"+query.toString());
   setAnalytics(data);
  }catch(error){setMessage(error instanceof Error?error.message:"Unable to load campaign performance.");}
 },[api,organizationId,from,to,campaignId]);
 useEffect(()=>{void load();},[load]);
 useEffect(()=>{const selected=campaigns.find(c=>c._id===spendCampaign)??campaigns.find(c=>["active","paused","completed"].includes(c.status));if(!spendCampaign&&selected){setSpendCampaign(selected._id);setChannel(selected.channelAllocations[0]?.channel??"");}},[campaigns,spendCampaign]);
 useEffect(()=>{const selected=campaigns.find(c=>c._id===spendCampaign);if(selected&&!selected.channelAllocations.some(a=>a.channel===channel))setChannel(selected.channelAllocations[0]?.channel??"");},[campaigns,spendCampaign,channel]);
 async function recordSpend(event:FormEvent){
  event.preventDefault();setBusy(true);setMessage("");
  try{
   const selected=campaigns.find(c=>c._id===spendCampaign);
   if(!selected)throw new Error("Choose a campaign first.");
   await api("/spend",{method:"POST",body:JSON.stringify({spendKey,campaignId:spendCampaign,channel,entryType,amountCents:Math.round(Number(amount)*100),currency:selected.currency,spentAt:new Date(spentAt+"T12:00:00.000Z").toISOString(),source:"manual",reference,note})});
   setSpendKey("manual-spend-"+Date.now());setReference("");setNote("");setMessage("Spend ledger entry recorded. It is append-only; use a credit or debit adjustment to correct an earlier entry.");await load();
  }catch(error){setMessage(error instanceof Error?error.message:"Unable to record spend.");}
  finally{setBusy(false);}
 }
 if(!organizationId)return null;
 const spendable=campaigns.filter(c=>["active","paused","completed"].includes(c.status));
 const selectedCampaign=campaigns.find(c=>c._id===spendCampaign);
 return <section className="performance-workspace">
  <div className="performance-heading"><div><p className="eyebrow">MILESTONE 05 / CAMPAIGN PERFORMANCE</p><h2>Performance &amp; budget intelligence</h2><p className="muted">Compare campaign outcomes with recorded spend, inspect channel efficiency and monitor planned-budget pacing.</p></div><span className="quality-pill">PURCHASE-BASED ROAS</span></div>
  {message&&<p className="message" role="status">{message}</p>}
  <div className="performance-filters"><label>From<input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></label><label>To<input type="date" value={to} onChange={e=>setTo(e.target.value)}/></label><label>Campaign<select value={campaignId} onChange={e=>setCampaignId(e.target.value)}><option value="">All campaigns</option>{campaigns.map(c=><option key={c._id} value={c._id}>{c.campaignCode} · {c.name}</option>)}</select></label><button onClick={()=>void load()}>Refresh analytics</button></div>
  {analytics?.totalsByCurrency.length?<div className="performance-summary">{analytics.totalsByCurrency.map(total=><article className="performance-currency" key={total.currency}><p className="eyebrow">{total.currency} / PORTFOLIO</p><div className="performance-kpis"><div><strong>{money(total.spendCents,total.currency)}</strong><small>Recorded spend</small></div><div><strong>{money(total.purchaseRevenueCents,total.currency)}</strong><small>Purchase value</small></div><div><strong>{money(total.totalConversionValueCents-total.purchaseRevenueCents,total.currency)}</strong><small>Other conversion value</small></div><div><strong>{total.roas===null?"—":total.roas.toFixed(2)+"×"}</strong><small>ROAS</small></div><div><strong>{total.roiPercent===null?"—":total.roiPercent.toFixed(1)+"%"}</strong><small>Purchase ROI</small></div></div></article>)}</div>:<p className="empty-state">No conversion or spend activity in this reporting window yet.</p>}
  <div className="performance-trend"><div className="section-title"><h3>Daily conversion and spend trend</h3><span>UTC · {analytics?.dailyTrend.slice(-14).length??0} daily points</span></div><div className="performance-trend-list">{analytics?.dailyTrend.slice(-14).map(item=><article key={item.date+"-"+item.currency}><span>{item.date} · {item.currency}</span><span>{item.conversionCount} conversions</span><span>{money(item.spendCents,item.currency)} spend</span><strong>{money(item.purchaseRevenueCents,item.currency)} purchase value</strong></article>)}</div></div>
  <div className="performance-campaigns"><div className="section-title"><h3>Campaign performance</h3><span>{analytics?.campaigns.length??0} campaigns</span></div>{analytics?.campaigns.map(item=><article className="performance-campaign" key={item._id}>
   <div className="performance-campaign-top"><div><strong>{item.name}</strong><small>{item.campaignCode} · {item.status} · {item.currency}</small></div><span className="campaign-state">{item.roas===null?"No spend":item.roas.toFixed(2)+"× ROAS"}</span></div>
   <div className="performance-kpis"><div><strong>{money(item.spendCents,item.currency)}</strong><small>Spend</small></div><div><strong>{money(item.purchaseRevenueCents,item.currency)}</strong><small>Purchase value</small></div><div><strong>{money(item.totalConversionValueCents-item.purchaseRevenueCents,item.currency)}</strong><small>Other conversion value</small></div><div><strong>{money(item.budgetRemainingCents,item.currency)}</strong><small>Budget remaining</small></div><div><strong>{item.budgetUtilizationPercent===null?"—":item.budgetUtilizationPercent.toFixed(1)+"%"}</strong><small>Budget used</small></div></div>
   <div className="budget-track"><span style={{width:Math.min(100,item.budgetUtilizationPercent??0)+"%"}}/></div>{item.overBudgetCents>0&&<p className="performance-warning">Over planned budget by {money(item.overBudgetCents,item.currency)}</p>}
   <div className="performance-channel-table"><div className="performance-channel-row header"><span>Channel</span><span>Spend</span><span>Purchase value</span><span>ROAS</span></div>{item.channels.map(ch=><div className="performance-channel-row" key={ch.channel}><span>{ch.channel}</span><span>{money(ch.spendCents,item.currency)}</span><span>{money(ch.purchaseRevenueCents,item.currency)}</span><span>{ch.roas===null?"—":ch.roas.toFixed(2)+"×"}</span></div>)}</div>
  </article>)}</div>
  {canRecord&&<div className="spend-entry-panel"><div><p className="eyebrow">FINANCE WORKFLOW</p><h3>Record actual campaign spend</h3><p className="muted">Manual ledger entries are immutable and idempotent. Use a credit/debit adjustment to correct a prior record; no ad-platform connector is configured.</p></div><form className="spend-entry-form" onSubmit={recordSpend}>
   <label>Campaign<select required value={spendCampaign} onChange={e=>setSpendCampaign(e.target.value)}><option value="">Choose campaign</option>{spendable.map(c=><option key={c._id} value={c._id}>{c.campaignCode} · {c.name}</option>)}</select></label>
   <label>Channel<select required value={channel} onChange={e=>setChannel(e.target.value)}>{(selectedCampaign?.channelAllocations??[]).map(a=><option key={a.channel} value={a.channel}>{a.channel}</option>)}</select></label>
   <label>Entry type<select value={entryType} onChange={e=>setEntryType(e.target.value)}><option value="spend">Spend</option><option value="credit_adjustment">Credit adjustment</option><option value="debit_adjustment">Debit adjustment</option></select></label>
   <label>Amount<input type="number" min="0.01" step="0.01" required value={amount} onChange={e=>setAmount(e.target.value)}/></label>
   <label>Spend date<input type="date" required value={spentAt} onChange={e=>setSpentAt(e.target.value)}/></label>
   <label>Idempotency key<input minLength={8} maxLength={120} required value={spendKey} onChange={e=>setSpendKey(e.target.value)}/></label>
   <label>Statement reference<input maxLength={120} value={reference} onChange={e=>setReference(e.target.value)}/></label>
   <label>Note<input maxLength={500} value={note} onChange={e=>setNote(e.target.value)}/></label>
   <button disabled={busy||!spendable.length||!channel}>{busy?"Recording…":"＋ Record ledger entry"}</button>
  </form></div>}
  <p className="fine-print">ROAS and ROI use purchase conversion values only. Other conversion values are reported separately and are not treated as revenue. Figures are based on manually recorded spend and consent-accepted conversion events; they are not causal lift estimates or audited financial statements.</p>
 </section>;
}
