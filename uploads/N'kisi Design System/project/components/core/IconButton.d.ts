import * as React from 'react';
export interface IconButtonProps{variant?:'primary'|'secondary'|'ghost';size?:'sm'|'md'|'lg';label:string;disabled?:boolean;children:React.ReactNode;onClick?:(e:React.MouseEvent)=>void;style?:React.CSSProperties;}
export declare function IconButton(props:IconButtonProps):JSX.Element;
