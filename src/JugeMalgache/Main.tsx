import { AbsoluteFill, Series, useCurrentFrame, interpolate, spring, useVideoConfig, Audio, staticFile, Sequence } from 'remotion';
import React from 'react';

// --- Shared Components ---

const DynamicText: React.FC<{ text: string; delay: number; color?: string; size?: number }> = ({ text, delay, color = "white", size = 120 }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const progress = spring({
        fps,
        frame: frame - delay,
        config: { stiffness: 200, damping: 10 },
    });

    return (
        <div style={{
            transform: `scale(${progress})`,
            opacity: progress,
            fontSize: `${size}px`,
            fontWeight: 900,
            color,
            textTransform: 'uppercase',
            textAlign: 'center',
            textShadow: '0 10px 30px rgba(0,0,0,0.5)',
            fontFamily: 'Impact, sans-serif'
        }}>
            {text}
        </div>
    );
};

const BackgroundFlash: React.FC<{ frame: number; interval: number; colors: string[] }> = ({ frame, interval, colors }) => {
    const index = Math.floor(frame / interval) % colors.length;
    return (
        <AbsoluteFill style={{ backgroundColor: colors[index], transition: 'background-color 0.1s linear' }} />
    );
};

// --- Scenes ---

const Intro: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <BackgroundFlash frame={frame} interval={10} colors={['#e74c3c', '#2c3e50', '#f1c40f']} />
            <DynamicText text="LE JUGE" delay={0} size={150} />
            <Sequence from={0}>
                <Audio src={staticFile('click.mp3')} volume={0.8} />
            </Sequence>
            <div style={{ marginTop: 20 }}>
                <DynamicText text="MALGACHE" delay={15} color="white" size={100} />
            </div>
            <Sequence from={15}>
                <Audio src={staticFile('pop.mp3')} volume={0.8} />
            </Sequence>
        </AbsoluteFill>
    );
};

const Definition: React.FC = () => {
    const frame = useCurrentFrame();
    const slide = interpolate(frame, [0, 150], [0, -200]);
    return (
        <AbsoluteFill style={{ backgroundColor: '#27ae60', justifyContent: 'center', alignItems: 'center', transform: `translateY(${slide}px)` }}>
            <DynamicText text="ARBITRE" delay={10} size={130} />
            <div style={{ margin: '40px 0' }}>
                <DynamicText text="IMPARTIAL" delay={30} size={130} />
            </div>
            <Sequence from={10}>
                <Audio src={staticFile('woosh.mp3')} volume={0.5} />
            </Sequence>
            <Sequence from={30}>
                <Audio src={staticFile('pop.mp3')} volume={0.5} />
            </Sequence>
        </AbsoluteFill>
    );
};

const Independence: React.FC = () => {
    const frame = useCurrentFrame();
    const rotation = interpolate(frame, [0, 150], [0, 5]);
    return (
        <AbsoluteFill style={{ backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', transform: `rotate(${rotation}deg)` }}>
            <div style={{ border: '10px solid white', padding: '40px' }}>
                <DynamicText text="INDÉPENDANT" delay={5} color="#e74c3c" size={90} />
                <div style={{ height: 20 }} />
                <DynamicText text="De l'Exécutif" delay={25} color="white" size={70} />
            </div>
            <Sequence from={5}><Audio src={staticFile('click.mp3')} /></Sequence>
            <Sequence from={25}><Audio src={staticFile('woosh.mp3')} /></Sequence>
        </AbsoluteFill>
    );
};

const Hierarchy: React.FC = () => {
    const frame = useCurrentFrame();
    const { height } = useVideoConfig();
    const listY = interpolate(frame, [0, 300], [height, -height], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: '#f39c12' }}>
            <div style={{ transform: `translateY(${listY}px)`, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <DynamicText text="TRIBUNAL" delay={0} size={80} />
                <div style={{ height: 300 }} />
                <DynamicText text="COUR D'APPEL" delay={0} size={80} />
                <div style={{ height: 300 }} />
                <DynamicText text="COUR SUPRÊME" delay={0} size={80} />
            </div>
            <Sequence from={80}><Audio src={staticFile('pop.mp3')} /></Sequence>
            <Sequence from={160}><Audio src={staticFile('pop.mp3')} /></Sequence>
            <Sequence from={240}><Audio src={staticFile('pop.mp3')} /></Sequence>
        </AbsoluteFill>
    );
};

const Conclusion: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: '#2c3e50', justifyContent: 'center', alignItems: 'center' }}>
            <DynamicText text="AU NOM DU" delay={5} size={80} />
            <DynamicText text="PEUPLE" delay={20} color="#27ae60" size={140} />
            <div style={{ marginTop: 100 }}>
                <DynamicText text="Droit Malgache" delay={40} size={50} />
            </div>
            <Sequence from={5}><Audio src={staticFile('sweep.wav')} /></Sequence>
            <Sequence from={20}><Audio src={staticFile('click.mp3')} /></Sequence>
        </AbsoluteFill>
    );
};

// --- Main Assembly ---

export const JugeMalgacheMain: React.FC = () => {
    return (
        <Series>
            {/* 0-150 (5s) */}
            <Series.Sequence durationInFrames={210}>
                <Intro />
            </Series.Sequence>

            {/* 210-510 (10s) */}
            <Series.Sequence durationInFrames={300}>
                <Definition />
            </Series.Sequence>

            {/* 510-810 (10s) */}
            <Series.Sequence durationInFrames={300}>
                <Independence />
            </Series.Sequence>

            {/* 810-1200 (13s) */}
            <Series.Sequence durationInFrames={390}>
                <Hierarchy />
            </Series.Sequence>

            {/* 1200-1500 (10s) */}
            <Series.Sequence durationInFrames={300}>
                <Conclusion />
            </Series.Sequence>
        </Series>
    );
};
