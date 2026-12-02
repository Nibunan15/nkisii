import * as React from 'react';
export interface TabItem{value:string;label:React.ReactNode;}
export interface TabsProps{tabs:(string|TabItem)[];value?:string;defaultValue?:string;onChange?:(value:string)=>void;variant?:'line'|'segmented';style?:React.CSSProperties;}
export declare function Tabs(props:TabsProps):JSX.Element;
