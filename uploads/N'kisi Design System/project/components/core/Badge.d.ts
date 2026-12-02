import * as React from 'react';
export interface BadgeProps{tone?:'accent'|'success'|'warning'|'danger'|'neutral'|'solid';dot?:boolean;children:React.ReactNode;style?:React.CSSProperties;}
export declare function Badge(props:BadgeProps):JSX.Element;
