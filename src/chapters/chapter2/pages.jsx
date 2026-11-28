import React from 'react';
import Game from './Game.jsx';
import './chapter2.css';
export const chapter2Pages=[
{id:'ch2-intro',chapterLabel:'CHAPTER TWO · INVESTIGATE AI LIMITATIONS',theme:'peach chapter-two',title:'Investigate AI Limitations',subtitle:'Butterfly Detective — Spot, Investigate, and Explain!',Content:()=>null},
{id:'ch2-concept',chapterLabel:'CHAPTER TWO · REINFORCEMENT LEARNING',theme:'garden chapter-two',illustration:'⭐',title:'Learning from feedback',subtitle:'Try, observe, improve.',Content:()=> <><p>When Pip chooses a helpful action, Lily gives a star. When Pip makes an unhelpful choice, Lily explains why.</p><p>Feedback can help an agent learn which actions lead to better results.</p><p className="concept-pill">BIG IDEA · Reinforcement learning uses actions and rewards.</p></>},
{id:'ch2-game',chapterLabel:'CHAPTER TWO · REINFORCEMENT LEARNING',theme:'mint chapter-two',illustration:'🌻',title:'Train the gardener!',subtitle:'Explore choices and feedback.',Content:({onComplete})=><Game onComplete={onComplete}/>},
];
