import { useState, useEffect, useRef } from 'react';
import { I, PAGES, PRINCIPLES, STEPS, FAQS, BANNER_VIDEOS, FALLBACK_VIDEO, BANNER_POSTERS } from '../data.jsx';
import { Tag, Link, Ingot, useReveal } from './ui.jsx';
import HeroVideo from './HeroVideo.jsx';

export default function PageHero({ tag, title, text, page, children, className = '' }) {
  return (
    <section className={'curtain hero-sm has-video ' + className}>
      <HeroVideo page={page} />
      <div className="wrap center">
        <Tag>{tag}</Tag>
        <h1 className="h1" style={{ marginTop: 22, maxWidth: 820, marginLeft: 'auto', marginRight: 'auto' }}>{title}</h1>
        <p className="lead" style={{ maxWidth: 580, marginLeft: 'auto', marginRight: 'auto' }}>{text}</p>
        {children}
      </div>
    </section>
  );
}
