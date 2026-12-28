/**
 * Represents the shape of a duration for use with Intl.DurationFormat.
 * All fields are optional and represent their respective time units.
 */
export type Duration = {
    years?: number;
    months?: number;
    weeks?: number;
    days?: number;
    hours?: number;
    minutes?: number;
    seconds?: number;
    milliseconds?: number;
    microseconds?: number;
    nanoseconds?: number;
};

type DurationUnits = keyof Duration;

export type DurationOptionUnits = {
    [K in DurationUnits as `${K}`]?: 'long' | 'short' | 'narrow';
} & {
    [K in DurationUnits as `${K}Display`]?: 'auto' | 'always';
};

declare global {
    namespace Intl {
        interface DurationFormatOptions extends DurationOptionUnits {
            style?: 'long' | 'short' | 'narrow' | 'digital';
            fractionalDigits?: number;
        }
    }
}

export {};
