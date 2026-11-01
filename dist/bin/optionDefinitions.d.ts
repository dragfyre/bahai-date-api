export type CoveradgeOptions = object;
/**
 * @typedef {object} CoveradgeOptions
 */
declare const optionDefinitions: ({
    name: string;
    alias: string;
    type: StringConstructor;
    defaultOption: boolean;
    description: string;
    typeLabel: string;
} | {
    alias?: undefined;
    defaultOption?: undefined;
    typeLabel?: undefined;
    name: string;
    type: BooleanConstructor;
    description: string;
})[];
declare const cliSections: ({
    content: string;
    optionList?: undefined;
} | {
    content?: undefined;
    optionList: ({
        name: string;
        alias: string;
        type: StringConstructor;
        defaultOption: boolean;
        description: string;
        typeLabel: string;
    } | {
        alias?: undefined;
        defaultOption?: undefined;
        typeLabel?: undefined;
        name: string;
        type: BooleanConstructor;
        description: string;
    })[];
})[];
export { optionDefinitions as definitions, cliSections as sections };
