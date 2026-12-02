import * as React from 'react';
/** Primary action control. Primary/danger carry the chamfered corner.
 * @startingPoint section="Core" subtitle="Chamfered action buttons" viewport="700x220" */
export interface ButtonProps{variant?:'primary'|'secondary'|'ghost'|'danger';size?:'sm'|'md'|'lg';disabled?:boolean;iconLeft?:React.ReactNode;iconRight?:React.ReactNode;fullWidth?:boolean;children?:React.ReactNode;onClick?:(e:React.MouseEvent)=>void;type?:'button'|'submit'|'reset';style?:React.CSSProperties;}
export declare function Button(props:ButtonProps):JSX.Element;
