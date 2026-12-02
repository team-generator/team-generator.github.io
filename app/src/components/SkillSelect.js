import React from 'react';
import NativeSelect from '@material-ui/core/NativeSelect';
import {t} from '../i18n';

export const DEFAULT_SKILL = 5;
const LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// 1–10 picker: on phones it opens the native wheel, one tap instead of typing.
// Skills saved before (e.g. 7.5 or 80) still show up as an option.
export default function SkillSelect({value, onChange, className}) {
    const levels = LEVELS.includes(Number(value)) ? LEVELS : LEVELS.concat(Number(value)).sort((a, b) => a - b);
    return (
        <NativeSelect className={className} value={value} onChange={e => onChange(Number(e.target.value))}
                      inputProps={{'aria-label': t.ability}}>
            {levels.map(level => <option key={level} value={level}>{t.skillOption(level)}</option>)}
        </NativeSelect>
    );
}
