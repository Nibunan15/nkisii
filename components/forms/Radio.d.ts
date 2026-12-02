import * as React from 'react';
export interface RadioOption{value:string;label:string;}
export interface RadioProps{name:string;options:(string|RadioOption)[];value?:string;defaultValue?:string;onChange?:(value:string)=>void;direction?:'row'|'column';style?:React.CSSProperties;}
export declare function Radio(props:RadioProps):JSX.Element;
