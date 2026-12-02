import * as React from 'react';
export interface TooltipProps{content:React.ReactNode;children:React.ReactNode;placement?:'top'|'bottom'|'left'|'right';open?:boolean;}
export declare function Tooltip(props:TooltipProps):JSX.Element;
