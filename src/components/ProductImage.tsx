import React from 'react';
export function ProductImage({src,alt}:{src:string;alt:string}){return <img className="product-image" src={src} alt={alt} loading="lazy" width="800" height="600"/>}
