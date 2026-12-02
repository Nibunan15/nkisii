import * as React from 'react';
/** Content container on surface-1 with hairline border.
 * @startingPoint section="Core" subtitle="Hairline content card" viewport="700x300" */
export interface CardProps{eyebrow?:React.ReactNode;title?:React.ReactNode;children?:React.ReactNode;footer?:React.ReactNode;media?:React.ReactNode;interactive?:boolean;accent?:boolean;padding?:number;style?:React.CSSProperties;}
export declare function Card(props:CardProps):JSX.Element;
