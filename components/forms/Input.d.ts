import * as React from 'react';
export interface InputProps{label?:string;hint?:string;error?:string;placeholder?:string;value?:string;defaultValue?:string;onChange?:(e:React.ChangeEvent<HTMLInputElement>)=>void;type?:string;disabled?:boolean;iconLeft?:React.ReactNode;size?:'sm'|'md'|'lg';style?:React.CSSProperties;}
export declare function Input(props:InputProps):JSX.Element;
