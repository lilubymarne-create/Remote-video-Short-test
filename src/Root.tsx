import { Composition } from 'remotion';
import { JugeMalgacheMain } from './JugeMalgache/Main';

export const Root: React.FC = () => {
    return (
        <Composition
            id="JugeMalgache"
            component={JugeMalgacheMain}
            durationInFrames={1500} // Exactly 50 seconds at 30fps
            width={1080} // Mobile Portrait
            height={1920}
            fps={30}
        />
    );
};
