/**
 * @enum {0 | 1 | 2}
 */
export const Action = Object.freeze({
    Single: 0, "0": "Single",
    Double: 1, "1": "Double",
    Drag: 2, "2": "Drag",
});

export class Circle {
    static __wrap(ptr) {
        const obj = Object.create(Circle.prototype);
        obj.__wbg_ptr = ptr;
        CircleFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        CircleFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_circle_free(ptr, 0);
    }
    /**
     * @param {number} x
     * @param {number} y
     * @returns {boolean}
     */
    contains(x, y) {
        const ret = wasm.circle_contains(this.__wbg_ptr, x, y);
        return ret !== 0;
    }
    /**
     * @returns {number}
     */
    get diameter() {
        const ret = wasm.__wbg_get_circle_diameter(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.__wbg_get_circle_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.__wbg_get_circle_y(this.__wbg_ptr);
        return ret;
    }
    /**
     * @param {number} arg0
     */
    set diameter(arg0) {
        wasm.__wbg_set_circle_diameter(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set x(arg0) {
        wasm.__wbg_set_circle_x(this.__wbg_ptr, arg0);
    }
    /**
     * @param {number} arg0
     */
    set y(arg0) {
        wasm.__wbg_set_circle_y(this.__wbg_ptr, arg0);
    }
}
if (Symbol.dispose) Circle.prototype[Symbol.dispose] = Circle.prototype.free;

/**
 * @enum {0 | 1 | 2 | 3 | 4 | 5}
 */
export const Feedback = Object.freeze({
    Ignore: 0, "0": "Ignore",
    Miss: 1, "1": "Miss",
    AwaitSecond: 2, "2": "AwaitSecond",
    RetryDouble: 3, "3": "RetryDouble",
    MissedDrop: 4, "4": "MissedDrop",
    Hit: 5, "5": "Hit",
});

export class Round {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        RoundFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_round_free(ptr, 0);
    }
    /**
     * @returns {Action | undefined}
     */
    action() {
        const ret = wasm.round_action(this.__wbg_ptr);
        return ret === 3 ? undefined : ret;
    }
    /**
     * @returns {number}
     */
    completed() {
        const ret = wasm.round_completed(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @param {Action} action
     * @returns {number}
     */
    correct(action) {
        const ret = wasm.round_correct(this.__wbg_ptr, action);
        return ret >>> 0;
    }
    /**
     * @param {Action} action
     * @returns {number}
     */
    count(action) {
        const ret = wasm.round_count(this.__wbg_ptr, action);
        return ret >>> 0;
    }
    /**
     * @returns {Action | undefined}
     */
    difficult() {
        const ret = wasm.round_difficult(this.__wbg_ptr);
        return ret === 3 ? undefined : ret;
    }
    /**
     * @returns {number}
     */
    first_try() {
        const ret = wasm.round_first_try(this.__wbg_ptr);
        return ret >>> 0;
    }
    interrupt() {
        wasm.round_interrupt(this.__wbg_ptr);
    }
    /**
     * @param {number} level
     * @param {number} seed
     * @param {Action | null} [focus]
     */
    constructor(level, seed, focus) {
        const ret = wasm.round_new(level, seed, isLikeNone(focus) ? 3 : focus);
        this.__wbg_ptr = ret;
        RoundFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {boolean} grabbed
     * @param {number} x
     * @param {number} y
     * @param {boolean} repeated
     * @returns {Feedback}
     */
    release(grabbed, x, y, repeated) {
        const ret = wasm.round_release(this.__wbg_ptr, grabbed, x, y, repeated);
        return ret;
    }
    /**
     * @param {number} width
     * @param {number} height
     */
    resize(width, height) {
        wasm.round_resize(this.__wbg_ptr, width, height);
    }
    /**
     * @returns {Circle}
     */
    ring() {
        const ret = wasm.round_ring(this.__wbg_ptr);
        return Circle.__wrap(ret);
    }
    /**
     * @returns {number}
     */
    static standard_total() {
        const ret = wasm.round_standard_total();
        return ret >>> 0;
    }
    /**
     * @returns {Circle}
     */
    target() {
        const ret = wasm.round_target(this.__wbg_ptr);
        return Circle.__wrap(ret);
    }
    /**
     * @returns {number}
     */
    total() {
        const ret = wasm.round_total(this.__wbg_ptr);
        return ret >>> 0;
    }
}
if (Symbol.dispose) Round.prototype[Symbol.dispose] = Round.prototype.free;
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            table.set(0, undefined);
            table.set(1024, undefined);
            table.set(1025, null);
            table.set(1026, true);
            table.set(1027, false);
        },
    };
    return {
        __proto__: null,
        "./maustrainer_bg.js": import0,
    };
}

const CircleFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_circle_free(ptr, 1));
const RoundFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_round_free(ptr, 1));

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(bytes) {
    numBytesDecoded += bytes.length;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
        cachedTextDecoder.decode();
        numBytesDecoded = bytes.length;
    }
    return cachedTextDecoder.decode(bytes);
}

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

let __wbg_init_promise;
async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;
    if (__wbg_init_promise === undefined) {
        __wbg_init_promise = __wbg_init_once(module_or_path);
        __wbg_init_promise.catch(() => { __wbg_init_promise = undefined; });
    }
    return __wbg_init_promise;
}

async function __wbg_init_once(module_or_path) {

    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('maustrainer_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
