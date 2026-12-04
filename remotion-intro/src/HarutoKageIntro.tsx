import React from 'react';
import {
  AbsoluteFill, Img, useCurrentFrame, useVideoConfig,
  interpolate, spring, Easing
} from 'remotion';

const red = '#ff1838';

export const HarutoKageIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const enter = spring({frame, fps, config:{damping:18, stiffness:85}});
  const zoom = interpolate(frame,[0,150],[1.09,1.0],{extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
  const fade = interpolate(frame,[0,12,138,150],[0,1,1,0],{extrapolateRight:'clamp'});
  const sweep = interpolate(frame,[12,110],[-500,width+500],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const particles = Array.from({length:55},(_,i)=>{
    const x=(i*197+Math.sin(frame/19+i)*36)%width;
    const y=(i*131-frame*(0.7+(i%5)*0.2)+height*4)%height;
    const size=1+(i%3);
    return <circle key={i} cx={x} cy={y} r={size} fill={red} opacity={0.35+0.45*Math.sin(frame/8+i)**2}/>;
  });
  return <AbsoluteFill style={{background:'#030304',overflow:'hidden',opacity:fade}}>
    <AbsoluteFill style={{transform:`scale(${zoom})`}}>
      <Img src={require('../public/harutokage-logo.jpg')} style={{width:'100%',height:'100%',objectFit:'cover',filter:'grayscale(1)'}} />
    </AbsoluteFill>
    <AbsoluteFill>
      <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <radialGradient id="vignette"><stop offset="42%" stopColor="#000" stopOpacity="0"/><stop offset="100%" stopColor="#000" stopOpacity=".68"/></radialGradient>
          <linearGradient id="beam"><stop stopColor={red} stopOpacity="0"/><stop offset=".5" stopColor={red} stopOpacity=".55"/><stop offset="1" stopColor={red} stopOpacity="0"/></linearGradient>
          <filter id="glow"><feGaussianBlur stdDeviation="9"/></filter>
        </defs>
        <ellipse cx={width/2} cy={height/2} rx={580} ry={410} fill="none" stroke={red} strokeWidth="3" opacity=".23" transform={`rotate(${frame*.35} ${width/2} ${height/2})`}/>
        <ellipse cx={width/2} cy={height/2} rx={650} ry={470} fill="none" stroke="#e93a43" strokeWidth="1.5" opacity=".18" transform={`rotate(${-frame*.22} ${width/2} ${height/2})`}/>
        {particles}
        <rect x={sweep-220} y="0" width="150" height={height} fill="url(#beam)" transform="skewX(-18)" opacity=".8"/>
        <rect width={width} height={height} fill="url(#vignette)"/>
      </svg>
    </AbsoluteFill>
  </AbsoluteFill>;
};
