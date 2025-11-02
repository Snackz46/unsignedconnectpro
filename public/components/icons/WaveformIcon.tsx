import React from 'react';

export const WaveformIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h.008v.008H3.75V12zm3.75 0h.008v.008H7.5V12zm3.75 0h.008v.008h-.008V12zm3.75 0h.008v.008h-.008V12zm3.75 0h.008v.008h-.008V12zm3.75 0h.008v.008h-.008V12z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 6.75v10.5m3-10.5v10.5m3-10.5v10.5m3-10.5v10.5m3-10.5v10.5m3-10.5v10.5" />
    </svg>
);