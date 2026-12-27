import { Loader } from '@deriv-com/ui';

export default function ChunkLoader({ message }: { message: string }) {
    return (
        <div className='app-root'>
            <img
                src='/logo.png'
                alt='JXTrading'
                style={{ width: '140px', height: '140px', objectFit: 'contain', borderRadius: '16px', marginBottom: '1.6rem' }}
            />
            <Loader />
            <div className='load-message'>{message}</div>
        </div>
    );
}
