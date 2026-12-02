import React from 'react';
import SvgIcon from '@material-ui/core/SvgIcon';

// Material "push pin" (not in @material-ui/icons 4.9). Same icon as the landing.
export default function PinIcon(props) {
    return (
        <SvgIcon {...props}>
            <path d="M16 9V4h1a1 1 0 0 0 0-2H7a1 1 0 0 0 0 2h1v5a3 3 0 0 1-3 3v2h5.97v7l1 1 1-1v-7H19v-2a3 3 0 0 1-3-3z"/>
        </SvgIcon>
    );
}
