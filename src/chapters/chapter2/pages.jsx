import React from 'react';
import Game from './Game.jsx';
import './chapter2.css';
export const chapter2Pages=[
{id:'ch2-intro',chapterLabel:'CHAPTER TWO · INVESTIGATE AI LIMITATIONS',theme:'peach chapter-two',title:'Investigate AI Limitations',subtitle:'Butterfly Detective — Spot, Investigate, and Explain!',Content:()=>null},
{id:'ch2-concept',chapterLabel:'CHAPTER TWO · INVESTIGATE AI LIMITATIONS',theme:'garden chapter-two',title:'Become Butterfly Detectives',Content:()=> <><p>Pip created a picture of a beautiful butterfly garden.</p><p>Look, Lily! This is a perfect butterfly garden!</p><p>Wait, Pip. Are you sure everything in this picture is correct?</p><p>I created this picture using patterns I’ve learned. But I might make mistakes or miss important details.</p><p>Lily decides to invite YOU to become Butterfly Detectives and investigate Pip’s garden together!</p></>},
{id:'ch2-game',chapterLabel:'CHAPTER TWO · INVESTIGATE AI LIMITATIONS',theme:'mint chapter-two',illustration:'🌻',title:'Butterfly Detective',subtitle:'Spot, Investigate, and Explain!',Content:({onComplete})=><Game onComplete={onComplete}/>},
];
