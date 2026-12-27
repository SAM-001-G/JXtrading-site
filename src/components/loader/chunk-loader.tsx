import { Loader } from '@deriv-com/ui';

export default function ChunkLoader({ message }: { message: string }) {
    return (
        <div
            className='app-root'
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1.2rem',
            }}
        >
            <img
                src='/logo.png'
                alt='JXTrading'
                style={{ width: '140px', height: '140px', objectFit: 'contain', borderRadius: '16px' }}
            />
            <Loader />
            <div className='load-message'>{message}</div>
        </div>
    );
}
