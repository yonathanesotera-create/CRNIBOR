export type CheckoutValues = {name:string;email:string;phone:string;city:string;department:string;address:string;notes:string};
export type FormErrors = Partial<Record<keyof CheckoutValues,string>>;
export function validateCheckout(v:CheckoutValues):FormErrors {
 const e:FormErrors={};
 if(v.name.trim().length<2)e.name='Ingresa tu nombre completo.';
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))e.email='Ingresa un correo válido.';
 if(v.phone.replace(/\D/g,'').length<7)e.phone='Ingresa un teléfono válido.';
 if(!v.city.trim())e.city='Indica la ciudad.';
 if(!v.department.trim())e.department='Indica el departamento.';
 if(v.address.trim().length<5)e.address='Ingresa una dirección válida.';
 return e;
}
export async function submitMockOrder(values:CheckoutValues,items:unknown[],total:number){
 // Replace with a secure server-side order API. Never collect or process card details here.
 await new Promise(r=>setTimeout(r,450));
 return {ok:true,reference:`DEMO-${Date.now()}`,message:'Solicitud de demostración recibida. No se ha realizado ningún cobro.',values,items,total,paymentProvider:import.meta.env.VITE_PAYMENT_PROVIDER||'TBD'};
}
