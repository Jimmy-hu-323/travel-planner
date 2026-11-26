import{Hn as e,jr as t}from"./useCurrentTrip-9UIcUstl.js";var{cubicBezierEaseInOut:n,cubicBezierEaseOut:r,cubicBezierEaseIn:i}=e;function a({overflow:e=`hidden`,duration:a=`.3s`,originalTransition:o=``,leavingDelay:s=`0s`,foldPadding:c=!1,enterToProps:l=void 0,leaveToProps:u=void 0,reverse:d=!1}={}){let f=d?`leave`:`enter`,p=d?`enter`:`leave`;return[t(`&.fade-in-height-expand-transition-${p}-from,
 &.fade-in-height-expand-transition-${f}-to`,{...l,opacity:1}),t(`&.fade-in-height-expand-transition-${p}-to,
 &.fade-in-height-expand-transition-${f}-from`,{...u,opacity:0,marginTop:`0 !important`,marginBottom:`0 !important`,paddingTop:c?`0 !important`:void 0,paddingBottom:c?`0 !important`:void 0}),t(`&.fade-in-height-expand-transition-${p}-active`,`
 overflow: ${e};
 transition:
 max-height ${a} ${n} ${s},
 opacity ${a} ${r} ${s},
 margin-top ${a} ${n} ${s},
 margin-bottom ${a} ${n} ${s},
 padding-top ${a} ${n} ${s},
 padding-bottom ${a} ${n} ${s}
 ${o?`,${o}`:``}
 `),t(`&.fade-in-height-expand-transition-${f}-active`,`
 overflow: ${e};
 transition:
 max-height ${a} ${n},
 opacity ${a} ${i},
 margin-top ${a} ${n},
 margin-bottom ${a} ${n},
 padding-top ${a} ${n},
 padding-bottom ${a} ${n}
 ${o?`,${o}`:``}
 `)]}function o(e,t=`default`,n=[]){let r=e.$slots[t];return r===void 0?n:r()}export{a as n,o as t};