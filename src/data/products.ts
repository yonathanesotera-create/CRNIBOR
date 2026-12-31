export type Category = 'Res' | 'Cerdo' | 'Cortes Madurados' | 'Combos';
export type Product = { id:string; name:string; category:Category; description:string; weight:string; price:number; image:string; alt:string };
// All values below are illustrative seed data, NOT confirmed commercial prices or availability.
export const products:Product[] = [
 {id:'res-001',name:'Lomo de res',category:'Res',description:'Corte de muestra para catálogo.',weight:'500 g',price:32900,image:'/images/lomo-res.svg',alt:'Ilustración de un corte de lomo de res crudo sobre fondo oscuro.'},
 {id:'res-002',name:'Punta de anca',category:'Res',description:'Corte de muestra para catálogo.',weight:'500 g',price:35900,image:'/images/punta-anca.svg',alt:'Ilustración de un corte de punta de anca crudo sobre fondo oscuro.'},
 {id:'cerdo-001',name:'Costilla de cerdo',category:'Cerdo',description:'Corte de muestra para catálogo.',weight:'1 kg',price:28900,image:'/images/costilla.svg',alt:'Ilustración de costillas de cerdo crudas sobre fondo oscuro.'},
 {id:'cerdo-002',name:'Bondiola de cerdo',category:'Cerdo',description:'Corte de muestra para catálogo.',weight:'500 g',price:24900,image:'/images/bondiola.svg',alt:'Ilustración de un corte de bondiola de cerdo sobre fondo oscuro.'},
 {id:'mad-001',name:'Ribeye madurado',category:'Cortes Madurados',description:'Producto ilustrativo; maduración TBD.',weight:'350 g',price:48900,image:'/images/ribeye.svg',alt:'Ilustración de un corte ribeye de res con marmoleo sobre fondo oscuro.'},
 {id:'combo-001',name:'Combo parrillero',category:'Combos',description:'Composición y contenido por confirmar.',weight:'2 kg aprox.',price:119900,image:'/images/combo.svg',alt:'Ilustración de una selección de cortes de carne para parrilla.'}
];
