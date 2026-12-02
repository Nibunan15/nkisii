import * as React from 'react';
export interface TagProps{selected?:boolean;onRemove?:()=>void;onClick?:()=>void;children:React.ReactNode;style?:React.CSSProperties;}
export declare function Tag(props:TagProps):JSX.Element;
