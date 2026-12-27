import { localize } from '@deriv-com/translations';

const SSOLoader = () => {
    return (
        <div className='sso-loader'>
            <div className='sso-loader__content'>
                <img
                    src='/logo.png'
                    width={180}
                    height={180}
                    alt='JXTrading'
                    style={{ objectFit: 'contain', borderRadius: '20px', marginBottom: '1.6rem' }}
                />
                <h3 className='callback__title'>{localize('Getting your account ready')}</h3>
            </div>
        </div>
    );
};

export default SSOLoader;
