export type ConsentFlags={essential:true;analytics:boolean;marketing:boolean};
export type EcommerceItem={item_id:string;item_name:string;price:number;quantity:number};
export type EcommerceEventName='view_item'|'add_to_cart'|'remove_from_cart'|'begin_checkout'|'purchase';
export type TrackingEvent = {event:'page_view'|'consent_update';timestamp:string;page_location?:string;consent?:ConsentFlags} | {event:EcommerceEventName;timestamp:string;currency:'COP';value:number;items:EcommerceItem[]};
declare global { interface Window { dataLayer?:unknown[]; gtag?: (...args:unknown[])=>void; fbq?: (...args:unknown[])=>void; __trackingLog?:TrackingEvent[] } }
let currentConsent:ConsentFlags={essential:true,analytics:false,marketing:false};
let gaLoaded=false,metaLoaded=false;
function loadGA(){const id=import.meta.env.VITE_GA4_MEASUREMENT_ID;if(!id||gaLoaded)return;gaLoaded=true;const s=document.createElement('script');s.async=true;s.src=`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer?.push(arguments)};window.gtag('js',new Date());window.gtag('config',id,{send_page_view:false});}
function loadMeta(){const id=import.meta.env.VITE_META_PIXEL_ID;if(!id||metaLoaded)return;metaLoaded=true;const s=document.createElement('script');s.async=true;s.src='https://connect.facebook.net/en_US/fbevents.js';document.head.appendChild(s);window.fbq=(...args)=>window.dataLayer?.push({meta_args:args});window.fbq('init',id);}
export function updateConsent(c:ConsentFlags){currentConsent=c;if(c.analytics)loadGA();if(c.marketing)loadMeta();dispatch({event:'consent_update',timestamp:new Date().toISOString(),consent:c});}
export function getConsent(){return currentConsent;}
function dispatch(event:TrackingEvent){window.dataLayer=window.dataLayer||[];window.dataLayer.push(event);window.__trackingLog=window.__trackingLog||[];window.__trackingLog.push(event);if(import.meta.env.DEV&&import.meta.env.VITE_ENABLE_TRACKING_DEBUG==='true')window.dispatchEvent(new CustomEvent('tracking-debug'));
 if('currency'in event){if(currentConsent.analytics&&window.gtag)window.gtag('event',event.event,event);if(currentConsent.marketing&&window.fbq){const map={view_item:'ViewContent',add_to_cart:'AddToCart',remove_from_cart:'RemoveFromCart',begin_checkout:'InitiateCheckout',purchase:'Purchase'} as const;window.fbq('track',map[event.event],{value:event.value,currency:'COP',contents:event.items.map(i=>({id:i.item_id,quantity:i.quantity,item_price:i.price}))});}}
 else if(event.event==='page_view'&&currentConsent.analytics&&window.gtag)window.gtag('event','page_view',{page_location:event.page_location});
}
export function trackPageView(path:string){dispatch({event:'page_view',timestamp:new Date().toISOString(),page_location:location.origin+path});}
export function trackEcommerce(event:EcommerceEventName,items:EcommerceItem[]){dispatch({event,timestamp:new Date().toISOString(),currency:'COP',value:items.reduce((s,i)=>s+i.price*i.quantity,0),items});}
