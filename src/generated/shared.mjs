
import { instantiate } from './shared.uninstantiated.mjs';


const exports = (await instantiate({
})).exports;

export const {
getCounter,
incrementCounter,
memory,
_initialize
} = exports


