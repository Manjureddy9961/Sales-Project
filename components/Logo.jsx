import brand from '@/config/brand';
// Inbuilt SVG logo. Edit the shapes below or swap for your own SVG.
export default function Logo({size=36}){return(
<svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
<rect width="40" height="40" rx="10" fill={brand.mark}/>
<rect x="9" y="22" width="5" height="10" rx="1.5" fill="#fff"/><rect x="17.5" y="15" width="5" height="17" rx="1.5" fill="#fff"/>
<rect x="26" y="8" width="5" height="24" rx="1.5" fill={brand.accent}/></svg>)}
